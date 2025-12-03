import React, { useState, useEffect } from 'react';
import {
  Search,
  RefreshCw,
  Filter,
  Download,
  Eye,
  Clock,
  User,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Info,
  Calendar,
  MapPin,
  Monitor,
  Globe,
  Wifi,
  FileText
} from 'lucide-react';

function Logs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [selectedLog, setSelectedLog] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, limit: 50, total: 0, totalPages: 0 });

  const token = localStorage.getItem('superAdminAccessToken');

  const fetchLogs = async (page = 1, limit = 50) => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:5000/api/super-admin/audit-logs?page=${page}&limit=${limit}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (!res.ok) throw new Error('Failed to fetch audit logs');
      const json = await res.json();
      setLogs(json.data.logs);
      setPagination(json.data.pagination);
    } catch (e) {
      setError('Failed to load audit logs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchLogs(1, pagination.limit);
    } else {
      setError('No authentication token found. Please login as super admin.');
    }
  }, [token]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const getActionIcon = (action) => {
    switch (action) {
      case 'user_registration': return User;
      case 'user_login': return User;
      case 'super_admin_login': return User;
      case 'kyc_submission': return Activity;
      case 'contact_submission': return Activity;
      case 'get_kyc_submissions': return Activity;
      case 'get_contact_submissions': return Activity;
      case 'update_kyc_status': return CheckCircle;
      case 'update_contact_status': return CheckCircle;
      case 'get_system_stats': return Monitor;
      case 'get_all_users': return User;
      default: return Activity;
    }
  };

  const getActionColor = (action) => {
    switch (action) {
      case 'user_registration': return 'text-blue-600 bg-blue-50';
      case 'user_login': return 'text-green-600 bg-green-50';
      case 'super_admin_login': return 'text-purple-600 bg-purple-50';
      case 'kyc_submission': return 'text-orange-600 bg-orange-50';
      case 'contact_submission': return 'text-indigo-600 bg-indigo-50';
      case 'update_kyc_status': return 'text-green-600 bg-green-50';
      case 'update_contact_status': return 'text-green-600 bg-green-50';
      case 'get_system_stats': return 'text-gray-600 bg-gray-50';
      case 'get_all_users': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const formatAction = (action) => {
    return action.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getRelativeTime = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const getUserDisplay = (log) => {
    if (log.userName) {
      return log.userName;
    } else if (log.userEmail) {
      return log.userEmail;
    } else if (log.userId) {
      return `User ${log.userId.slice(0, 8)}...`;
    } else {
      return 'Anonymous';
    }
  };

  // Frontend location formatting functions
  const formatLocation = (location) => {
    if (!location) return 'Unknown Location';
    
    if (location.type === 'local') {
      return `Local Network (${location.ip})`;
    }
    
    if (location.city && location.region && location.country) {
      return `${location.city}, ${location.region}, ${location.country}`;
    } else if (location.city && location.country) {
      return `${location.city}, ${location.country}`;
    } else if (location.country) {
      return location.country;
    } else {
      return 'Unknown Location';
    }
  };

  const getIPTypeLabel = (location) => {
    if (!location) return 'Unknown IP';
    
    switch (location.type) {
      case 'local':
        return 'Local IP';
      case 'public':
        return 'Public IP';
      case 'unknown':
        return 'Unknown IP';
      case 'error':
        return 'IP Lookup Failed';
      default:
        return 'IP';
    }
  };

  const getLocationIcon = (locationType) => {
    switch (locationType) {
      case 'local':
        return Wifi;
      case 'public':
        return Globe;
      default:
        return MapPin;
    }
  };

  const getLocationColor = (locationType) => {
    switch (locationType) {
      case 'local':
        return 'text-blue-600 bg-blue-50';
      case 'public':
        return 'text-green-600 bg-green-50';
      case 'unknown':
        return 'text-gray-600 bg-gray-50';
      case 'error':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const filteredLogs = logs.filter((log) => {
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      return (
        log.action?.toLowerCase().includes(searchLower) ||
        log.ipAddress?.toLowerCase().includes(searchLower) ||
        log.userAgent?.toLowerCase().includes(searchLower) ||
        log.userName?.toLowerCase().includes(searchLower) ||
        log.userEmail?.toLowerCase().includes(searchLower) ||
        (log.details && JSON.stringify(log.details).toLowerCase().includes(searchLower))
      );
    }
    return true;
  });

  // Memoize expensive operations
  const processedLogs = React.useMemo(() => {
    return filteredLogs.map((log) => {
      const ActionIcon = getActionIcon(log.action);
      const locationInfo = log.location ? {
        formatted: formatLocation(log.location),
        ipType: getIPTypeLabel(log.location),
        ip: log.location.ip,
        type: log.location.type,
        fullInfo: log.location
      } : {
        formatted: 'Unknown Location',
        ipType: 'Unknown IP',
        ip: log.ipAddress || 'N/A',
        type: 'unknown',
        fullInfo: null
      };
      const LocationIcon = getLocationIcon(locationInfo.type);
      
      return {
        ...log,
        ActionIcon,
        locationInfo,
        LocationIcon
      };
    });
  }, [filteredLogs]);

  const exportLogs = () => {
    const csvContent = [
      ['Timestamp', 'Action', 'User', 'Location', 'IP Address', 'User Agent', 'Details'],
      ...filteredLogs.map(log => [
        formatDate(log.createdAt),
        formatAction(log.action),
        getUserDisplay(log),
        log.location ? formatLocation(log.location) : 'Unknown Location',
        log.ipAddress || 'N/A',
        log.userAgent || 'N/A',
        log.details ? JSON.stringify(log.details) : 'N/A'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            <div className="h-10 bg-gray-200 rounded"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="">
      {/* Header + Controls */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">System Audit Logs</h2>
            <p className="text-sm text-gray-600 mt-1">Monitor all system activities and user actions with location tracking</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search logs..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-72 pl-10 pr-3 py-2 bg-white text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300"
              />
            </div>
            <button
              onClick={() => fetchLogs(pagination.page, pagination.limit)}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </button>
            <button
              onClick={exportLogs}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <div className="flex items-center">
            <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
            <p className="text-red-600 text-sm font-medium">{error}</p>
          </div>
        </div>
      )}

      {/* Logs Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IP Address</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {processedLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="flex items-center">
                      <log.ActionIcon className="h-4 w-4 mr-2 text-gray-600" />
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getActionColor(log.action)}`}>
                        {formatAction(log.action)}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {getUserDisplay(log)}
                    </div>
                    {log.userEmail && log.userName && (
                      <div className="text-xs text-gray-500">{log.userEmail}</div>
                    )}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="flex items-center">
                      <log.LocationIcon className="h-4 w-4 mr-2 text-gray-600" />
                      <div>
                        <div className="text-sm text-gray-900">{log.locationInfo.formatted}</div>
                        <div className="text-xs text-gray-500">{log.locationInfo.ipType}: {log.locationInfo.ip}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{log.ipAddress || 'N/A'}</div>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatDate(log.createdAt)}</div>
                    <div className="text-xs text-gray-500">{getRelativeTime(log.createdAt)}</div>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => { setSelectedLog(log); setShowModal(true); }}
                      className="text-blue-700 hover:text-blue-900"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {processedLogs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-gray-500">
                    {searchTerm ? 'No logs found matching your search.' : 'No audit logs found.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mt-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} logs
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => fetchLogs(pagination.page - 1, pagination.limit)}
                disabled={pagination.page === 1}
                className="px-3 py-1 border text-gray-700 border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="px-3 py-1 text-sm text-gray-700">Page {pagination.page} of {pagination.totalPages}</span>
              <button
                onClick={() => fetchLogs(pagination.page + 1, pagination.limit)}
                disabled={pagination.page === pagination.totalPages}
                className="px-3 py-1 border text-gray-700 border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Log Details Modal */}
      {showModal && selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200">
              <h3 className="text-base font-medium text-gray-900">Log Details</h3>
              <button 
                onClick={() => setShowModal(false)} 
                className="text-gray-400 hover:text-red-600 transition-colors"
              >
                <XCircle className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-3 space-y-2">
              {/* Basic Information */}
              <div className="border border-gray-200 rounded p-2">
                <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                  <Info className="h-3 w-3 mr-1 text-blue-600" />
                  Basic Info
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-500 text-xs">Action:</span>
                    <div className="text-gray-900 font-medium">{formatAction(selectedLog.action)}</div>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs">User:</span>
                    <div className="text-gray-900 font-medium">{getUserDisplay(selectedLog)}</div>
                  </div>
                  {selectedLog.userEmail && (
                    <div>
                      <span className="text-gray-500 text-xs">Email:</span>
                      <div className="text-blue-600 text-xs break-all">{selectedLog.userEmail}</div>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-500 text-xs">IP:</span>
                    <div className="text-green-600 font-mono text-xs">{selectedLog.ipAddress || 'N/A'}</div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500 text-xs">Time:</span>
                    <div className="text-gray-900 text-xs">{formatDate(selectedLog.createdAt)}</div>
                  </div>
                </div>
              </div>

              {/* Location Information */}
              {selectedLog.location && (
                <div className="border border-gray-200 rounded p-2">
                  <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                    <MapPin className="h-3 w-3 mr-1 text-green-600" />
                    Location
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-500 text-xs">Location:</span>
                      <div className="text-gray-900 font-medium">{formatLocation(selectedLog.location)}</div>
                    </div>
                    <div>
                      <span className="text-gray-500 text-xs">Type:</span>
                      <div className="text-gray-900 font-medium">{getIPTypeLabel(selectedLog.location)}</div>
                    </div>
                    {selectedLog.location.isp && (
                      <div>
                        <span className="text-gray-500 text-xs">ISP:</span>
                        <div className="text-gray-900 text-xs break-all">{selectedLog.location.isp}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* User Agent */}
              <div className="border border-gray-200 rounded p-2">
                <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                  <Activity className="h-3 w-3 mr-1 text-orange-600" />
                  User Agent
                </h4>
                <div className="bg-gray-50 rounded p-1 text-xs font-mono text-gray-800 break-all max-h-16 overflow-y-auto">
                  {selectedLog.userAgent || 'N/A'}
                </div>
              </div>

              {/* Additional Details */}
              {selectedLog.details && (
                <div className="border border-gray-200 rounded p-2">
                  <h4 className="text-xs font-medium text-gray-700 mb-2 flex items-center">
                    <FileText className="h-3 w-3 mr-1 text-purple-600" />
                    Details
                  </h4>
                  <div className="bg-gray-50 rounded p-1 max-h-20 overflow-y-auto">
                    <pre className="text-xs font-mono text-gray-800 whitespace-pre-wrap break-all">
                      {JSON.stringify(selectedLog.details, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-3 py-2 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setShowModal(false)}
                className="px-2 py-1 bg-gray-600 text-white rounded text-xs hover:bg-gray-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Logs;
