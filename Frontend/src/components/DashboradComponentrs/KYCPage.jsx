import React, { useState, useEffect } from "react"; // Add useEffect
import { getAccessToken, getCurrentUser } from "../../utils/auth"; // Add getCurrentUser

// Move component definitions outside to prevent re-creation on each render
const Input = ({ label, icon, name, value, onChange, error, ...props }) => (
  <div className="space-y-1">
    <label className="block text-xs font-medium text-gray-700">
      {label}
      {props.required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
      <input
        {...props}
        name={name}
        value={value || ''}
        onChange={onChange}
        className={`w-full ${
          icon ? "pl-9" : "pl-3"
        } pr-3 py-2.5 bg-gray-50 border ${
          error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
        } rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 transition-colors`}
      />
    </div>
    {error && (
      <p className="text-xs text-red-600 mt-1 flex items-center">
        <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {error}
      </p>
    )}
  </div>
);

const Select = ({ label, children, icon, name, value, onChange, error, ...props }) => (
  <div className="space-y-1">
    <label className="block text-xs font-medium text-gray-700">
      {label}
      {props.required && <span className="text-red-500 ml-1">*</span>}
    </label>
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10">
          {icon}
        </div>
      )}
      <select
        {...props}
        name={name}
        value={value || ''}
        onChange={onChange}
        className={`w-full ${
          icon ? "pl-9" : "pl-3"
        } pr-3 py-2.5 bg-gray-50 border ${
          error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
        } rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 transition-colors appearance-none`}
      >
        {children}
      </select>
      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none">
        <svg
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
    {error && (
      <p className="text-xs text-red-600 mt-1 flex items-center">
        <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {error}
      </p>
    )}
  </div>
);

const TextArea = ({ label, icon, name, value, onChange, error, minLength, maxLength, ...props }) => (
  <div className="space-y-1">
    <label className="block text-xs font-medium text-gray-700">
      {label}
      {props.required && <span className="text-red-500 ml-1">*</span>}
      {minLength && (
        <span className="text-xs text-gray-500 ml-2">
          (min {minLength} characters{maxLength ? `, max ${maxLength}` : ''})
        </span>
      )}
    </label>
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-3 text-gray-400">{icon}</div>
      )}
      <textarea
        {...props}
        name={name}
        value={value || ''}
        onChange={onChange}
        className={`w-full ${
          icon ? "pl-9" : "pl-3"
        } pr-3 py-2.5 bg-gray-50 border ${
          error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
        } rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 transition-colors resize-none`}
      />
    </div>
    {value && minLength && (
      <div className="text-xs text-gray-500">
        {value.length} / {minLength} characters minimum
        {value.length < minLength && (
          <span className="text-red-500 ml-1">
            (Need {minLength - value.length} more)
          </span>
        )}
      </div>
    )}
    {error && (
      <p className="text-xs text-red-600 mt-1 flex items-center">
        <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
        {error}
      </p>
    )}
  </div>
);

