import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Search, 
  RefreshCw,
  AlertCircle,
  User,
  Building,
  Mail,
  Phone,
  FileText,
  MapPin,
  Globe,
  Calendar,
  Hash
} from 'lucide-react';

function Kyc() {
  const [kycSubmissions, setKycSubmissions] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  const token = localStorage.getItem('superAdminAccessToken');

  const fetchKycSubmissions = async (page = 1, limit = 10, status = 'all') => {
    try {
      setLoading(true);
      let url = `http://localhost:5000/api/kyc/submissions?page=${page}&limit=${limit}`;
      if (status && status !== 'all') {
        url += `&status=${status}`;
      }

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.ok) {
        const json = await res.json();
        setKycSubmissions(json.data.submissions);
        setPagination(json.data.pagination);
      } else {
        throw new Error('Failed to fetch KYC submissions');
      }
    } catch (e) {
      setError("Failed to load KYC submissions");
    } finally {
      setLoading(false);
    }
  };

  const updateKycStatus = async (submissionId, status, reviewNotes = "") => {
    try {
      setUpdatingStatus(true);
      const res = await fetch(`http://localhost:5000/api/kyc/submissions/${submissionId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status, reviewNotes })
      });

      if (res.ok) {
        // Refresh the submissions list
        await fetchKycSubmissions(pagination.page, pagination.limit, statusFilter);
        setShowModal(false);
        setSelectedSubmission(null);
      } else {
        throw new Error('Failed to update status');
      }
    } catch (e) {
      setError("Failed to update KYC status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchKycSubmissions(1, pagination.limit, statusFilter);
    } else {
      setError("No authentication token found. Please login as super admin.");
    }
  }, [token]);

  const handleStatusFilter = (status) => {
    setStatusFilter(status);
    fetchKycSubmissions(1, pagination.limit, status);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 border-red-200';
      case 'pending': return 'bg-yellow-50 text-gray-900 border-yellow-300';
      case 'under_review': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4" />;
      case 'rejected': return <XCircle className="h-4 w-4" />;
      case 'pending': return <Clock className="h-4 w-4" />;
      case 'under_review': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const filteredSubmissions = kycSubmissions.filter(submission => {
    if (!searchTerm) return true;
    return (
      submission.customerLegalName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.dbaName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.complianceContact?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.operationsContact?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.federalTaxNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const totalCount = kycSubmissions.length;
  const pendingCount = kycSubmissions.filter(s => s.status === 'pending').length;
  const underReviewCount = kycSubmissions.filter(s => s.status === 'under_review').length;
  const approvedCount = kycSubmissions.filter(s => s.status === 'approved').length;
  const rejectedCount = kycSubmissions.filter(s => s.status === 'rejected').length;
  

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
          <h2 className="text-2xl font-semibold text-gray-900">KYC Submissions</h2>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search company, DBA, email, or tax number"
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-64 pl-10 pr-3 py-2 bg-white text-gray-900 placeholder-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-300"
              />
            </div>
            <button
              onClick={() => fetchKycSubmissions(pagination.page, pagination.limit, statusFilter)}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              <RefreshCw className="h-4 w-4 mr-2"/>
              Refresh
            </button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {['pending', 'under_review', 'approved', 'rejected', 'all'].map((key) => (
            <button
              key={key}
              onClick={() => handleStatusFilter(key)}
              className={`px-3 py-1.5 rounded-full text-sm border ${statusFilter === key ? 'bg-gray-800 text-white border-gray-800' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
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
          { label: 'Pending', value: pendingCount, color: 'bg-red-50 border-red-200' },
          { label: 'Under review', value: underReviewCount, color: 'bg-blue-50 border-blue-200' },
          { label: 'Approved / Rejected', value: `${approvedCount} / ${rejectedCount}`, color: 'bg-green-50 border-green-200' }
        ].map((stat, idx) => (
          <div key={idx} className={`${stat.color} border rounded-lg p-4`}>
            <p className="text-xs text-gray-600">{stat.label}</p>
            <p className="mt-1 text-xl font-semibold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
            <p className="text-red-600 text-sm font-medium">{error}</p>
          </div>
        </div>
      )}

      {/* KYC Submissions Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Business
                </th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Submitted
                </th>
                <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSubmissions.map((submission) => (
                <tr key={submission.id} className="hover:bg-gray-50">
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {submission.customerLegalName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {submission.dbaName || 'No DBA'}
                      </div>
                      <div className="text-xs text-gray-400">
                        {submission.businessType}
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div>
                      <div className="text-sm text-gray-900">
                        {submission.complianceContact?.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {submission.complianceContact?.email}
                      </div>
                      <div className="text-xs text-gray-400">
                        {submission.complianceContact?.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div>
                      <div className="text-sm text-gray-900">
                        {submission.servicesProvided}
                      </div>
                      <div className="text-sm text-gray-500">
                        {submission.businessServed}
                      </div>
                      <div className="text-xs text-gray-400">
                        {submission.stateCountry}
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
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
                  <td className="px-3 py-3 whitespace-nowrap text-sm text-gray-500">
                    {new Date(submission.submittedAt).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => {
                        setSelectedSubmission(submission);
                        setShowModal(true);
                      }}
                      className="text-blue-700 hover:text-blue-900 mr-3"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredSubmissions.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center">
                      <div className="h-12 w-12 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                        <Search className="h-5 w-5 text-gray-400" />
                      </div>
                      <p className="text-gray-900 font-medium">No KYC submissions found</p>
                      <p className="text-gray-500 text-sm mt-1">Try adjusting your search or filters</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} results
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => fetchKycSubmissions(pagination.page - 1, pagination.limit, statusFilter)}
                disabled={pagination.page === 1}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="px-3 py-1 text-sm text-gray-700">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                onClick={() => fetchKycSubmissions(pagination.page + 1, pagination.limit, statusFilter)}
                disabled={pagination.page === pagination.totalPages}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Enhanced KYC Detail Modal */}
      {showModal && selectedSubmission && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center overflow-y-auto">
          <div className="relative my-10 w-11/12 max-w-6xl shadow-lg rounded-lg bg-white border border-gray-200 flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Complete KYC Submission Details</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-500 hover:text-gray-700">
                <XCircle className="h-6 w-6" />
              </button>
            </div>

            <div className="px-5 py-4 max-h-96 overflow-y-auto">
              {/* Company Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                    <Building className="h-4 w-4 mr-2" /> Company Information
                  </h4>
                  <div className="grid grid-cols-1 gap-3 text-sm">
                    <div>
                      <p className="text-gray-500">Legal Name</p>
                      <p className="text-gray-900 font-medium">{selectedSubmission.customerLegalName}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">DBA Name</p>
                      <p className="text-gray-900">{selectedSubmission.dbaName || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Business Type</p>
                      <p className="text-gray-900">{selectedSubmission.businessType}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">State/Country</p>
                      <p className="text-gray-900">{selectedSubmission.stateCountry}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Year of Incorporation</p>
                      <p className="text-gray-900">{selectedSubmission.yearOfIncorporation}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Federal Tax Number</p>
                      <p className="text-gray-900">{selectedSubmission.federalTaxNumber || 'Not Provided'}</p>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                    <User className="h-4 w-4 mr-2" /> Contact Information
                  </h4>
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="text-gray-500 font-medium">Compliance Contact</p>
                      <p className="text-gray-900">{selectedSubmission.complianceContact?.name}</p>
                      <p className="text-gray-700 flex items-center"><Mail className="h-3 w-3 mr-1" />{selectedSubmission.complianceContact?.email}</p>
                      <p className="text-gray-700 flex items-center"><Phone className="h-3 w-3 mr-1" />{selectedSubmission.complianceContact?.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 font-medium">Operations Contact</p>
                      <p className="text-gray-900">{selectedSubmission.operationsContact?.name}</p>
                      <p className="text-gray-700 flex items-center"><Mail className="h-3 w-3 mr-1" />{selectedSubmission.operationsContact?.email}</p>
                      <p className="text-gray-700 flex items-center"><Phone className="h-3 w-3 mr-1" />{selectedSubmission.operationsContact?.phone}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4 mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                  <MapPin className="h-4 w-4 mr-2" /> Address Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 font-medium">Physical Address</p>
                    <p className="text-gray-900">{selectedSubmission.physicalAddress}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 font-medium">Billing Address</p>
                    <p className="text-gray-900">{selectedSubmission.billingAddress}</p>
                  </div>
                  {selectedSubmission.parentCompanyAddress && (
                    <div>
                      <p className="text-gray-500 font-medium">Parent Company Address</p>
                      <p className="text-gray-900">{selectedSubmission.parentCompanyAddress}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Business Details */}
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4 mb-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                  <FileText className="h-4 w-4 mr-2" /> Business Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Services Provided</p>
                    <p className="text-gray-900">{selectedSubmission.servicesProvided}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Business Served</p>
                    <p className="text-gray-900">{selectedSubmission.businessServed}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Telemarketing</p>
                    <p className="text-gray-900">{selectedSubmission.telemarketing ? 'Yes' : 'No'}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Auto-dialed</p>
                    <p className="text-gray-900">{selectedSubmission.autoDialed ? 'Yes' : 'No'}</p>
                  </div>
                </div>
                {selectedSubmission.additionalDetails && (
                  <div className="mt-4 text-sm">
                    <p className="text-gray-500 font-medium">Additional Details</p>
                    <p className="text-gray-900 mt-1 bg-white p-3 rounded border">{selectedSubmission.additionalDetails}</p>
                  </div>
                )}
              </div>

              {/* Online Presence */}
              {(selectedSubmission.website || selectedSubmission.socialMedia) && (
                <div className="bg-gray-50 border border-gray-200 rounded-md p-4 mb-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                    <Globe className="h-4 w-4 mr-2" /> Online Presence
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {selectedSubmission.website && (
                      <div>
                        <p className="text-gray-500">Website</p>
                        <p className="text-gray-900">{selectedSubmission.website}</p>
                      </div>
                    )}
                    {selectedSubmission.socialMedia && (
                      <div>
                        <p className="text-gray-500">Social Media</p>
                        <p className="text-gray-900">{selectedSubmission.socialMedia}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Owners Information */}
              {selectedSubmission.ownersInfo && (
                <div className="bg-gray-50 border border-gray-200 rounded-md p-4 mb-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                    <User className="h-4 w-4 mr-2" /> Owners Information
                  </h4>
                  <div className="text-sm">
                    <p className="text-gray-500">Names of All Owners</p>
                    <p className="text-gray-900 bg-white p-3 rounded border">{selectedSubmission.ownersInfo}</p>
                  </div>
                </div>
              )}

              {/* User Information */}
              {selectedSubmission.user && (
                <div className="bg-gray-50 border border-gray-200 rounded-md p-4 mb-6">
                  <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                    <User className="h-4 w-4 mr-2" /> Submitting User
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Name</p>
                      <p className="text-gray-900">{selectedSubmission.user.firstName} {selectedSubmission.user.lastName}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Email</p>
                      <p className="text-gray-900">{selectedSubmission.user.email}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Submission Details */}
              <div className="bg-gray-50 border border-gray-200 rounded-md p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
                  <Calendar className="h-4 w-4 mr-2" /> Submission Details
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Submission ID</p>
                    <p className="text-gray-900 font-mono text-xs">{selectedSubmission.id}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Submitted At</p>
                    <p className="text-gray-900">{new Date(selectedSubmission.submittedAt).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Status</p>
                    <p className="text-gray-900 capitalize">{selectedSubmission.status?.replace('_', ' ')}</p>
                  </div>
                </div>
                {selectedSubmission.reviewedAt && (
                  <div className="mt-4 text-sm">
                    <p className="text-gray-500">Reviewed At</p>
                    <p className="text-gray-900">{new Date(selectedSubmission.reviewedAt).toLocaleString()}</p>
                  </div>
                )}
                {selectedSubmission.reviewNotes && (
                  <div className="mt-4 text-sm">
                    <p className="text-gray-500">Review Notes</p>
                    <p className="text-gray-900 bg-white p-3 rounded border">{selectedSubmission.reviewNotes}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="px-5 py-4 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                <span className="mr-4">Status: <span className="font-medium text-gray-900 capitalize">{selectedSubmission.status?.replace('_', ' ')}</span></span>
                <span>Submitted: {new Date(selectedSubmission.submittedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => updateKycStatus(selectedSubmission.id, 'under_review')}
                  disabled={updatingStatus}
                  className="px-3 py-2 rounded-md text-sm bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  Under Review
                </button>
                <button
                  onClick={() => updateKycStatus(selectedSubmission.id, 'approved')}
                  disabled={updatingStatus}
                  className="px-3 py-2 rounded-md text-sm bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
                >
                  Approve
                </button>
                <button
                  onClick={() => updateKycStatus(selectedSubmission.id, 'rejected')}
                  disabled={updatingStatus}
                  className="px-3 py-2 rounded-md text-sm bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Kyc;