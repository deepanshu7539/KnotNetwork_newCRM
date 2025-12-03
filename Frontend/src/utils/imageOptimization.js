// Image optimization utilities

/**
 * Preload critical images for better performance
 * @param {string[]} imageUrls - Array of image URLs to preload
 */
export const preloadImages = (imageUrls) => {
  imageUrls.forEach(url => {
    const img = new Image();
    img.src = url;
  });
};

/**
 * Get optimized image dimensions based on container size
 * @param {number} containerWidth - Container width in pixels
 * @param {number} containerHeight - Container height in pixels
 * @param {number} pixelRatio - Device pixel ratio (default: 1)
 * @returns {Object} Optimized width and height
 */
export const getOptimizedDimensions = (containerWidth, containerHeight, pixelRatio = 1) => {
  const optimizedWidth = Math.ceil(containerWidth * pixelRatio);
  const optimizedHeight = Math.ceil(containerHeight * pixelRatio);
  
  return {
    width: optimizedWidth,
    height: optimizedHeight
  };
};

/**
 * Check if image is cached in browser
 * @param {string} src - Image source URL
 * @returns {Promise<boolean>} True if image is cached
 */
export const isImageCached = (src) => {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
};

/**
 * Generate a low-quality image placeholder (LQIP) URL
 * This would typically be a very small, blurred version of the image
 * @param {string} originalSrc - Original image source
 * @returns {string} Placeholder image URL
 */
export const getImagePlaceholder = (originalSrc) => {
  // For now, return a simple gradient placeholder
  // In a real implementation, you might want to use a service like Cloudinary
  // or generate actual LQIP images
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' stop-color='%23f3f4f6'/%3E%3Cstop offset='100%25' stop-color='%23e5e7eb'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='300' fill='url(%23a)'/%3E%3C/svg%3E`;
};

/**
 * Debounce function to limit how often a function can be called
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function to limit how often a function can be called
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} Throttled function
 */
export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * Check if the user has a slow connection
 * @returns {boolean} True if connection is slow
 */
export const isSlowConnection = () => {
  if ('connection' in navigator) {
    const connection = navigator.connection;
    return connection.effectiveType === 'slow-2g' || 
           connection.effectiveType === '2g' || 
           connection.effectiveType === '3g';
  }
  return false;
};

/**
 * Get appropriate image quality based on connection speed
 * @returns {number} Image quality (0-1)
 */
export const getImageQuality = () => {
  if (isSlowConnection()) {
    return 0.6; // Lower quality for slow connections
  }
  return 1; // Full quality for fast connections
};