const KYCPage = () => {
  const [formData, setFormData] = useState({
    dba_name: "",
    business: "",
    customer_legal_name: "",
    state_country: "",
    year_of_incorporation: "",
    fedral_tax_number: "",
    physical_address: "",
    Billing_address: "",
    intity_company_address: "",
    website: "",
    social_media: "",
    name_of_all: "",
    complance_name: "",
    complance_email: "",
    complance_mobile: "",
    opration_name: "",
    opration_email: "",
    opration_mobile: "",
    services_provided: "",
    business_served: "",
    telemarketing: "",
    auto_dialed: "",
  });
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    success: false,
    message: "",
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [existingKYC, setExistingKYC] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(true); // Add this state

  // Load existing KYC data when component mounts
  useEffect(() => {
    const loadExistingKYC = async () => {
      try {
        const token = getAccessToken();
        if (!token) {
          setLoading(false);
          return;
        }

        const response = await fetch('http://localhost:5000/api/kyc/my-submissions', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.data.length > 0) {
            // Get the most recent submission
            const latestKYC = data.data[0];
            setExistingKYC(latestKYC);
            
            // Only auto-hide form if KYC is approved
            if (latestKYC.status === 'approved') {
              setShowForm(false);
            } else {
              // For pending/rejected, show form but pre-fill data
              setShowForm(true);
              if (latestKYC.status === 'pending' || latestKYC.status === 'rejected') {
                setFormData({
                  dba_name: latestKYC.dba_name || "",
                  business: latestKYC.business_type || "",
                  customer_legal_name: latestKYC.customer_legal_name || "",
                  state_country: latestKYC.state_country || "",
                  year_of_incorporation: latestKYC.year_of_incorporation || "",
                  fedral_tax_number: latestKYC.federal_tax_number || "",
                  physical_address: latestKYC.physical_address || "",
                  Billing_address: latestKYC.billing_address || "",
                  intity_company_address: latestKYC.parent_company_address || "",
                  website: latestKYC.website || "",
                  social_media: latestKYC.social_media || "",
                  name_of_all: latestKYC.owners_info || "",
                  complance_name: latestKYC.compliance_contact_name || "",
                  complance_email: latestKYC.compliance_contact_email || "",
                  complance_mobile: latestKYC.compliance_contact_phone || "",
                  opration_name: latestKYC.operations_contact_name || "",
                  opration_email: latestKYC.operations_contact_email || "",
                  opration_mobile: latestKYC.operations_contact_phone || "",
                  services_provided: latestKYC.services_provided || "",
                  business_served: latestKYC.business_served || "",
                  telemarketing: latestKYC.telemarketing ? "Yes" : "No",
                  auto_dialed: latestKYC.auto_dialed ? "Yes" : "No",
                });
                setAdditionalDetails(latestKYC.additional_details || "");
              }
            }
          }
        }
      } catch (error) {
        console.error('Error loading existing KYC:', error);
      } finally {
        setLoading(false);
      }
    };

    loadExistingKYC();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error when user starts typing
    if (validationErrors[name]) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validation functions
  const validateField = (name, value) => {
    switch (name) {
      case 'fedral_tax_number':
        // Only validate if value is provided
        if (value && value.trim() !== '') {
          const taxRegex = /^\d{2}-\d{7}$/;
          if (!taxRegex.test(value)) {
            return 'Must be in format XX-XXXXXXX (e.g., 12-3456789)';
          }
        }
        break;
      case 'name_of_all':
        if (value.length < 10) {
          return `Must be at least 10 characters (currently ${value.length})`;
        }
        if (value.length > 1000) {
          return 'Must be less than 1000 characters';
        }
        break;
      case 'physical_address':
      case 'Billing_address':
      case 'intity_company_address':
        if (value.length < 10) {
          return `Must be at least 10 characters (currently ${value.length})`;
        }
        break;
      case 'complance_email':
      case 'opration_email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return 'Please enter a valid email address';
        }
        break;
      case 'complance_mobile':
      case 'opration_mobile':
        const cleanPhone = value.replace(/[^\d]/g, '');
        if (cleanPhone.length < 10 || cleanPhone.length > 15) {
          return 'Phone number must be 10-15 digits';
        }
        break;
      case 'website':
        if (value && !value.startsWith('http')) {
          return 'Website must start with http:// or https://';
        }
        break;
      case 'year_of_incorporation':
        const year = parseInt(value);
        const currentYear = new Date().getFullYear();
        if (year < 1800 || year > currentYear) {
          return `Year must be between 1800 and ${currentYear}`;
        }
        break;
    }
    return '';
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    if (error) {
      setValidationErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ success: false, message: "" });
    setValidationErrors({});

    try {
      // Get the authentication token
      const token = getAccessToken();
      
      if (!token) {
        setSubmitStatus({
          success: false,
          message: "❌ Authentication required. Please log in again.",
        });
        setIsSubmitting(false);
        return;
      }

      const cleanPhone = (phone) => {
        if (!phone) return '';
        let cleaned = phone.replace(/[^\d]/g, '');
        if (cleaned.length > 15) {
          cleaned = cleaned.substring(0, 15);
        }
        return cleaned;
      };

      const kycData = {
        dba_name: formData.dba_name.trim(),
        business_type: formData.business,
        customer_legal_name: formData.customer_legal_name.trim(),
        state_country: formData.state_country.trim(),
        year_of_incorporation: parseInt(formData.year_of_incorporation),
        federal_tax_number: formData.fedral_tax_number.trim() || null, // Allow null if empty
        physical_address: formData.physical_address.trim(),
        billing_address: formData.Billing_address.trim(),
        parent_company_address: formData.intity_company_address.trim(),
        website: formData.website ? formData.website.trim() : null,
        social_media: formData.social_media ? formData.social_media.trim() : null,
        owners_info: formData.name_of_all.trim(),
        compliance_contact_name: formData.complance_name.trim(),
        compliance_contact_email: formData.complance_email.trim(),
        compliance_contact_phone: cleanPhone(formData.complance_mobile),
        operations_contact_name: formData.opration_name.trim(),
        operations_contact_email: formData.opration_email.trim(),
        operations_contact_phone: cleanPhone(formData.opration_mobile),
        services_provided: formData.services_provided,
        business_served: formData.business_served,
        telemarketing: formData.telemarketing === 'Yes',
        auto_dialed: formData.auto_dialed === 'Yes',
        additional_details: additionalDetails ? additionalDetails.trim() : null
      };

      const response = await fetch('/api/kyc/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`, // Add the auth token
        },
        body: JSON.stringify(kycData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus({
          success: true,
          message: data.message || "✅ Your KYC form has been submitted successfully! We'll review your information and contact you within 2-3 business days.",
        });
        
        setFormData({
          dba_name: "", business: "", customer_legal_name: "", state_country: "",
          year_of_incorporation: "", fedral_tax_number: "", physical_address: "",
          Billing_address: "", intity_company_address: "", website: "", social_media: "",
          name_of_all: "", complance_name: "", complance_email: "", complance_mobile: "",
          opration_name: "", opration_email: "", opration_mobile: "", services_provided: "",
          business_served: "", telemarketing: "", auto_dialed: "",
        });
        setAdditionalDetails('');
        setValidationErrors({});
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        // Handle validation errors from backend
        if (data.errors && data.errors.length > 0) {
          const backendErrors = {};
          data.errors.forEach(error => {
            backendErrors[error.field] = error.message;
          });
          setValidationErrors(backendErrors);
        }
        
        setSubmitStatus({
          success: false,
          message: data.message || "❌ Please correct the errors below and try again.",
        });
      }
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: "❌ Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading KYC information...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show approved status (form is hidden)
  if (existingKYC && existingKYC.status === 'approved' && !showForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="text-green-600 mb-4">
              <svg className="h-16 w-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-green-800 mb-2">KYC Approved!</h2>
            <p className="text-green-700 mb-4">Your KYC verification has been completed and approved.</p>
            <div className="bg-white rounded-lg p-4 text-left">
              <p className="text-sm text-green-600"><strong>Submission ID:</strong> {existingKYC.id}</p>
              <p className="text-sm text-green-600"><strong>Approved Date:</strong> {existingKYC.reviewed_at ? new Date(existingKYC.reviewed_at).toLocaleDateString() : 'N/A'}</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              View Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show pending status (form is hidden but can be shown)
  if (existingKYC && existingKYC.status === 'pending' && !showForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <div className="text-yellow-600 mb-4">
              <svg className="h-16 w-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-yellow-800 mb-2">KYC Under Review</h2>
            <p className="text-yellow-700 mb-4">Your KYC submission is currently being reviewed. We'll contact you within 2-3 business days.</p>
            <div className="bg-white rounded-lg p-4 text-left">
              <p className="text-sm text-yellow-600"><strong>Submission ID:</strong> {existingKYC.id}</p>
              <p className="text-sm text-yellow-600"><strong>Submitted Date:</strong> {existingKYC.submitted_at ? new Date(existingKYC.submitted_at).toLocaleDateString() : 'N/A'}</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
            >
              View/Update Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show the main form (either new or pre-filled)
  return (
    <div
      className=""
      style={{
        fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace",
        letterSpacing: "-0.03em",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="relative bg-gray-900 rounded-t-xl overflow-hidden p-8 mb-0">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
              <div
                className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-blue-400 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute top-1/2 right-1/3 w-24 h-24 bg-blue-300 rounded-full blur-2xl animate-pulse"
                style={{ animationDelay: "2s" }}
              ></div>
            </div>
          </div>

          <div className="relative z-10">
            {/* <div className="flex items-center mb-6">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="ml-2 text-sm font-light tracking-tight text-blue-200">
                KnotNetworks
              </span>
            </div> */}

            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <span className="px-2 py-1 bg-blue-900/80 rounded-full text-xs text-blue-200 mb-2 inline-block tracking-tight">
                  KYC VERIFICATION
                </span>

                <h1 className="text-3xl font-light text-white tracking-tighter mb-2">
                  Customer Onboarding KYC Questionnaire
                </h1>

                <p className="text-blue-200 text-sm font-light mb-4">
                  Complete your KYC verification to access our secure network
                  services.
                </p>

                <div className="h-0.5 w-16 bg-blue-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white rounded-b-xl shadow-xl p-8">
          {submitStatus.message && (
            <div
              className={`p-4 mb-6 rounded-lg text-sm ${
                submitStatus.success
                  ? "bg-green-100 text-green-700 border border-green-200"
                  : "bg-red-100 text-red-700 border border-red-200"
              }`}
            >
              {submitStatus.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Business Information */}
            <section className="space-y-4">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg
                    className="h-4 w-4 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-800">
                  Business Information
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="DBA Trade Name(s)*"
                  name="dba_name"
                  value={formData.dba_name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={validationErrors.dba_name}
                  placeholder="Enter trade name"
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  }
                />

                <Select
                  label="Type of Business*"
                  name="business"
                  value={formData.business}
                  onChange={handleChange}
                  error={validationErrors.business}
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6"
                      />
                    </svg>
                  }
                >
                  <option value="">Select type</option>
                  <option value="Wholesale">Wholesale</option>
                  <option value="Wireless Telecom">Wireless Telecom</option>
                  <option value="Retail and Enterprise">
                    Retail and Enterprise
                  </option>
                </Select>

                <Input
                  label="Customer Legal Name*"
                  name="customer_legal_name"
                  value={formData.customer_legal_name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={validationErrors.customer_legal_name}
                  placeholder="Enter legal company name"
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  }
                />

                <Input
                  label="State/Country*"
                  name="state_country"
                  value={formData.state_country}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={validationErrors.state_country}
                  placeholder="e.g., California, USA"
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  }
                />

                <Input
                  label="Year of Incorporation*"
                  name="year_of_incorporation"
                  value={formData.year_of_incorporation}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={validationErrors.year_of_incorporation}
                  placeholder="YYYY"
                  type="number"
                  min="1800"
                  max="2025"
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0V6a2 2 0 012-2h4a2 2 0 012 2v1m-6 0h6m0 0v14a2 2 0 01-2 2H8a2 2 0 01-2-2V7a2 2 0 012-2z"
                      />
                    </svg>
                  }
                />

                <Input
                  label="Federal Tax ID No."
                  name="fedral_tax_number"
                  value={formData.fedral_tax_number}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={validationErrors.fedral_tax_number}
                  placeholder="12-3456789 (XX-XXXXXXX format) - Optional"
                  pattern="^\d{2}-\d{7}$"
                  title="Must be in format XX-XXXXXXX (e.g., 12-3456789)"
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <TextArea
                  label="Physical Headquarters Address*"
                  name="physical_address"
                  value={formData.physical_address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={validationErrors.physical_address}
                  placeholder="Enter complete physical address"
                  minLength={10}
                  maxLength={500}
                  rows={3}
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  }
                />

                <TextArea
                  label="Billing Address*"
                  name="Billing_address"
                  value={formData.Billing_address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={validationErrors.Billing_address}
                  placeholder="Enter billing address"
                  minLength={10}
                  maxLength={500}
                  rows={3}
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  }
                />
              </div>

              <TextArea
                label="Parent Company Address*"
                name="intity_company_address"
                value={formData.intity_company_address}
                onChange={handleChange}
                onBlur={handleBlur}
                error={validationErrors.intity_company_address}
                placeholder="Enter parent company address"
                minLength={10}
                maxLength={500}
                rows={3}
                required
                icon={
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                }
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Website"
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={validationErrors.website}
                  placeholder="https://example.com"
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9"
                      />
                    </svg>
                  }
                />

                <Input
                  label="Social Media"
                  name="social_media"
                  value={formData.social_media}
                  onChange={handleChange}
                  placeholder="@company or social links"
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 4V2a1 1 0 011-1h3a1 1 0 011 1v2h4a1 1 0 011 1v3a1 1 0 01-1 1h-2v9a2 2 0 01-2 2H8a2 2 0 01-2-2V9H4a1 1 0 01-1-1V5a1 1 0 011-1h3z"
                      />
                    </svg>
                  }
                />
              </div>

              <TextArea
                label="Owners with 20%+ Stake*"
                name="name_of_all"
                value={formData.name_of_all}
                onChange={handleChange}
                onBlur={handleBlur}
                error={validationErrors.name_of_all || validationErrors.owners_info}
                placeholder="List all owners with 10% or more ownership stake (e.g., John Smith - 60%, Jane Doe - 40%)"
                minLength={10}
                maxLength={1000}
                rows={3}
                required
                icon={
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                    />
                  </svg>
                }
              />
            </section>

            {/* Contact Information */}
            <section className="space-y-4">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg
                    className="h-4 w-4 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-800">
                  Contact Information
                </h2>
              </div>

              {/* Compliance Contact */}
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-sm font-medium text-gray-700 mb-4 flex items-center">
                  <svg
                    className="h-4 w-4 mr-2 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  Compliance Contact
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Name*"
                    name="complance_name"
                    value={formData.complance_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={validationErrors.complance_name || validationErrors.compliance_contact_name}
                    placeholder="Full name"
                    required
                    icon={
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    }
                  />
                  <Input
                    label="Email*"
                    type="email"
                    name="complance_email"
                    value={formData.complance_email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={validationErrors.complance_email || validationErrors.compliance_contact_email}
                    placeholder="email@company.com"
                    required
                    icon={
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    }
                  />
                  <Input
                    label="Phone*"
                    type="tel"
                    name="complance_mobile"
                    value={formData.complance_mobile}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={validationErrors.complance_mobile || validationErrors.compliance_contact_phone}
                    placeholder="+1 (555) 000-0000"
                    required
                    icon={
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    }
                  />
                </div>
              </div>

              {/* Operations Contact */}
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="text-sm font-medium text-gray-700 mb-4 flex items-center">
                  <svg
                    className="h-4 w-4 mr-2 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Operations Contact
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="Name*"
                    name="opration_name"
                    value={formData.opration_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={validationErrors.opration_name || validationErrors.operations_contact_name}
                    placeholder="Full name"
                    required
                    icon={
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                    }
                  />
                  <Input
                    label="Email*"
                    type="email"
                    name="opration_email"
                    value={formData.opration_email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={validationErrors.opration_email || validationErrors.operations_contact_email}
                    placeholder="ops@company.com"
                    required
                    icon={
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    }
                  />
                  <Input
                    label="Phone*"
                    type="tel"
                    name="opration_mobile"
                    value={formData.opration_mobile}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={validationErrors.opration_mobile || validationErrors.operations_contact_phone}
                    placeholder="+1 (555) 000-0000"
                    required
                    icon={
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    }
                  />
                </div>
              </div>
            </section>

            {/* Service Details */}
            <section className="space-y-4">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg
                    className="h-4 w-4 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-800">
                  Service Details
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Voice Services Provided*"
                  name="services_provided"
                  value={formData.services_provided}
                  onChange={handleChange}
                  error={validationErrors.services_provided}
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                  }
                >
                  <option value="">Select service</option>
                  <option value="Local Inbound">Local Inbound</option>
                  <option value="Toll Free Inbound">Toll Free Inbound</option>
                  <option value="Long Distance">Long Distance</option>
                </Select>

                <Select
                  label="Type of Business Served*"
                  name="business_served"
                  value={formData.business_served}
                  onChange={handleChange}
                  error={validationErrors.business_served}
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6"
                      />
                    </svg>
                  }
                >
                  <option value="">Select business type</option>
                  <option value="Conference Calling">Conference Calling</option>
                  <option value="Call Centres">Call Centres</option>
                  <option value="International">International</option>
                  <option value="Enterprise">Enterprise</option>
                  <option value="Small And Medium Enterprise">
                    Small And Medium Enterprise
                  </option>
                  <option value="Wireless Carriers">Wireless Carriers</option>
                  <option value="Hosted PBX">Hosted PBX</option>
                  <option value="Other">Other</option>
                </Select>

                <Select
                  label="Engage in Telemarketing?*"
                  name="telemarketing"
                  value={formData.telemarketing}
                  onChange={handleChange}
                  error={validationErrors.telemarketing}
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  }
                >
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </Select>

                <Select
                  label="Generate Auto-dialed Traffic?*"
                  name="auto_dialed"
                  value={formData.auto_dialed}
                  onChange={handleChange}
                  error={validationErrors.auto_dialed}
                  required
                  icon={
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  }
                >
                  <option value="">Select</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </Select>
              </div>

              {/* Additional Details */}
              <div className="mt-6">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-gray-700">
                    Additional Details & Comments
                    <span className="text-xs text-gray-500 ml-2">(max 2000 characters)</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-gray-400">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                      </svg>
                    </div>
                    <textarea
                      name="additional_details"
                      value={additionalDetails}
                      onChange={(e) => setAdditionalDetails(e.target.value)}
                      placeholder="Please provide any additional information, special requirements, or comments that may be relevant to your KYC application..."
                      rows={4}
                      maxLength={2000}
                      className={`w-full pl-9 pr-3 py-2.5 bg-gray-50 border ${
                        validationErrors.additional_details ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
                      } rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 transition-colors`}
                    />
                  </div>
                  {additionalDetails && (
                    <div className="text-xs text-gray-500">
                      {additionalDetails.length} / 2000 characters
                    </div>
                  )}
                  {validationErrors.additional_details && (
                    <p className="text-xs text-red-600 mt-1 flex items-center">
                      <svg className="h-3 w-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {validationErrors.additional_details}
                    </p>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Optional: Include any additional information that might help us process your application faster or address specific requirements.
                </p>
              </div>
            </section>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-center pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-12 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-200 flex items-center justify-center font-medium text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>
                    <svg
                      className="h-5 w-5 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Submit KYC Form
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 text-xs text-gray-500 text-center max-w-md">
              By submitting this form, you agree to our Terms of Service and
              Privacy Policy. All information will be encrypted and stored
              securely.
            </p>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center space-y-4 md:space-y-0">
                <div className="flex items-center text-sm text-gray-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-2 text-green-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  SSL Secured & SOC 2 Compliant
                </div>

                <div className="text-sm text-gray-500">
                  Need help?{" "}
                  <button className="text-blue-600 hover:text-blue-800 underline font-medium">
                    Contact Support
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default KYCPage;