import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [emailVerification, setEmailVerification] = useState({
    isVerified: false,
    otpSent: false,
    otp: "",
    isVerifying: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleOtpChange = (e) => {
    setEmailVerification((prev) => ({
      ...prev,
      otp: e.target.value,
    }));
  };

  const sendOtp = async () => {
    if (!formData.email) {
      setError("Please enter your email address first.");
      return;
    }

    setEmailVerification((prev) => ({ ...prev, isVerifying: true }));
    setError("");
    setSuccess("");

    try {
      const response = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: formData.email }),
      });

      const data = await response.json();
      // console.log('Send OTP API Response:', { status: response.status, data });

      if (data.success) {
        setSuccess("OTP sent to your email successfully! Please check your inbox and enter the 6-digit code.");
        setEmailVerification((prev) => ({
          ...prev,
          otpSent: true,
          isVerifying: false,
        }));
      } else {
        setError(data.message || "Failed to send OTP");
        setEmailVerification((prev) => ({ ...prev, isVerifying: false }));
      }
    } catch (error) {
      setError("Network error. Please try again.");
      setEmailVerification((prev) => ({ ...prev, isVerifying: false }));
    }
  };

  const verifyOtp = async () => {
    if (!emailVerification.otp) {
      setError("Please enter the OTP.");
      return;
    }

    setEmailVerification((prev) => ({ ...prev, isVerifying: true }));
    setError("");
    setSuccess("");

    try {
      const response = await fetch('/api/auth/verify-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          email: formData.email, 
          otp: emailVerification.otp 
        }),
      });

      const data = await response.json();
      // console.log('Verify OTP API Response:', { status: response.status, data });

      if (data.success) {
        setSuccess("Email verified successfully! You can now complete your registration.");
        setEmailVerification((prev) => ({
          ...prev,
          isVerified: true,
          isVerifying: false,
        }));
      } else {
        setError(data.message || "Invalid OTP");
        setEmailVerification((prev) => ({ ...prev, isVerifying: false }));
      }
    } catch (error) {
      setError("Network error. Please try again.");
      setEmailVerification((prev) => ({ ...prev, isVerifying: false }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!emailVerification.isVerified) {
      setError("Please verify your email first.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!formData.terms) {
      setError("Please accept the terms and conditions.");
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
          terms: formData.terms,
        }),
      });

      const data = await response.json();
      // console.log('Registration API Response:', { status: response.status, data });

      if (response.ok && data.success) {
        setSuccess(`Registration successful! Welcome to KnotNetworks. User ID: ${data.data?.userId}. Redirecting to login...`);
        
        // Clear form data and verification state
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          address: "",
          password: "",
          confirmPassword: "",
          terms: false,
        });
        setEmailVerification({
          isVerified: false,
          otpSent: false,
          otp: "",
          isVerifying: false,
        });
        
        // Redirect after 3 seconds
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      } else {
        // Handle validation errors
        if (data.errors && Array.isArray(data.errors)) {
          const errorMessages = data.errors.map(err => `${err.field}: ${err.message}`).join(', ');
          setError(`Validation errors: ${errorMessages}`);
        } else {
          setError(data.message || "Registration failed. Please try again.");
        }
      }
    } catch (error) {
      console.error('Registration error:', error);
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="bg-gray-100 min-h-screen flex items-center justify-center p-4 py-20"
      style={{
        fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace",
        letterSpacing: "-0.03em",
      }}
    >
      <div className="max-w-6xl w-full rounded-xl overflow-hidden shadow-xl flex flex-col md:flex-row">
        {/* Visualization Side - Dark */}
        <div className="md:w-2/5 h-64 md:h-auto relative bg-gray-900 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-green-500 rounded-full blur-3xl animate-pulse"></div>
              <div
                className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-green-400 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute top-1/2 right-1/3 w-24 h-24 bg-green-300 rounded-full blur-2xl animate-pulse"
                style={{ animationDelay: "2s" }}
              ></div>
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-900/90 md:via-transparent md:to-gray-900 z-10"></div>

          <div className="absolute top-8 left-8 z-20">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6z" />
                </svg>
              </div>
              <span className="ml-2 text-sm font-light tracking-tight text-green-200">
                KnotNetworks
              </span>
            </div>

            <span className="px-2 py-1 bg-green-900/80 rounded-full text-xs text-green-200 mb-2 inline-block tracking-tight">
              NEW ACCOUNT
            </span>

            <h2 className="text-3xl font-light text-white tracking-tighter">
              Join Our
              <br />
              Network
            </h2>

            <div className="h-0.5 w-16 bg-green-400 mt-3 rounded-full"></div>

            <div className="mt-8 grid grid-cols-2 gap-4 max-w-xs">
              <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">USERS</div>
                <div className="text-white text-lg font-light">50K+</div>
              </div>
              <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">SECURITY</div>
                <div className="text-white text-lg font-light">256-bit</div>
              </div>
            </div>
          </div>
        </div>

        {/* Registration Form Side - Light */}
        <div className="md:w-3/5 p-4 flex flex-col justify-center bg-white">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-xl font-light text-gray-800 tracking-tight">
                Create Account
              </h3>
              <div className="text-sm text-gray-500 font-light">Need help?</div>
            </div>

            <p className="text-gray-500 text-sm font-light mb-4">
              Join our secure network with enterprise-grade protection and
              advanced monitoring.
            </p>

            {/* Error and Success Messages */}
            {error && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <p className="text-red-600 text-sm font-medium">{error}</p>
                </div>
              </div>
            )}

            {success && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <p className="text-green-600 text-sm font-medium">{success}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* First Name Field */}
              <div className="space-y-1">
                <label
                  htmlFor="firstName"
                  className="block text-xs font-medium text-gray-700"
                >
                  First Name
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    autoComplete="given-name"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>
              </div>

              {/* Last Name Field */}
              <div className="space-y-1">
                <label
                  htmlFor="lastName"
                  className="block text-xs font-medium text-gray-700"
                >
                  Last Name
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    autoComplete="family-name"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>
              </div>

              {/* Email Field with Verification */}
              <div className="space-y-1 md:col-span-2">
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-gray-700"
                >
                  Email Address
                  {emailVerification.isVerified && (
                    <span className="ml-2 text-green-600 text-xs">
                      ✓ Verified
                    </span>
                  )}
                </label>
                <div className="flex gap-1">
                  <div className="flex-1 relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={emailVerification.isVerified}
                      required
                      autoComplete="email"
                      className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 disabled:bg-gray-100 disabled:text-gray-500 transition-colors"
                    />
                  </div>
                  {!emailVerification.isVerified && (
                    <button
                      type="button"
                      onClick={sendOtp}
                      disabled={
                        !formData.email || emailVerification.isVerifying
                      }
                      className="px-4 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors text-sm font-medium whitespace-nowrap"
                    >
                      {emailVerification.isVerifying ? "Sending..." : "Verify"}
                    </button>
                  )}
                </div>

                {/* OTP Input */}
                {emailVerification.otpSent && !emailVerification.isVerified && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-xs text-blue-700 mb-2">
                      Enter the 6-digit code sent to your email
                    </p>
                    <div className="flex gap-1">
                      <input
                        type="text"
                        placeholder="Enter OTP"
                        value={emailVerification.otp}
                        onChange={handleOtpChange}
                        maxLength={6}
                        className="flex-1 px-3 py-2 bg-white border border-blue-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                      <button
                        type="button"
                        onClick={verifyOtp}
                        disabled={
                          !emailVerification.otp ||
                          emailVerification.isVerifying
                        }
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors text-sm font-medium"
                      >
                        {emailVerification.isVerifying
                          ? "Checking..."
                          : "Confirm"}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Phone Field */}
              <div className="space-y-1">
                <label
                  htmlFor="phone"
                  className="block text-xs font-medium text-gray-700"
                >
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>
              </div>

              {/* Address Field */}
              <div className="space-y-1">
                <label
                  htmlFor="address"
                  className="block text-xs font-medium text-gray-700"
                >
                  Address
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-2.5 text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    placeholder="123 Main Street, City, State"
                    value={formData.address}
                    onChange={handleChange}
                    autoComplete="street-address"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-1">
                <label
                  htmlFor="password"
                  className="block text-xs font-medium text-gray-700"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    autoComplete="new-password"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>
              </div>

              {/* Confirm Password Field */}
              <div className="space-y-1">
                <label
                  htmlFor="confirmPassword"
                  className="block text-xs font-medium text-gray-700"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    autoComplete="new-password"
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="col-span-1 md:col-span-2 flex items-start mt-3">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  checked={formData.terms}
                  onChange={handleChange}
                  required
                  className="h-4 w-4 mt-0.5 bg-gray-50 border-gray-300 rounded text-green-600 focus:ring-green-500"
                />
                <label
                  htmlFor="terms"
                  className="ml-3 block text-sm text-gray-600 font-light"
                >
                  I agree to the{" "}
                  <button type="button" className="text-green-600 hover:text-green-800 underline">
                    Terms of Service
                  </button>{" "}
                  and{" "}
                  <button type="button" className="text-green-600 hover:text-green-800 underline">
                    Privacy Policy
                  </button>
                </label>
              </div>

              {/* Submit Button */}
              <div className="col-span-1 md:col-span-2">
                <button
                  type="submit"
                  disabled={!formData.terms || !emailVerification.isVerified || isLoading}
                  className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center justify-center font-medium text-sm"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating Account...
                    </>
                  ) : (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-2"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6z" />
                      </svg>
                      Create Account
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500 font-light">
                  Already have an account?{" "}
                  <button 
                    onClick={() => navigate("/login")}
                    className="text-green-600 hover:text-green-800 underline"
                  >
                    Sign in
                  </button>
                </p>
                <div className="flex items-center text-sm text-gray-500 font-light">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1 text-green-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  SSL Secured
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
