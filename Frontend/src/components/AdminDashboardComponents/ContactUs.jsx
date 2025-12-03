import React, { useEffect, useState } from 'react';
import {
  Eye,
  Search,
  RefreshCw,
  XCircle,
  Mail,
  Phone
} from 'lucide-react';

function ContactUs() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });

  const token = localStorage.getItem('superAdminAccessToken');

  const fetchSubmissions = async (page = 1, limit = 10, status = 'all') => {
    try {
      setLoading(true);
      let url = `http://localhost:5000/api/contact/submissions?page=${page}&limit=${limit}`;
      if (status && status !== 'all') {
        url += `&status=${status}`;
      }

      const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Failed to fetch contact submissions');
      const json = await res.json();
      setSubmissions(json.data.submissions);
      setPagination(json.data.pagination);
    } catch (e) {
      setError('Failed to load contact submissions');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (submissionId, status, responseNotes = '') => {
    try {
      setUpdatingStatus(true);
      const res = await fetch(`http://localhost:5000/api/contact/submissions/${submissionId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status, responseNotes })
      });
      if (!res.ok) throw new Error('Failed to update status');
      await fetchSubmissions(pagination.page, pagination.limit, statusFilter);
      setShowModal(false);
      setSelectedSubmission(null);
    } catch (e) {
      setError('Failed to update contact status');
    } finally {
      setUpdatingStatus(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchSubmissions(1, pagination.limit, statusFilter);
    } else {
      setError('No authentication token found. Please login as super admin.');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
    fetchSubmissions(1, pagination.limit, status);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case 'resolved': return 'bg-green-100 text-green-800 border border-green-200';
      case 'closed': return 'bg-gray-100 text-gray-800 border border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  const filtered = submissions.filter((s) => {
    if (!searchTerm) return true;
    const q = searchTerm.toLowerCase();
    return (
      s.userName?.toLowerCase().includes(q) ||
      s.userEmail?.toLowerCase().includes(q) ||
      s.userPhone?.toLowerCase().includes(q) ||
      s.subject?.toLowerCase().includes(q)
    );
  });

  const totalCount = submissions.length;
  const newCount = submissions.filter((s) => s.status === 'new').length;
  const inProgressCount = submissions.filter((s) => s.status === 'in_progress').length;
  const resolvedCount = submissions.filter((s) => s.status === 'resolved').length;
  const closedCount = submissions.filter((s) => s.status === 'closed').length;

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="animate-pulse grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-100 h-20 rounded" />
            ))}
          </div>
          <div className="animate-pulse h-10 bg-gray-100 rounded mb-4" />
          <div className="animate-pulse h-64 bg-gray-100 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="">
      {/* Header + Controls */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <h2 className="text-2xl font-semibold text-gray-900">Website Contact Us Submissions</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search by name, email, phone, subject"
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-72 pl-10 pr-3 py-2 bg-white text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300"
              />
            </div>
            <button
              onClick={() => fetchSubmissions(pagination.page, pagination.limit, statusFilter)}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {['new', 'in_progress', 'resolved', 'closed', 'all'].map((key) => (
            <button
              key={key}
              onClick={() => handleStatusFilter(key)}
              className={`px-3 py-1.5 rounded-full text-sm border ${
                statusFilter === key
                  ? 'bg-gray-800 text-white border-gray-800'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {key.replace('_', ' ').charAt(0).toUpperCase() + key.slice(1).replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Counts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {[
          { label: 'Total', value: totalCount, color: 'bg-gray-50 border-gray-200' },
          { label: 'New', value: newCount, color: 'bg-blue-50 border-blue-200' },
          { label: 'In progress', value: inProgressCount, color: 'bg-red-50 border-red-200' },
          { label: 'Resolved / Closed', value: `${resolvedCount} / ${closedCount}`, color: 'bg-green-50 border-green-200' }
        ].map((stat, idx) => (
          <div key={idx} className={`${stat.color} border rounded-lg p-4`}>
            <p className="text-xs text-gray-600">{stat.label}</p>
            <p className="mt-1 text-xl font-semibold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <p className="text-red-600 text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-gray-50">
                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{s.userName}</div>
                    {/* <div className="text-sm text-gray-500">User ID: {s.userId || 'N/A'}</div> */}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{s.userEmail}</div>
                    <div className="text-sm text-gray-500">{s.userPhone}</div>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    <div className="text-sm text-gray-900 truncate max-w-xs" title={s.subject}>{s.subject}</div>
                    <div className="text-xs text-gray-500 truncate max-w-xs" title={s.message}>{s.message}</div>
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    {(() => {
                      const raw = s.status || 'new';
                      const label = raw.replace('_', ' ');
                      const pretty = label.charAt(0).toUpperCase() + label.slice(1);
                      
                      // Use inline styles since Tailwind colors are customized
                      const getStatusStyle = (status) => {
                        switch (status) {
                          case 'new': 
                            return { 
                              backgroundColor: '#dbeafe', 
                              color: '#1e40af', 
                              border: '1px solid #bfdbfe' 
                            };
                          case 'in_progress': 
                            return { 
                              backgroundColor: '#fef3c7', 
                              color: '#92400e', 
                              border: '1px solid #fde68a' 
                            };
                          case 'resolved': 
                            return { 
                              backgroundColor: '#d1fae5', 
                              color: '#065f46', 
                              border: '1px solid #a7f3d0' 
                            };
                          case 'closed': 
                            return { 
                              backgroundColor: '#f1f5f9', 
                              color: '#334155', 
                              border: '1px solid #cbd5e1' 
                            };
                          default: 
                            return { 
                              backgroundColor: '#f3f4f6', 
                              color: '#374151', 
                              border: '1px solid #d1d5db' 
                            };
                        }
                      };
                      
                      return (
                        <span 
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                          style={getStatusStyle(raw)}
                        >
                          {pretty}
                        </span>
                      );
                    })()}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-500">{new Date(s.submittedAt).toLocaleDateString()}</td>
                  <td className="px-3 py-2 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => { setSelectedSubmission(s); setShowModal(true); }}
                      className="text-blue-700 hover:text-blue-900 mr-3 "
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-sm text-gray-500">No submissions found.</td>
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
              Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} results
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => fetchSubmissions(pagination.page - 1, pagination.limit, statusFilter)}
                disabled={pagination.page === 1}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="px-3 py-1 text-sm text-gray-700">Page {pagination.page} of {pagination.totalPages}</span>
              <button
                onClick={() => fetchSubmissions(pagination.page + 1, pagination.limit, statusFilter)}
                disabled={pagination.page === pagination.totalPages}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {showModal && selectedSubmission && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center overflow-y-auto">
          <div className="relative my-10 w-11/12 max-w-4xl shadow-lg rounded-lg bg-white border border-gray-200">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Contact Submission</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <XCircle className="h-6 w-6" />
              </button>
            </div>
            <div className="px-5 py-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">User</h4>
                  <div className="text-sm text-gray-900">{selectedSubmission.userName}</div>
                  <div className="text-sm text-gray-700 flex items-center mt-1"><Mail className="h-3 w-3 mr-1" />{selectedSubmission.userEmail}</div>
                  <div className="text-sm text-gray-700 flex items-center mt-1"><Phone className="h-3 w-3 mr-1" />{selectedSubmission.userPhone}</div>
                </div>
                <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Submission</h4>
                  <div className="text-sm text-gray-900"><span className="text-gray-600">Subject:</span> {selectedSubmission.subject}</div>
                  <div className="text-sm text-gray-900 mt-2">
                    <span className="text-gray-600">Message:</span>
                    <p className="mt-1 whitespace-pre-wrap">{selectedSubmission.message}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-5 py-4 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                <span className="mr-4">Status: <span className="font-medium text-gray-900">{selectedSubmission.status.replace('_', ' ')}</span></span>
                <span>Submitted: {new Date(selectedSubmission.submittedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => updateStatus(selectedSubmission.id, 'in_progress')}
                  disabled={updatingStatus}
                  className="px-3 py-2 rounded-md text-sm bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  In Progress
                </button>
                <button
                  onClick={() => updateStatus(selectedSubmission.id, 'resolved')}
                  disabled={updatingStatus}
                  className="px-3 py-2 rounded-md text-sm bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
                >
                  Resolve
                </button>
                <button
                  onClick={() => updateStatus(selectedSubmission.id, 'closed')}
                  disabled={updatingStatus}
                  className="px-3 py-2 rounded-md text-sm bg-gray-700 text-white hover:bg-gray-800 disabled:opacity-50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ContactUs;


