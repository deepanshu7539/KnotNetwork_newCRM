import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Shield, 
  Activity, 
  Settings as SettingsIcon, 
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  LogOut,
  Server,
  FileText,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from "../assets/images/logo/logo-2.png";
import Overview from "../components/AdminDashboardComponents/Overview";
import UserManagement from "../components/AdminDashboardComponents/UserManagement";
import SystemStatus from "../components/AdminDashboardComponents/SystemStatus";
import Security from "../components/AdminDashboardComponents/Security";
import Analytics from "../components/AdminDashboardComponents/Analytics";
import Settings from "../components/AdminDashboardComponents/Settings";
import Kyc from '../components/AdminDashboardComponents/Kyc';
import ContactUs from '../components/AdminDashboardComponents/ContactUs';
import Logs from '../components/AdminDashboardComponents/Logs';
import MSA_Report from '../components/AdminDashboardComponents/MSA_Report';
import { isSuperAdminSessionValid, clearSuperAdminSessionAndRedirect } from '../utils/auth';

function SuperAdminDashboard() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [systemStats, setSystemStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem('superAdminAccessToken');

  // Check session validity on component mount and periodically
  useEffect(() => {
    const checkSession = () => {
      if (!isSuperAdminSessionValid()) {
        clearSuperAdminSessionAndRedirect(navigate);
        return;
      }
    };

    // Check immediately
    checkSession();

    // Check every 5 minutes
    const interval = setInterval(checkSession, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [navigate]);

  const fetchSystemStats = async () => {
    try {
      // Check session before API call
      if (!isSuperAdminSessionValid()) {
        clearSuperAdminSessionAndRedirect(navigate);
        return;
      }

      const res = await fetch('http://localhost:5000/api/super-admin/stats', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.status === 401) {
        // Token expired or invalid
        clearSuperAdminSessionAndRedirect(navigate);
        return;
      }
      
      if (res.ok) {
        const json = await res.json();
        setSystemStats(json.data);
      }
    } catch (e) {
      // Handle error silently
    }
  };

  const fetchUsers = async () => {
    try {
      // Check session before API call
      if (!isSuperAdminSessionValid()) {
        clearSuperAdminSessionAndRedirect(navigate);
        return;
      }

      const res = await fetch('http://localhost:5000/api/super-admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.status === 401) {
        // Token expired or invalid
        clearSuperAdminSessionAndRedirect(navigate);
        return;
      }
      
      if (res.ok) {
        const json = await res.json();
        setUsers(json.data.users);
      }
    } catch (e) {
      // Handle error silently
    }
  };

  const fetchAuditLogs = async () => {
    try {
      // Check session before API call
      if (!isSuperAdminSessionValid()) {
        clearSuperAdminSessionAndRedirect(navigate);
        return;
      }

      const res = await fetch('http://localhost:5000/api/super-admin/audit-logs?page=1&limit=10', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (res.status === 401) {
        // Token expired or invalid
        clearSuperAdminSessionAndRedirect(navigate);
        return;
      }
      
      if (res.ok) {
        const json = await res.json();
        setAuditLogs(json.data.logs);
      }
    } catch (e) {
      // Handle error silently
    }
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        await Promise.all([fetchSystemStats(), fetchUsers(), fetchAuditLogs()]);
      } catch (e) {
        setError("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [navigate]);

  const systemStatus = [
    { name: 'Web Server', status: 'online', uptime: '99.9%' },
    { name: 'Database', status: 'online', uptime: '99.8%' },
    { name: 'Email Service', status: 'online', uptime: '99.7%' },
    { name: 'Payment Gateway', status: 'online', uptime: '99.9%' }
  ];

  const handleLogout = () => {
    localStorage.removeItem('superAdminAccessToken');
    localStorage.removeItem('superAdminRefreshToken');
    localStorage.removeItem('superAdminUser');
    navigate('/super-admin-login');
  };

  const refreshData = async () => {
    setLoading(true);
    try {
      await Promise.all([fetchSystemStats(), fetchUsers(), fetchAuditLogs()]);
    } catch (e) {
      setError("Failed to refresh data");
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return (
        <Overview 
          systemStats={systemStats}
          auditLogs={auditLogs}
          systemStatus={systemStatus}
        />
      );
      case 'users': return (
        <UserManagement users={users} />
      );
      case 'systems': return (
        <SystemStatus systemStatus={systemStatus} />
      );
      case 'security': return (
        <Security />
      );
      case 'analytics': return (
        <Analytics />
      );
      case 'kyc': return (
        <Kyc />
      );
      case 'msa': return (
        <MSA_Report />
      );
      case 'contacts': return (
        <ContactUs />
      );
      case 'logs': return (
        <Logs />
      );
      case 'settings': return (
        <Settings />
      );
      default: return (
        <Overview 
          systemStats={systemStats}
          auditLogs={auditLogs}
          systemStatus={systemStatus}
        />
      );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'users', name: 'Users', icon: Users },
    { id: 'systems', name: 'System Status', icon: Server },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'analytics', name: 'Analytics', icon: TrendingUp },
    { id: 'kyc', name: 'KYC Reports', icon: FileText },
    { id: 'msa', name: 'MSA Reports', icon: FileText },
    { id: 'contacts', name: 'Contact Reports', icon: Users },
    { id: 'logs', name: 'Audit Logs', icon: Activity },
    { id: 'settings', name: 'Settings', icon: SettingsIcon },
  ];

  const menuItems = navItems.filter(n => n.id !== 'settings');
  const settingsItem = navItems.find(n => n.id === 'settings');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Top Header (centered content) */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
        <div className="mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Link to="/">
              <img src={Logo} alt="KnotNetworks" className="h-8 w-auto" />
            </Link>
            <button
              onClick={() => setIsSidebarOpen(prev => !prev)}
              className="p-2 rounded hover:bg-gray-100 focus:outline-none"
              aria-label={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
              title={isSidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              {isSidebarOpen ? (
                <svg className="h-4 w-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              ) : (
                <svg className="h-4 w-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={refreshData}
              className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-md"
              title="Refresh Data"
            >
              <Activity className="h-5 w-5" />
            </button>
            <span className="text-gray-400">SuperAdmin</span>
            <button
              onClick={handleLogout}
              className="flex items-center px-3 py-2 text-sm text-red-500 hover:text-red-900 hover:bg-gray-100 rounded-md"
            >
              <LogOut className="h-4 w-4 mr-2"/>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar (collapsible to icons-only) */}
      <aside
        className={`fixed left-0 top-12 bottom-0 ${isSidebarOpen ? 'w-48' : 'w-16'} bg-white border-r border-gray-200 z-40 transition-[width] duration-200`}
      >
        <div className="flex h-full flex-col">
          <nav className="p-3 flex-1 overflow-y-auto">
            <div className="space-y-1">
              {menuItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  title={!isSidebarOpen ? item.name : undefined}
                  className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex items-center gap-2 ${
                    activeTab === item.id
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="h-4 w-4 text-gray-600" />
                  <span className={`${isSidebarOpen ? 'block' : 'hidden'}`}>{item.name}</span>
                </button>
              ))}
            </div>
          </nav>

          {settingsItem && (
            <div className="p-2 border-top border-gray-100">
              <button
                onClick={() => setActiveTab(settingsItem.id)}
                title={!isSidebarOpen ? settingsItem.name : undefined}
                className={`w-full text-left px-3 py-1 text-sm rounded-md transition-colors flex items-center gap-2 ${
                  activeTab === settingsItem.id
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <settingsItem.icon className="h-4 w-4 text-gray-600" />
                <span className={`${isSidebarOpen ? 'block' : 'hidden'}`}>{settingsItem.name}</span>
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className={`${isSidebarOpen ? 'ml-48' : 'ml-16'} pt-12 transition-[margin] duration-200 bg-gray-100 h-100vh`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                <p className="text-red-600 text-sm font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 capitalize">{activeTab} Dashboard</h1>
            <p className="mt-2 text-sm text-gray-600">
              {activeTab === 'overview' && 'Monitor and manage all system operations, users, and security'}
              {activeTab === 'users' && 'Manage user accounts, permissions, and access control'}
              {activeTab === 'systems' && 'Monitor system health, performance, and uptime'}
              {activeTab === 'security' && 'Security overview, threats, and compliance status'}
              {activeTab === 'analytics' && 'System analytics, trends, and performance metrics'}
              {activeTab === 'settings' && 'Manage global dashboard settings'}
            </p>
          </div> */}

          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default SuperAdminDashboard;