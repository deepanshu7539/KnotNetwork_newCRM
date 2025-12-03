import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Shield, CheckCircle, LogIn, ArrowLeft, Key, Crown } from "lucide-react";

export default function SuperAdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState("credentials"); // "credentials", "otp"
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [resendDisabled, setResendDisabled] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      // First, verify email and password for super admin
      const response = await fetch('/api/super-admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log('Super Admin Login API Response:', { status: response.status, data });

      if (response.ok && data.success) {
        // Store tokens from basic login
        localStorage.setItem('superAdminAccessToken', data.data.tokens.accessToken);
        localStorage.setItem('superAdminRefreshToken', data.data.tokens.refreshToken);
        localStorage.setItem('superAdminUser', JSON.stringify(data.data.user));
        
        // Send OTP for two-factor authentication
        const otpResponse = await fetch('/api/super-admin/send-login-otp', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email }),
        });

        const otpData = await otpResponse.json();
        console.log('Send Super Admin Login OTP API Response:', { status: otpResponse.status, otpData });

        if (otpData.success) {
          setSuccess("Password verified! Please enter the OTP sent to your email for additional security.");
          setStep("otp");
        } else {
          setError(otpData.message || "Failed to send OTP");
        }
      } else {
        setError(data.message || "Invalid email or password");
      }
    } catch (error) {
      console.error('Super Admin Login error:', error);
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch('/api/super-admin/verify-login-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();
      console.log('Verify Super Admin Login OTP API Response:', { status: response.status, data });

      if (response.ok && data.success) {
        // Update tokens with the new ones from 2FA verification
        localStorage.setItem('superAdminAccessToken', data.data.accessToken);
        localStorage.setItem('superAdminRefreshToken', data.data.refreshToken);
        localStorage.setItem('superAdminUser', JSON.stringify(data.data.user));
        
        setSuccess("Two-factor authentication successful! Redirecting to super admin dashboard...");
        setTimeout(() => {
          navigate("/super-admin-dashboard");
        }, 1500);
      } else {
        setError(data.message || "Invalid OTP");
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const goBack = () => {
    if (step === "otp") {
      setStep("credentials");
      setOtp("");
    }
    setError("");
    setSuccess("");
  };

  const handleResendOTP = async () => {
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch('/api/super-admin/send-login-otp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        setSuccess("New OTP sent to your email!");
        setResendDisabled(true);
        setResendCountdown(60);
        
        // Start countdown
        const interval = setInterval(() => {
          setResendCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(interval);
              setResendDisabled(false);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        setError(data.message || "Failed to resend OTP");
      }
    } catch (error) {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderCredentialsStep = () => (
    <form onSubmit={handleCredentialsSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="email" className="block text-sm font-light text-gray-700">
          Email Address
        </label>
        <div className="relative">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Mail className="h-5 w-5" />
          </div>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="admin@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
            className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <label htmlFor="password" className="block text-sm font-light text-gray-700">
            Password
          </label>
          <button type="button" className="text-xs text-purple-600 hover:text-purple-800">
            Forgot password?
          </button>
        </div>
        <div className="relative">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Lock className="h-5 w-5" />
          </div>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
            className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
          />
        </div>
      </div>

      <div className="flex items-center">
        <input
          id="remember"
          name="remember"
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
          className="h-4 w-4 bg-gray-50 border-gray-300 rounded text-purple-600 focus:ring-purple-500"
        />
        <label htmlFor="remember" className="ml-2 block text-sm text-gray-600 font-light">
          Remember this device
        </label>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-lg transition flex items-center justify-center font-light"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Verifying...
            </>
          ) : (
            <>
              <LogIn className="h-4 w-4 mr-2" />
              Continue
            </>
          )}
        </button>
      </div>
    </form>
  );

  const renderOTPStep = () => (
    <form onSubmit={handleOTPSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="otp" className="block text-sm font-light text-gray-700">
          Enter OTP
        </label>
        <div className="relative">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Key className="h-5 w-5" />
          </div>
          <input
            type="text"
            id="otp"
            name="otp"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            autoComplete="one-time-code"
            required
            className="w-full pl-10 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-center text-lg tracking-widest"
          />
        </div>
        <p className="text-xs text-gray-500">
          We've sent a 6-digit code to {email}
        </p>
        <div className="flex justify-center mt-2">
          <button
            type="button"
            onClick={handleResendOTP}
            disabled={resendDisabled || isLoading}
            className="text-xs text-purple-600 hover:text-purple-800 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            {resendDisabled 
              ? `Resend in ${resendCountdown}s` 
              : "Didn't receive code? Resend"
            }
          </button>
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-lg transition flex items-center justify-center font-light"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Completing Login...
            </>
          ) : (
            <>
              <CheckCircle className="h-4 w-4 mr-2" />
              Complete Login
            </>
          )}
        </button>
      </div>
    </form>
  );

  const getStepTitle = () => {
    switch (step) {
      case "credentials":
        return "Super Admin Login";
      case "otp":
        return "Two-Factor Authentication";
      default:
        return "Super Admin Login";
    }
  };

  const getStepDescription = () => {
    switch (step) {
      case "credentials":
        return "Enter your super admin credentials to access the admin panel";
      case "otp":
        return "Enter the 6-digit code sent to your email for additional security";
      default:
        return "Access your super admin dashboard and system controls";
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
      <div className="max-w-5xl w-full rounded-xl overflow-hidden shadow-xl flex flex-col md:flex-row">
        {/* Visualization Side - Dark */}
        <div className="md:w-1/2 h-64 md:h-auto relative bg-gray-900 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
              <div
                className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-400 rounded-full blur-3xl animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute top-1/2 right-1/3 w-24 h-24 bg-purple-300 rounded-full blur-2xl animate-pulse"
                style={{ animationDelay: "2s" }}
              ></div>
            </div>
          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-900/90 md:via-transparent md:to-gray-900 z-10"></div>

          <div className="absolute top-8 left-8 z-20">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                <Crown className="h-4 w-4 text-white" />
              </div>
              <span className="ml-2 text-sm font-light tracking-tight text-purple-200">
                KnotNetworks
              </span>
            </div>

            <span className="px-2 py-1 bg-purple-900/80 rounded-full text-xs text-purple-200 mb-2 inline-block tracking-tight">
              SUPER ADMIN
            </span>

            <h2 className="text-3xl font-light text-white tracking-tighter">
              Admin
              <br />
              Access
            </h2>

            <div className="h-0.5 w-16 bg-purple-400 mt-3 rounded-full"></div>

            <div className="mt-8 grid grid-cols-2 gap-4 max-w-xs">
              <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">USERS</div>
                <div className="text-white text-lg font-light">1,247</div>
              </div>
              <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3">
                <div className="text-xs text-gray-400 mb-1">SYSTEMS</div>
                <div className="text-white text-lg font-light">24</div>
              </div>
            </div>
          </div>
        </div>

        {/* Login Form Side - Light */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center bg-white">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-xl font-light text-gray-800 tracking-tight">
                {getStepTitle()}
              </h3>
              {step !== "credentials" && (
                <button
                  onClick={goBack}
                  className="flex items-center text-sm text-gray-500 font-light hover:text-gray-700"
                >
                  <ArrowLeft className="h-4 w-4 mr-1" />
                  Back
                </button>
              )}
            </div>

            <p className="text-gray-500 text-sm font-light mb-6">
              {getStepDescription()}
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

            {/* Render appropriate step */}
            {step === "credentials" && renderCredentialsStep()}
            {step === "otp" && renderOTPStep()}

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500 font-light">
                  Need help?{" "}
                  <a
                    href="/contact"
                    className="text-purple-600 hover:text-purple-800"
                  >
                    Contact support
                  </a>
                </p>
                <div className="flex items-center text-xs text-gray-500 font-light">
                  <CheckCircle className="h-4 w-4 mr-1 text-green-500" />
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