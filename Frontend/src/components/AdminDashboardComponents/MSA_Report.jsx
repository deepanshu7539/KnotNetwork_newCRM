import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Download, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  Filter,
  Calendar,
  User,
  Mail,
  Phone,
  MapPin,
  Building,
  X
} from 'lucide-react';

function MSA_Report() {
  const [msaSubmissions, setMsaSubmissions] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [activeSignatureTab, setActiveSignatureTab] = useState('drawn');

  const itemsPerPage = 10;

  useEffect(() => {
    fetchMSASubmissions();
  }, [currentPage, statusFilter, dateFilter]);

  const fetchMSASubmissions = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('superAdminAccessToken');
      
      let url = `http://localhost:5000/api/msa/submissions?page=${currentPage}&limit=${itemsPerPage}`;
      
      if (statusFilter !== 'all') {
        url += `&status=${statusFilter}`;
      }
      
      if (dateFilter) {
        url += `&date=${dateFilter}`;
      }

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.status === 401) {
        localStorage.removeItem('superAdminAccessToken');
        localStorage.removeItem('superAdminRefreshToken');
        window.location.href = '/super-admin-login';
        return;
      }

      if (response.ok) {
        const data = await response.json();
        setMsaSubmissions(data.data || []);
        setTotalPages(Math.ceil((data.pagination?.total || 0) / itemsPerPage));
        setTotalCount(data.pagination?.total || 0);
      } else {
        setError('Failed to fetch MSA submissions');
      }
    } catch (err) {
      setError('Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (submissionId, newStatus, reviewNotes = '') => {
    try {
      const token = localStorage.getItem('superAdminAccessToken');
      
      const response = await fetch(`http://localhost:5000/api/msa/${submissionId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          status: newStatus,
          reviewNotes: reviewNotes
        })
      });

      if (response.ok) {
        fetchMSASubmissions();
        setShowModal(false);
        setSelectedSubmission(null);
      } else {
        setError('Failed to update status');
      }
    } catch (err) {
      setError('Network error occurred');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'under_review':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'under_review':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const filteredSubmissions = msaSubmissions.filter(submission =>
    submission.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    submission.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    submission.company_type?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const exportToCSV = () => {
    const csvContent = [
      ['Customer Name', 'Email', 'Company Type', 'Status', 'Submitted At', 'Reviewed At'].join(','),
      ...filteredSubmissions.map(submission => [
        submission.customer_name,
        submission.email,
        submission.company_type,
        submission.status,
        formatDate(submission.submitted_at),
        submission.reviewed_at ? formatDate(submission.reviewed_at) : 'Not Reviewed'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `msa-submissions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-2 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">MSA Reports</h1>
            <p className="text-gray-600 text-sm">Manage and review Master Services Agreement submissions</p>
          </div>
          <button
            onClick={exportToCSV}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Total Submissions</p>
              <p className="text-xl font-bold text-gray-900">{totalCount}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-red-50 rounded-lg">
              <Clock className="h-5 w-5 text-red-500" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Pending</p>
              <p className="text-xl font-bold text-gray-900">
                {msaSubmissions.filter(s => s.status === 'pending').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Approved</p>
              <p className="text-xl font-bold text-gray-900">
                {msaSubmissions.filter(s => s.status === 'approved').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <XCircle className="h-5 w-5 text-red-600" />
            </div>
            <div className="ml-3">
              <p className="text-xs font-medium text-gray-600">Rejected</p>
              <p className="text-xl font-bold text-gray-900">
                {msaSubmissions.filter(s => s.status === 'rejected').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border bg-white border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border bg-white text-gray-400 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="under_review">Under Review</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-3 py-2 border bg-white text-gray-400 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm"
          />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      {/* Submissions Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Submitted
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSubmissions.map((submission) => (
                <tr key={submission.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {submission.customer_name}
                      </div>
                      <div className="text-xs text-gray-500">{submission.email}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{submission.company_type}</div>
                    <div className="text-xs text-gray-500">{submission.registered_at}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    {(() => {
                      const rawNormalized = (submission.status || 'pending').toString().trim().toLowerCase();
                      const label = rawNormalized.replace('_', ' ');
                      const pretty = label.charAt(0).toUpperCase() + label.slice(1);
                      
                      const getStatusStyle = (status) => {
                        switch (status) {
                          case 'approved': 
                            return { 
                              backgroundColor: '#d1fae5', 
                              color: '#065f46', 
                              border: '1px solid #a7f3d0' 
                            };
                          case 'rejected': 
                            return { 
                              backgroundColor: '#fee2e2', 
                              color: '#991b1b', 
                              border: '1px solid #fca5a5' 
                            };
                          case 'pending': 
                            return { 
                              backgroundColor: '#fef3c7', 
                              color: '#92400e', 
                              border: '1px solid #fde68a' 
                            };
                          case 'under_review': 
                            return { 
                              backgroundColor: '#dbeafe', 
                              color: '#1e40af', 
                              border: '1px solid #bfdbfe' 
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
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium"
                          style={getStatusStyle(rawNormalized)}
                        >
                          {getStatusIcon(rawNormalized)}
                          <span className="leading-none">{pretty}</span>
                        </span>
                      );
                    })()}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(submission.submitted_at)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => {
                        setSelectedSubmission(submission);
                        setShowModal(true);
                      }}
                      className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200">
            <div className="flex-1 flex justify-between sm:hidden">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="relative inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="ml-3 relative inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing page <span className="font-medium">{currentPage}</span> of{' '}
                  <span className="font-medium">{totalPages}</span>
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {showModal && selectedSubmission && (
        <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-4 border w-11/12 max-w-4xl shadow-2xl rounded-lg bg-white">
            <div className="mt-2">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-gray-900">MSA Submission Details</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Customer Information */}
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-base font-semibold text-gray-900 mb-3 flex items-center">
                      <User className="h-4 w-4 mr-2 text-blue-600" />
                      Customer Information
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <User className="h-3 w-3 text-gray-400 mr-2" />
                        <span className="text-xs text-gray-600 w-16">Name:</span>
                        <span className="ml-1 text-black text-xs font-semibold">{selectedSubmission.customer_name}</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-3 w-3 text-gray-400 mr-2" />
                        <span className="text-xs text-gray-600 w-16">Email:</span>
                        <span className="ml-1 text-black text-xs font-semibold">{selectedSubmission.email}</span>
                      </div>
                      <div className="flex items-center">
                        <Phone className="h-3 w-3 text-gray-400 mr-2" />
                        <span className="text-xs text-gray-600 w-16">Phone:</span>
                        <span className="ml-1 text-black text-xs font-semibold">{selectedSubmission.phone_number}</span>
                      </div>
                      <div className="flex items-center">
                        <Building className="h-3 w-3 text-gray-400 mr-2" />
                        <span className="text-xs text-gray-600 w-16">Company:</span>
                        <span className="ml-1 text-black text-xs font-semibold">{selectedSubmission.company_type}</span>
                      </div>
                    </div>
                  </div>

                  {/* Address Information */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-base font-semibold text-gray-900 mb-3 flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-blue-600" />
                      Address Information
                    </h4>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 text-gray-400 mr-2" />
                        <span className="text-xs text-gray-600 w-16">Address:</span>
                        <span className="ml-1 text-black text-xs font-semibold">{selectedSubmission.address_1}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-xs text-gray-600 w-16 ml-5">City:</span>
                        <span className="ml-1 text-black text-xs font-semibold">{selectedSubmission.city}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-xs text-gray-600 w-16 ml-5">State:</span>
                        <span className="ml-1 text-black text-xs font-semibold">{selectedSubmission.state}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-xs text-gray-600 w-16 ml-5">Country:</span>
                        <span className="ml-1 text-black text-xs font-semibold">{selectedSubmission.country}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Signature Section */}
                <div className="space-y-4">
                  {(selectedSubmission.signatureDataUrl || selectedSubmission.drawnSignatureDataUrl || selectedSubmission.uploadedSignatureDataUrl) && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="text-base font-semibold text-gray-900 mb-3 flex items-center">
                        <FileText className="h-4 w-4 mr-2 text-blue-600" />
                        Signature
                      </h4>
                      
                      {/* Signature Tabs */}
                      <div className="flex space-x-1 mb-3">
                        {selectedSubmission.drawnSignatureDataUrl && (
                          <button
                            onClick={() => setActiveSignatureTab('drawn')}
                            className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                              activeSignatureTab === 'drawn' 
                                ? 'bg-blue-600 text-white shadow-md' 
                                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                            }`}
                          >
                            Drawn
                          </button>
                        )}
                        {selectedSubmission.uploadedSignatureDataUrl && (
                          <button
                            onClick={() => setActiveSignatureTab('uploaded')}
                            className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                              activeSignatureTab === 'uploaded' 
                                ? 'bg-blue-600 text-white shadow-md' 
                                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                            }`}
                          >
                            Uploaded
                          </button>
                        )}
                      </div>
                      
                      {/* Signature Display */}
                      <div className="text-center bg-white p-3 rounded border border-gray-200">
                        {activeSignatureTab === 'drawn' && selectedSubmission.drawnSignatureDataUrl && (
                          <img
                            src={selectedSubmission.drawnSignatureDataUrl}
                            alt="Drawn Signature"
                            className="max-w-xs mx-auto block rounded shadow-sm"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'block';
                            }}
                          />
                        )}
                        {activeSignatureTab === 'uploaded' && selectedSubmission.uploadedSignatureDataUrl && (
                          <img
                            src={selectedSubmission.uploadedSignatureDataUrl}
                            alt="Uploaded Signature"
                            className="max-w-xs mx-auto block rounded shadow-sm"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'block';
                            }}
                          />
                        )}
                        <p className="text-xs text-gray-500 text-center mt-1" style={{display: 'none'}}>
                          Signature image could not be loaded
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Status Actions */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-base font-semibold text-gray-900 mb-3">Status Actions</h4>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleStatusUpdate(selectedSubmission.id, 'rejected')}
                        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors shadow-md hover:shadow-lg text-sm"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(selectedSubmission.id, 'under_review')}
                        className="px-4 py-2 bg-yellow-600 text-black rounded hover:bg-yellow-600 transition-colors shadow-md hover:shadow-lg text-sm"
                      >
                        Under Review
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(selectedSubmission.id, 'approved')}
                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors shadow-md hover:shadow-lg text-sm"
                      >
                        Approve
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MSA_Report;