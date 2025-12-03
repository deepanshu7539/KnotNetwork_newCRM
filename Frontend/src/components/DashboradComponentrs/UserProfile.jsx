import React, { useState } from "react";
import { getCurrentUser, getAccessToken } from "../../utils/auth";

const UserProfile = ({ onClose }) => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    role: "",
  });

  React.useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        setLoading(true);

        // First get the current user from auth
        const currentUser = await getCurrentUser();

        // Get the access token
        const accessToken = getAccessToken();

        if (!accessToken) {
          // Fallback to auth data only
          setUser(currentUser);
          setFormData({
            firstName: currentUser?.firstName || "",
            lastName: currentUser?.lastName || "",
            email: currentUser?.email || "",
            phone: currentUser?.phone || "",
            address: currentUser?.address || "",
            role: currentUser?.role || "",
          });
          setLoading(false);
          return;
        }

        // Then fetch complete profile data from API
        const response = await fetch(`/api/auth/profile/${currentUser.id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (response.ok) {
          const profileData = await response.json();

          // Merge auth data with profile data
          const completeUserData = {
            ...currentUser,
            ...profileData.data, // Note: API returns { success: true, data: {...} }
            phone: profileData.data.phone || currentUser.phone || "",
            address: profileData.data.address || currentUser.address || "",
          };

          setUser(completeUserData);

          // Initialize formData with complete user data
          const initialFormData = {
            firstName:
              completeUserData.firstName || completeUserData.first_name || "",
            lastName:
              completeUserData.lastName || completeUserData.last_name || "",
            email: completeUserData.email || "",
            phone: completeUserData.phone || "",
            address: completeUserData.address || "",
            role: completeUserData.role || "",
          };

          setFormData(initialFormData);
        } else {
          // Fallback to auth data only
          setUser(currentUser);
          setFormData({
            firstName: currentUser?.firstName || "",
            lastName: currentUser?.lastName || "",
            email: currentUser?.email || "",
            phone: currentUser?.phone || "",
            address: currentUser?.address || "",
            role: currentUser?.role || "",
          });
        }
      } catch (error) {
        // Fallback to auth data only
        const currentUser = await getCurrentUser();
        setUser(currentUser);
        setFormData({
          firstName: currentUser?.firstName || "",
          lastName: currentUser?.lastName || "",
          email: currentUser?.email || "",
          phone: currentUser?.phone || "",
          address: currentUser?.address || "",
          role: currentUser?.role || "",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      // Get the access token
      const accessToken = getAccessToken();
      if (!accessToken) {
        alert("No access token found. Please login again.");
        return;
      }

      // Prepare data for API (convert frontend field names to backend field names)
      const apiData = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
        address: formData.address,
        role: formData.role,
        // Note: email is typically not updated via profile update
      };

      // Make API call to update profile
      const response = await fetch(`/api/auth/profile/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(apiData),
      });

      if (response.ok) {
        const updatedProfile = await response.json();

        // Update local state with new data
        const updatedUserData = {
          ...user,
          ...updatedProfile.data,
          firstName: updatedProfile.data.first_name || formData.firstName,
          lastName: updatedProfile.data.last_name || formData.lastName,
          phone: updatedProfile.data.phone || formData.phone,
          address: updatedProfile.data.address || formData.address,
          role: updatedProfile.data.role || formData.role,
        };

        setUser(updatedUserData);
        setFormData({
          firstName: updatedUserData.firstName,
          lastName: updatedUserData.lastName,
          email: updatedUserData.email,
          phone: updatedUserData.phone,
          address: updatedUserData.address,
          role: updatedUserData.role,
        });

        setIsEditing(false);

        // Show success message
        alert("Profile updated successfully!");
      } else {
        const errorData = await response.text();
        alert(`Failed to update profile: ${response.status} - ${errorData}`);
      }
    } catch (error) {
      alert("Failed to update profile. Please try again.");
    }
  };

  const handleCancel = () => {
    const restoredFormData = {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      phone: user?.phone || "",
      address: user?.address || "",
      role: user?.role || "",
    };
    setFormData(restoredFormData);
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <span className="text-slate-500">Loading user profile...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-48">
        <span className="text-slate-500">Failed to load user profile</span>
      </div>
    );
  }

  // Get full name from firstName and lastName
  const getFullName = () => {
    if (user.firstName && user.lastName) {
      return `${user.firstName} ${user.lastName}`;
    } else if (user.first_name && user.last_name) {
      return `${user.first_name} ${user.last_name}`;
    } else if (user.firstName) {
      return user.firstName;
    } else if (user.first_name) {
      return user.first_name;
    } else if (user.lastName) {
      return user.lastName;
    } else if (user.last_name) {
      return user.last_name;
    }
    return "Admin User";
  };

  // Get initials for avatar
  const getInitials = () => {
    const firstName = user.firstName || user.first_name || "";
    const lastName = user.lastName || user.last_name || "";

    if (firstName && lastName) {
      return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    } else if (firstName) {
      return firstName.charAt(0).toUpperCase();
    } else if (lastName) {
      return lastName.charAt(0).toUpperCase();
    }
    return "A";
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
      <div className="p-6 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">Profile</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your account settings
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md"
            >
              Edit
            </button>
          ) : (
            <>
              <button
                onClick={handleSave}
                className="px-3 py-1.5 text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 rounded-md"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="px-3 py-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md"
              >
                Cancel
              </button>
            </>
          )}
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-md"
          >
            Back
          </button>
        </div>
      </div>

      <div className="border-t border-slate-100 p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <div className="lg:col-span-1">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full ring-2 ring-sky-100 flex items-center justify-center mx-auto mb-3">
                <span className="text-lg font-medium text-slate-700">
                  {getInitials()}
                </span>
              </div>
              <h2 className="text-base font-medium text-slate-900">
                {getFullName()}
              </h2>
              <span className="inline-flex items-center mt-1 px-2 py-0.5 rounded-full text-xs font-medium bg-sky-50 text-sky-700 border border-sky-100 capitalize">
                {user.role || "User"}
              </span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-slate-600 mb-1">
                  First Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 bg-white"
                    placeholder="Enter first name"
                  />
                ) : (
                  <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-slate-900">
                    {formData.firstName || "Not specified"}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm text-slate-600 mb-1">
                  Last Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 bg-white"
                    placeholder="Enter last name"
                  />
                ) : (
                  <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-slate-900">
                    {formData.lastName || "Not specified"}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm text-slate-600 mb-1">
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md bg-slate-50 text-slate-500 cursor-not-allowed"
                    placeholder="Enter email address"
                    disabled
                  />
                ) : (
                  <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-slate-900">
                    {formData.email || "Not specified"}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm text-slate-600 mb-1">
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 bg-white"
                    placeholder="Enter phone number"
                  />
                ) : (
                  <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-slate-900">
                    {formData.phone || "Not specified"}
                  </div>
                )}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-slate-600 mb-1">
                  Address
                </label>
                {isEditing ? (
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 bg-white"
                    placeholder="Enter address"
                  />
                ) : (
                  <div className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-md text-slate-900">
                    {formData.address || "Not specified"}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-3 border-t border-slate-100">
          <h3 className="text-sm font-medium text-slate-800 mb-4 pl-2 border-l-2 border-sky-200">
            Account Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                Status
              </p>
              <p className="text-sm font-medium text-emerald-700">Active</p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                Last Login
              </p>
              <p className="text-sm font-medium text-slate-800">
                {new Date().toLocaleDateString()}
              </p>
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                Member Since
              </p>
              <p className="text-sm font-medium text-slate-800">
                {new Date().toLocaleDateString()}
              </p>
            </div>
            {/* <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
              <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                User ID
              </p>
              <p className="text-sm text-slate-900 font-mono text-xs">
                {user.id ? user.id.slice(0, 8) + "..." : "N/A"}
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
