import React from 'react';
import {
  Users,
  Shield,
  BarChart3,
  Activity,
  Server,
} from 'lucide-react';

function Overview({ systemStats, auditLogs, systemStatus }) {
  const getStats = () => [
    {
      title: 'Total Users',
      value: systemStats?.totalUsers || '0',
      change: '+12.5%',
      changeType: 'positive',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Verified Users',
      value: systemStats?.verifiedUsers || '0',
      change: '+8.2%',
      changeType: 'positive',
      icon: Users,
      color: 'bg-green-500'
    },
    {
      title: 'Super Admins',
      value: systemStats?.superAdmins || '0',
      change: '+0',
      changeType: 'neutral',
      icon: Users,
      color: 'bg-purple-500'
    },
    {
      title: 'KYC Submissions',
      value: systemStats?.kycSubmissions || '0',
      change: '+15.3%',
      changeType: 'positive',
      icon: Shield,
      color: 'bg-orange-500'
    }
  ];

  const getActivityIcon = (action) => {
    switch (action) {
      case 'user_registration': return Users;
      case 'super_admin_login': return Users;
      case 'get_all_users': return Users;
      case 'get_system_stats': return BarChart3;
      default: return Activity;
    }
  };

  const getRecentActivities = () =>
    (auditLogs || []).slice(0, 4).map((log) => ({
      id: log.id,
      action: log.action.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      user: log.userId || 'System',
      time: new Date(log.createdAt).toLocaleString(),
      status: 'success',
      icon: getActivityIcon(log.action)
    }));

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {getStats().map((stat, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-full ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-4 flex items-center">
              <span className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' :
                stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
              }`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-500 ml-2">from last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {getRecentActivities().map((a) => (
                <div key={a.id} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full bg-green-100`}>
                    <a.icon className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{a.action}</p>
                    <p className="text-sm text-gray-500">{a.user}</p>
                    <p className="text-xs text-gray-400">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">System Status</h3>
          </div>
          <div className="p-6 space-y-4">
            {(systemStatus || []).map((system, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${system.status === 'online' ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className="text-sm font-medium text-gray-900">{system.name}</span>
                </div>
                <div className="text-sm text-gray-500">{system.uptime} uptime</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Users className="h-5 w-5 mr-2" />
            Add New User
          </button>
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Shield className="h-5 w-5 mr-2" />
            Security Scan
          </button>
          <button className="flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Server className="h-5 w-5 mr-2" />
            Backup System
          </button>
        </div>
      </div>
    </div>
  );
}

export default Overview;


