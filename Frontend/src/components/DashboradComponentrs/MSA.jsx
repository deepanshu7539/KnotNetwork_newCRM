import React, { useState, useRef, useEffect, useCallback } from "react";
import MSATermsAndConditions from "./MSA_TERM_&_Conditions";
import { getAccessToken } from "../../utils/auth";

// Reusable form components (same as KYC)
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

// Improved E-Signature Pad Component
const SignaturePad = ({ onSignatureChange, error, clearTrigger }) => {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);
  const [lastPoint, setLastPoint] = useState({ x: 0, y: 0 });
  const [signatureMethod, setSignatureMethod] = useState('draw'); // 'draw' or 'upload'
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedImageDataUrl, setUploadedImageDataUrl] = useState(null);
  const [drawnSignature, setDrawnSignature] = useState(null); // Store drawn signature separately

  // Add this useEffect to monitor signature changes
  useEffect(() => {
  }, [clearTrigger, signatureMethod]);

  // Add useEffect to clear when trigger changes
  useEffect(() => {
    if (clearTrigger > 0) {
      setHasSignature(false);
      setUploadedImage(null);
      setUploadedImageDataUrl(null);
      setDrawnSignature(null);
      
      // Clear canvas if in draw mode
      if (signatureMethod === 'draw' && canvasRef.current) {
        const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      
      // Notify parent component
      onSignatureChange('', 'drawn');
      onSignatureChange('', 'uploaded');
    }
  }, [clearTrigger, onSignatureChange, signatureMethod]);

  const getPointFromEvent = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return { x: 0, y: 0 };
    }
    
    const rect = canvas.getBoundingClientRect();
    
    if (e.touches && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
  };

  const startDrawing = (e) => {
    
    if (signatureMethod !== 'draw') {
      return;
    }
    
    setIsDrawing(true);
    const point = getPointFromEvent(e);
    setLastPoint(point);
    
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }
    
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
  };

  const draw = (e) => {
    if (!isDrawing || signatureMethod !== 'draw') {
      return;
    }
    
    const point = getPointFromEvent(e);
    
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }
    
    ctx.beginPath();
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    
    setLastPoint(point);
  };

  const stopDrawing = (e) => {
    
    if (isDrawing && signatureMethod === 'draw') {
      setIsDrawing(false);
      setHasSignature(true);
      const canvas = canvasRef.current;
      if (canvas) {
      const signatureData = canvas.toDataURL('image/png');
        setDrawnSignature(signatureData); // Store drawn signature
        onSignatureChange(signatureData, 'drawn'); // Pass signature type
      } else {
        return;
      }
    }
  };

  // Handle file upload
  const handleFileUpload = (event) => {
    
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Create a temporary canvas for image processing
        const tempCanvas = document.createElement('canvas');
        const tempCtx = tempCanvas.getContext('2d');
        
        if (!tempCtx) {
          return;
        }

        // Set canvas size to match image
        tempCanvas.width = img.width;
        tempCanvas.height = img.height;
        
        // Draw image on canvas
        tempCtx.drawImage(img, 0, 0);
        
        // Get the image data URL
        const dataUrl = tempCanvas.toDataURL('image/png');
        
        // Preserve both the file and data URL
        setUploadedImage(file);
        setUploadedImageDataUrl(dataUrl);
        setHasSignature(true);
        
        onSignatureChange(dataUrl, 'uploaded'); // Pass signature type
      };
      img.onerror = () => {
        alert('Failed to load image');
      };
      img.src = e.target.result;
    };
    reader.onerror = () => {
      alert('Failed to read file');
    };
    reader.readAsDataURL(file);
  };

  // Handle method switch
  const handleMethodSwitch = (method) => {
    
    setSignatureMethod(method);
    
    // If switching to upload mode and we have an uploaded image, ensure it's displayed
    if (method === 'upload' && uploadedImageDataUrl) {
      setHasSignature(true);
      onSignatureChange(uploadedImageDataUrl, 'uploaded');
    }
    
    // If switching to draw mode and we have a drawn signature, ensure it's displayed
    if (method === 'draw' && drawnSignature) {
      setHasSignature(true);
      onSignatureChange(drawnSignature, 'drawn');
      
      // Restore the drawn signature to canvas
      if (canvasRef.current) {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
        if (ctx) {
          const img = new Image();
          img.onload = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
          };
          img.src = drawnSignature;
        }
      }
    }
  };

  // Clear signature
  const clearSignature = () => {
    setHasSignature(false);
    setUploadedImage(null);
    setUploadedImageDataUrl(null);
    setDrawnSignature(null);
    
    // Clear canvas if in draw mode
    if (signatureMethod === 'draw' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    
    onSignatureChange('', 'clear');
  };

  useEffect(() => {
    
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }
    
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    
    // Set canvas display size
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';

    // Add event listeners with passive: false to allow preventDefault
    const handleTouchStart = (e) => {
      e.preventDefault();
      startDrawing(e);
    };

    const handleTouchMove = (e) => {
      e.preventDefault();
      draw(e);
    };

    const handleTouchEnd = (e) => {
      e.preventDefault();
      stopDrawing(e);
    };

    const handleMouseDown = (e) => {
      e.preventDefault();
      startDrawing(e);
    };

    const handleMouseMove = (e) => {
      draw(e);
    };

    const handleMouseUp = (e) => {
      e.preventDefault();
      stopDrawing(e);
    };

    const handleMouseLeave = (e) => {
      e.preventDefault();
      stopDrawing(e);
    };

    // Add event listeners
    canvas.addEventListener('touchstart', handleTouchStart, { passive: false });
    canvas.addEventListener('touchmove', handleTouchMove, { passive: false });
    canvas.addEventListener('touchend', handleTouchEnd, { passive: false });
    canvas.addEventListener('mousedown', handleMouseDown, { passive: false });
    canvas.addEventListener('mousemove', handleMouseMove, { passive: false });
    canvas.addEventListener('mouseup', handleMouseUp, { passive: false });
    canvas.addEventListener('mouseleave', handleMouseLeave, { passive: false });

    // Cleanup function
    return () => {
      canvas.removeEventListener('touchstart', handleTouchStart);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="space-y-4">
      {/* Method Selection */}
      <div className="flex space-x-4">
        <button
          type="button"
          onClick={() => handleMethodSwitch('draw')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            signatureMethod === 'draw'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Draw Signature
        </button>
        <button
          type="button"
          onClick={() => handleMethodSwitch('upload')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            signatureMethod === 'upload'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Upload Image
        </button>
      </div>
      
      {/* Signature Status */}
      {(drawnSignature || uploadedImageDataUrl) && (
        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {drawnSignature && (
                <div className="flex items-center text-sm text-blue-700">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Drawn Signature
                </div>
              )}
              {uploadedImageDataUrl && (
                <div className="flex items-center text-sm text-blue-700">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Uploaded Image
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={clearSignature}
              className="text-red-600 hover:text-red-800 text-xs font-medium"
            >
              Clear All
            </button>
          </div>
        </div>
      )}

      {/* Signature Area */}
        {signatureMethod === 'draw' ? (
        <div className="space-y-3">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-white">
          <canvas
            ref={canvasRef}
              width={400}
              height={200}
              className="w-full h-48 border border-gray-200 rounded cursor-crosshair"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
          />
            <p className="text-xs text-gray-500 mt-2 text-center">
              Draw your signature above
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-white">
            {uploadedImageDataUrl ? (
              <div className="space-y-3">
                <img
                  src={uploadedImageDataUrl}
                  alt="Uploaded signature"
                  className="w-full h-48 object-contain border border-gray-200 rounded"
                />
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-500">
                    Uploaded: {uploadedImage?.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setUploadedImage(null);
                      setUploadedImageDataUrl(null);
                      if (!drawnSignature) {
                        setHasSignature(false);
                        onSignatureChange('', 'uploaded');
                      } else {
                        onSignatureChange(drawnSignature, 'uploaded');
                      }
                    }}
                    className="text-red-600 hover:text-red-800 text-xs font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
                />
          <button
            type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
                  Choose Image File
          </button>
                <p className="text-xs text-gray-500 mt-2">
                  PNG, JPG, GIF up to 5MB
                </p>
        </div>
            )}
      </div>
        </div>
      )}
      
      {/* Error Message */}
      {error && (
        <p className="text-red-600 text-xs mt-1">{error}</p>
      )}
    </div>
  );
};

function MSA() {
  

  const [formData, setFormData] = useState({
    customer_name: "",
    registered_at: "",
    company_type: "",
    address_1: "",
    address_2: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone_number: "",
    email: "",
    witness_customer_name: "",
    witness_signed: "",
    witness_by: "",
    witness_title: "",
    witness_date: "",
    signature: "",
    agreeToTerms: false,
    // Add separate fields for both signatures
    drawnSignature: "",
    uploadedSignature: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({
    success: false,
    message: "",
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [clearSignatureTrigger, setClearSignatureTrigger] = useState(0);
  const [existingMSA, setExistingMSA] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(true);

  // Load existing MSA data when component mounts
  useEffect(() => {
    const loadExistingMSA = async () => {
      try {
        const token = getAccessToken();
        if (!token) {
          setLoading(false);
          return;
        }

        const response = await fetch('http://localhost:5000/api/msa/my-submissions', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          if (data.success && data.data.length > 0) {
            // Get the most recent submission
            const latestMSA = data.data[0];
            setExistingMSA(latestMSA);
            
            // Only auto-hide form if MSA is approved
            if (latestMSA.status === 'approved') {
              setShowForm(false);
            } else {
              // For pending/rejected, show form but pre-fill data
              setShowForm(true);
              if (latestMSA.status === 'pending' || latestMSA.status === 'rejected') {
                setFormData({
                  customer_name: latestMSA.customer_name || "",
                  registered_at: latestMSA.registered_at || "",
                  company_type: latestMSA.company_type || "",
                  address_1: latestMSA.address_1 || "",
                  address_2: latestMSA.address_2 || "",
                  city: latestMSA.city || "",
                  state: latestMSA.state || "",
                  zip: latestMSA.zip || "",
                  country: latestMSA.country || "",
                  phone_number: latestMSA.phone_number || "",
                  email: latestMSA.email || "",
                  witness_customer_name: latestMSA.witness_customer_name || "",
                  witness_signed: latestMSA.witness_signed || "",
                  witness_by: latestMSA.witness_by || "",
                  witness_title: latestMSA.witness_title || "",
                  witness_date: latestMSA.witness_date || "",
                  signature: latestMSA.signature || "",
                  agreeToTerms: true,
                  drawnSignature: "",
                  uploadedSignature: ""
                });
              }
            }
          }
        }
      } catch (error) {
        console.error('Error loading existing MSA:', error);
      } finally {
        setLoading(false);
      }
    };

    loadExistingMSA();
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

  const handleSignatureChange = useCallback((signatureData, signatureType) => {
    
    if (signatureType === 'drawn') {
    setFormData(prev => ({
      ...prev,
        drawnSignature: signatureData,
        signature: signatureData // Set as active signature
      }));
    } else if (signatureType === 'uploaded') {
      setFormData(prev => ({
        ...prev,
        uploadedSignature: signatureData,
        signature: signatureData // Set as active signature
      }));
    } else if (signatureType === 'clear') {
      setFormData(prev => ({
        ...prev,
        drawnSignature: "",
        uploadedSignature: "",
        signature: ""
      }));
    }
    
    // Clear signature validation error
    if (validationErrors.signature) {
      setValidationErrors(prev => ({
        ...prev,
        signature: ''
      }));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setIsSubmitting(true);
    setSubmitStatus({ success: false, message: "" });
    setValidationErrors({});

    // Basic validation
    const errors = {};
    if (!formData.customer_name) errors.customer_name = 'Customer name is required';
    if (!formData.registered_at) errors.registered_at = 'Registration location is required';
    if (!formData.company_type) errors.company_type = 'Company type is required';
    if (!formData.phone_number) errors.phone_number = 'Phone number is required';
    if (!formData.email) errors.email = 'Email is required';
    if (!formData.address_1) errors.address_1 = 'Address is required';
    if (!formData.city) errors.city = 'City is required';
    if (!formData.state) errors.state = 'State is required';
    if (!formData.zip) errors.zip = 'ZIP code is required';
    if (!formData.country) errors.country = 'Country is required';
    if (!formData.witness_customer_name) errors.witness_customer_name = 'Customer name is required';
    if (!formData.witness_by) errors.witness_by = 'Representative name is required';
    if (!formData.witness_title) errors.witness_title = 'Title is required';
    if (!formData.witness_date) errors.witness_date = 'Date is required';
    if (!formData.signature) errors.signature = 'E-signature is required';
    if (!formData.agreeToTerms) errors.agreeToTerms = 'You must agree to the terms and conditions';

    

    if (Object.keys(errors).length > 0) {
      
      setValidationErrors(errors);
      setIsSubmitting(false);
      return;
    }

    try {
      // Get authentication token
      const token = getAccessToken();
      
      if (!token) {
        
        setSubmitStatus({
          success: false,
          message: "❌ Authentication required. Please log in to submit the MSA form.",
        });
        setIsSubmitting(false);
        return;
      }

      // Prepare form data for API - include both signatures
      const submissionData = {
        customer_name: formData.customer_name,
        registered_at: formData.registered_at,
        company_type: formData.company_type,
        address_1: formData.address_1,
        address_2: formData.address_2 || null,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        country: formData.country,
        phone_number: formData.phone_number,
        email: formData.email,
        witness_customer_name: formData.witness_customer_name,
        witness_signed: formData.witness_signed || null,
        witness_by: formData.witness_by,
        witness_title: formData.witness_title,
        witness_date: formData.witness_date,
        signature: formData.signature, // Current active signature
        agreeToTerms: formData.agreeToTerms,
        // Add both signatures if available
        signatures: {
          drawn: formData.drawnSignature || null,
          uploaded: formData.uploadedSignature || null
        }
      };

      

      // Submit to API - Updated to use correct base URL
      const API_BASE_URL = 'http://localhost:5000/api';
      
      const response = await fetch(`${API_BASE_URL}/msa/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(submissionData),
      });

      

      const result = await response.json();
      

      if (response.ok && result.success) {
      
      setSubmitStatus({
        success: true,
          message: result.message || "✅ MSA form has been submitted successfully! We'll review and process your agreement.",
      });
      
      // Clear form
        
      setFormData({
        customer_name: "",
        registered_at: "",
        company_type: "",
        address_1: "",
        address_2: "",
        city: "",
        state: "",
        zip: "",
        country: "",
        phone_number: "",
        email: "",
        witness_customer_name: "",
        witness_signed: "",
        witness_by: "",
        witness_title: "",
        witness_date: "",
        signature: "",
          drawnSignature: "",
          uploadedSignature: "",
        agreeToTerms: false,
      });
        
        // Trigger signature clearing
        setClearSignatureTrigger(prev => prev + 1);
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        
        // Handle API validation errors
        if (result.errors && Array.isArray(result.errors)) {
          
          const apiErrors = {};
          result.errors.forEach(error => {
            apiErrors[error.field] = error.message;
          });
          setValidationErrors(apiErrors);
        }
        
        setSubmitStatus({
          success: false,
          message: result.message || "❌ Failed to submit MSA form. Please check your input and try again.",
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

  const openTermsModal = () => {
    
    setShowTermsModal(true);
  };

  const closeTermsModal = () => {
    
    setShowTermsModal(false);
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading MSA information...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show approved status (form is hidden)
  if (existingMSA && existingMSA.status === 'approved' && !showForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="text-green-600 mb-4">
              <svg className="h-16 w-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-green-800 mb-2">MSA Approved!</h2>
            <p className="text-green-700 mb-4">Your Master Services Agreement has been completed and approved.</p>
            <div className="bg-white rounded-lg p-4 text-left">
              <p className="text-sm text-green-600"><strong>Submission ID:</strong> {existingMSA.id}</p>
              <p className="text-sm text-green-600"><strong>Approved Date:</strong> {existingMSA.reviewed_at ? new Date(existingMSA.reviewed_at).toLocaleDateString() : 'N/A'}</p>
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
  if (existingMSA && existingMSA.status === 'pending' && !showForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
            <div className="text-yellow-600 mb-4">
              <svg className="h-16 w-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-yellow-800 mb-2">MSA Under Review</h2>
            <p className="text-yellow-700 mb-4">Your MSA submission is currently being reviewed. We'll contact you within 2-3 business days.</p>
            <div className="bg-white rounded-lg p-4 text-left">
              <p className="text-sm text-yellow-600"><strong>Submission ID:</strong> {existingMSA.id}</p>
              <p className="text-sm text-yellow-600"><strong>Submitted Date:</strong> {existingMSA.submitted_at ? new Date(existingMSA.submitted_at).toLocaleDateString() : 'N/A'}</p>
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

  // Show under review status
  if (existingMSA && existingMSA.status === 'under_review' && !showForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <div className="text-blue-600 mb-4">
              <svg className="h-16 w-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-blue-800 mb-2">MSA Under Review</h2>
            <p className="text-blue-700 mb-4">Your MSA submission is currently being reviewed by our team.</p>
            <div className="bg-white rounded-lg p-4 text-left">
              <p className="text-sm text-blue-600"><strong>Submission ID:</strong> {existingMSA.id}</p>
              <p className="text-sm text-blue-600"><strong>Submitted Date:</strong> {existingMSA.submitted_at ? new Date(existingMSA.submitted_at).toLocaleDateString() : 'N/A'}</p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              View Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show rejected status
  if (existingMSA && existingMSA.status === 'rejected' && !showForm) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div className="text-red-600 mb-4">
              <svg className="h-16 w-16 mx-auto" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-red-800 mb-2">MSA Rejected</h2>
            <p className="text-red-700 mb-4">Your MSA submission has been rejected. Please review and resubmit with corrections.</p>
            <div className="bg-white rounded-lg p-4 text-left">
              <p className="text-sm text-red-600"><strong>Submission ID:</strong> {existingMSA.id}</p>
              <p className="text-sm text-red-600"><strong>Submitted Date:</strong> {existingMSA.submitted_at ? new Date(existingMSA.submitted_at).toLocaleDateString() : 'N/A'}</p>
              {existingMSA.review_notes && (
                <p className="text-sm text-red-600"><strong>Review Notes:</strong> {existingMSA.review_notes}</p>
              )}
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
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
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <span className="px-2 py-1 bg-blue-900/80 rounded-full text-xs text-blue-200 mb-2 inline-block tracking-tight">
                  MASTER SERVICES AGREEMENT
                </span>

                <h1 className="text-3xl font-light text-white tracking-tighter mb-2">
                  Wholesale Master Services Agreement
                </h1>

                <p className="text-blue-200 text-sm font-light mb-4">
                  Complete your MSA to establish wholesale services agreement
                  with KnotNetworks.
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
            {/* Customer Information */}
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
                  Customer Information
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Customer Name*"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleChange}
                  error={validationErrors.customer_name}
                  placeholder="Enter customer/company name"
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

                <Input
                  label="Registered At*"
                  name="registered_at"
                  value={formData.registered_at}
                  onChange={handleChange}
                  error={validationErrors.registered_at}
                  placeholder="e.g., Delaware, USA"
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

                <Select
                  label="Company Type*"
                  name="company_type"
                  value={formData.company_type}
                  onChange={handleChange}
                  error={validationErrors.company_type}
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
                  <option value="">Select company type</option>
                  <option value="Corporation">Corporation</option>
                  <option value="LLC">Limited Liability Company (LLC)</option>
                  <option value="Partnership">Partnership</option>
                  <option value="Sole Proprietorship">
                    Sole Proprietorship
                  </option>
                  <option value="Other">Other</option>
                </Select>

                <Input
                  label="Phone Number*"
                  name="phone_number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  error={validationErrors.phone_number}
                  placeholder="+1 (555) 000-0000"
                  type="tel"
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

                <Input
                  label="Email Address*"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={validationErrors.email}
                  placeholder="contact@company.com"
                  type="email"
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
              </div>
            </section>

            {/* Address Information */}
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-800">
                  Address Information
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <Input
                  label="Address Line 1*"
                  name="address_1"
                  value={formData.address_1}
                  onChange={handleChange}
                  error={validationErrors.address_1}
                  placeholder="Street address, P.O. box, company name, c/o"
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

                <Input
                  label="Address Line 2"
                  name="address_2"
                  value={formData.address_2}
                  onChange={handleChange}
                  error={validationErrors.address_2}
                  placeholder="Apartment, suite, unit, building, floor, etc."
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

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    label="City*"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    error={validationErrors.city}
                    placeholder="City"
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

                  <Input
                    label="State/Province*"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    error={validationErrors.state}
                    placeholder="State or Province"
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
                      </svg>
                    }
                  />

                  <Input
                    label="ZIP/Postal Code*"
                    name="zip"
                    value={formData.zip}
                    onChange={handleChange}
                    error={validationErrors.zip}
                    placeholder="ZIP or Postal Code"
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
                          d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                        />
                      </svg>
                    }
                  />
                </div>

                <Input
                  label="Country*"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  error={validationErrors.country}
                  placeholder="Country"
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
                        d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  }
                />
              </div>
            </section>

            {/* Witness Information */}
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
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h2 className="text-lg font-medium text-gray-800">
                  In Witness To This Agreement, the Parties have signed it as of
                  the date written below. All attached Schedules and Rate Plans
                  are included as part of this Agreement.
                </h2>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Customer Name*"
                    name="witness_customer_name"
                    value={formData.witness_customer_name}
                    onChange={handleChange}
                    error={validationErrors.witness_customer_name}
                    placeholder="Full legal name"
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
                    label="By (Representative)*"
                    name="witness_by"
                    value={formData.witness_by}
                    onChange={handleChange}
                    error={validationErrors.witness_by}
                    placeholder="Authorized representative name"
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
                    label="Title*"
                    name="witness_title"
                    value={formData.witness_title}
                    onChange={handleChange}
                    error={validationErrors.witness_title}
                    placeholder="e.g., CEO, President, Manager"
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
                  />

                  <Input
                    label="Date Signed*"
                    name="witness_date"
                    value={formData.witness_date}
                    onChange={handleChange}
                    error={validationErrors.witness_date}
                    placeholder="Date of signature"
                    type="date"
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
                </div>

                {/* E-Signature Pad */}
                <div className="mt-6">
                  <SignaturePad
                    onSignatureChange={handleSignatureChange}
                    error={validationErrors.signature}
                    clearTrigger={clearSignatureTrigger}
                  />
                </div>

                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-start">
                    <svg
                      className="h-5 w-5 text-blue-600 mt-0.5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <div>
                      <p className="text-sm font-medium text-blue-900">
                        E-Signature Notice
                      </p>
                      <p className="text-xs text-blue-700 mt-1">
                        By drawing your signature above, you are providing an
                        electronic signature that is legally binding and
                        equivalent to a handwritten signature. The signature
                        will be stored securely and cannot be modified after
                        submission.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Terms and Conditions Agreement */}
            <section className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="agreeToTerms"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        agreeToTerms: e.target.checked,
                      }));
                    }}
                    className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded bg-white cursor-pointer"
                  />
                  <div className="flex-1">
                    <label
                      htmlFor="agreeToTerms"
                      className="text-sm text-gray-700 cursor-pointer"
                    >
                      I agree to the{" "}
                      <button
                        type="button"
                        onClick={openTermsModal}
                        className="text-blue-600 hover:text-blue-800 underline font-medium"
                      >
                        Terms and Conditions
                      </button>{" "}
                      and{" "}
                      <button
                        type="button"
                        onClick={openTermsModal}
                        className="text-blue-600 hover:text-blue-800 underline font-medium"
                      >
                        Privacy Policy
                      </button>{" "}
                      of KnotNetworks. This constitutes a legally binding
                      agreement.
                    </label>
                    {validationErrors.agreeToTerms && (
                      <p className="text-xs text-red-600 mt-1 flex items-center">
                        <svg
                          className="h-3 w-3 mr-1"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {validationErrors.agreeToTerms}
                      </p>
                    )}
                  </div>
                </div>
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
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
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
                    Submit MSA Agreement
                  </>
                )}
              </button>
            </div>

            <p className="mt-4 text-xs text-gray-500 text-center max-w-md">
              By submitting this form, you agree to the terms and conditions of
              the Master Services Agreement. This constitutes a legally binding
              agreement.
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
                  SSL Secured & Legally Binding
                </div>

                <div className="text-sm text-gray-500">
                  Need help?{" "}
                  <button 
                    className="text-blue-600 hover:text-blue-800 underline font-medium"
                  >
                    Contact Legal Team
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Terms Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white max-w-7xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-2 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800">
                WHOLESALE MASTER SERVICES AGREEMENT
              </h2>
              
              <button
                onClick={closeTermsModal}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
              <MSATermsAndConditions />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MSA;