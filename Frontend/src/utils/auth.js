// Authentication utility functions

export const logout = async () => {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    
    if (refreshToken) {
      // Call logout API to revoke the refresh token
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refreshToken }),
      });

      const data = await response.json();
      console.log('Logout API Response:', { status: response.status, data });
    }

    // Clear all authentication data from localStorage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');

    return { success: true, message: 'Logged out successfully' };
  } catch (error) {
    console.error('Logout error:', error);
    
    // Even if API call fails, clear local storage
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    
    return { success: false, message: 'Logout failed but local data cleared' };
  }
};

export const isAuthenticated = () => {
  const accessToken = localStorage.getItem('accessToken');
  const user = localStorage.getItem('user');
  return !!(accessToken && user);
};

export const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const getAccessToken = () => {
  return localStorage.getItem('accessToken');
};

export const getRefreshToken = () => {
  return localStorage.getItem('refreshToken');
};

// Check if token is expired
export const isTokenExpired = (token) => {
  if (!token) return true;
  
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const currentTime = Date.now() / 1000;
    return payload.exp < currentTime;
  } catch (error) {
    return true;
  }
};

// Check session validity
export const isSessionValid = () => {
  const accessToken = getAccessToken();
  const user = getCurrentUser();
  
  if (!accessToken || !user) {
    return false;
  }
  
  return !isTokenExpired(accessToken);
};

// Clear session and redirect to login
export const clearSessionAndRedirect = (navigate, loginPath = '/login') => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
  navigate(loginPath);
};

// Super admin session functions
export const isSuperAdminSessionValid = () => {
  const accessToken = localStorage.getItem('superAdminAccessToken');
  const user = localStorage.getItem('superAdminUser');
  
  if (!accessToken || !user) {
    return false;
  }
  
  return !isTokenExpired(accessToken);
};

export const clearSuperAdminSessionAndRedirect = (navigate) => {
  localStorage.removeItem('superAdminAccessToken');
  localStorage.removeItem('superAdminRefreshToken');
  localStorage.removeItem('superAdminUser');
  navigate('/super-admin-login');
};
