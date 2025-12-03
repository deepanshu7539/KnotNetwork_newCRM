import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { logout, isSessionValid, clearSessionAndRedirect } from "../utils/auth";
import {
  Overview,
  PhoneNumbers,
  Users,
  Reports,
  Settings,
  UserProfile,
  KYC,
  MSA
} from "../components/DashboradComponentrs";
import Logo from "../assets/images/logo/logo-2.png";
import { getCurrentUser } from "../utils/auth";

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState(null);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);

  // Check session validity on component mount and periodically
  useEffect(() => {
    const checkSession = () => {
      if (!isSessionValid()) {
        clearSessionAndRedirect(navigate);
        return;
      }
    };

    // Check immediately
    checkSession();

    // Check every 5 minutes
    const interval = setInterval(checkSession, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [navigate]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Check session before fetching user
        if (!isSessionValid()) {
          clearSessionAndRedirect(navigate);
          return;
        }

        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        // If there's an error getting user, session might be invalid
        clearSessionAndRedirect(navigate);
      }
    };
    fetchUser();
  }, [navigate]);

  // Close dropdown when tab changes
  useEffect(() => {
    setShowUserDropdown(false);
  }, [activeTab]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserDropdown && !event.target.closest('.user-dropdown-container')) {
        setShowUserDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserDropdown]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      navigate("/login");
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Navigation items - Remove KYC from sidebar
  const navItems = [
    { id: "overview", name: "Overview", icon: "dashboard" },
    { id: "reports", name: "Reports", icon: "chart" },
    { id: "numbers", name: "Phone Numbers", icon: "phone" },
    { id: "users", name: "Users", icon: "users" },
    { id: "settings", name: "Settings", icon: "settings" },
  ];

  // Split settings to bottom
  const menuItems = navItems.filter((item) => item.id !== "settings");
  const settingsItem = navItems.find((item) => item.id === "settings");

  const renderIcon = (icon) => {
    switch (icon) {
      case "dashboard":
        return (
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
              d="M3 12l2-2m0 0l7-7 7 7M13 5v6h6"
            />
          </svg>
        );
      case "phone":
        return (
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
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.69l1.2 3.6a1 1 0 01-.5 1.2l-2 1a11.05 11.05 0 005.5 5.5l1-2a1 1 0 011.2-.5l3.6 1.2a1 1 0 01.69.95V19a2 2 0 01-2 2h-1C9.72 21 3 14.28 3 6V5z"
            />
          </svg>
        );
      case "users":
        return (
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
              d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m0 0a4 4 0 100-8 4 4 0 000 8m8 0a4 4 0 100-8 4 4 0 000 8"
            />
          </svg>
        );
      case "chart":
        return (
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
              d="M11 3v18M7 13v8M15 8v13M19 5v16"
            />
          </svg>
        );
      case "settings":
        return (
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
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.572c-1.756-.426-1.756-2.924 0-3.35.64-.155 1.166-.681 1.321-1.321.426-1.756 2.924-1.756 3.35 0 .155.64.681 1.166 1.321 1.321z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  // Component switcher
  const renderContent = () => {
    if (showUserProfile) {
      return <UserProfile onClose={() => setShowUserProfile(false)} />;
    }
    
    return renderTabContent();
  };

  // Separate function to render tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <Overview />;
      case "numbers":
        return <PhoneNumbers />;
      case "users":
        return <Users />;
      case "reports":
        return <Reports />;
      case "kyc":
        return <KYC />;
      case "msa":
        return <MSA />;
      case "settings":
        return <Settings />;
      default:
        return <Overview />;
    }
  };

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
              onClick={() => setIsSidebarOpen((prev) => !prev)}
              className="p-2 rounded hover:bg-gray-100 focus:outline-none"
              aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
              title={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
            >
              {isSidebarOpen ? (
                <svg
                  className="h-4 w-4 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              )}
            </button>
          </div>
          <div className="flex items-center space-x-3 relative user-dropdown-container">
            <button
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors focus:outline-none"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                {user?.name
                  ? user.name.charAt(0).toUpperCase()
                  : user?.firstName
                  ? user.firstName.charAt(0).toUpperCase()
                  : user?.username
                  ? user.username.charAt(0).toUpperCase()
                  : "A"}
              </div>
              <span className="text-sm text-gray-700">Profile</span>
              <svg
                className={`w-4 h-4 transition-transform ${
                  showUserDropdown ? "rotate-180" : ""
                }`}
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
            </button>

            {/* User Dropdown */}
            {showUserDropdown && (
              <>
                {/* Backdrop */}
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowUserDropdown(false)}
                />

                {/* Dropdown */}
                <div className="absolute right-0 top-full mt-4 w-72 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white text-lg font-medium">
                        {user?.name
                          ? user.name.charAt(0).toUpperCase()
                          : user?.firstName
                          ? user.firstName.charAt(0).toUpperCase()
                          : user?.username
                          ? user.username.charAt(0).toUpperCase()
                          : "A"}
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">
                          {user?.firstName + " " + user?.lastName ||
                            "Admin User"}
                        </h3>
                        <p className="text-sm text-gray-500">
                          {user?.email || "admin@example.com"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-2">
                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        setShowUserProfile(true);
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors flex items-center space-x-2"
                    >
                      <svg
                        className="w-4 h-4"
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
                      <span>View Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        setShowUserProfile(false); // Close the profile
                        setActiveTab("kyc"); // Switch to KYC tab
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors flex items-center space-x-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>Go to KYC</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        setShowUserProfile(false);
                        setActiveTab("msa");
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors flex items-center space-x-2"
                    >
                      <svg
                        className="w-4 h-4"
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
                      <span>Go to MSA</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        // Add help logic here
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors flex items-center space-x-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>Help & Support</span>
                    </button>
                  </div>

                  <div className="p-2 border-t border-gray-100">
                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        handleLogout();
                      }}
                      className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors flex items-center space-x-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                        />
                      </svg>
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar (collapsible to icons-only) */}
      <aside
        id="dashboard-sidebar"
        className={`fixed left-0 top-12 bottom-0 ${
          isSidebarOpen ? "w-48" : "w-16"
        } bg-white border-r border-gray-200 z-40 transition-[width] duration-200`}
      >
        <div className="flex h-full flex-col">
          {/* Main nav */}
          <nav className="p-3 flex-1 overflow-y-auto pt-6">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setShowUserProfile(false); // Close profile when clicking any tab
                  }}
                  title={!isSidebarOpen ? item.name : undefined}
                  className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex items-center gap-2 ${
                    activeTab === item.id
                      ? "bg-blue-50 text-blue-700 border border-blue-200"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <span className="text-gray-600">{renderIcon(item.icon)}</span>
                  <span className={`${isSidebarOpen ? "block" : "hidden"}`}>
                    {item.name}
                  </span>
                </button>
              ))}
            </div>
          </nav>

          {/* Settings pinned bottom */}
          {settingsItem && (
            <div className="p-2 border-t border-gray-100">
              <button
                onClick={() => {
                  setActiveTab(settingsItem.id);
                  setShowUserProfile(false); // Close profile when clicking settings
                }}
                title={!isSidebarOpen ? settingsItem.name : undefined}
                className={`w-full text-left px-3 py-1 text-sm rounded-md transition-colors flex items-center gap-2 ${
                  activeTab === settingsItem.id
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="text-gray-600">
                  {renderIcon(settingsItem.icon)} {/* Use icon instead of name */}
                </span>
                <span className={`${isSidebarOpen ? "block" : "hidden"}`}>
                  {settingsItem.name}
                </span>
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main
        className={`${
          isSidebarOpen ? "ml-48" : "ml-16"
        } pt-14 transition-[margin] duration-200`}
      >
        <div className="max-w-6xl mx-auto px-4 py-4">{renderContent()}</div>
      </main>
    </div>
  );
};

export default Dashboard;
