const axios = require('axios');

class IpLocationService {
  // Enhanced cache with better management
  static cache = new Map();
  static cacheTimeout = 24 * 60 * 60 * 1000; // 24 hours
  static requestCount = 0;
  static lastResetTime = Date.now();
  static maxRequestsPerDay = 1000; // ipapi.co free tier limit

  // Reset request count daily
  static resetRequestCount() {
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    if (now - this.lastResetTime > oneDay) {
      this.requestCount = 0;
      this.lastResetTime = now;
    }
  }

  // Check if we can make a request
  static canMakeRequest() {
    this.resetRequestCount();
    return this.requestCount < this.maxRequestsPerDay;
  }

  // Get location from IP address with multiple fallbacks
  static async getLocationFromIP(ipAddress) {
    try {
      // Skip local IPs
      if (ipAddress === '::1' || ipAddress === '127.0.0.1' || ipAddress.startsWith('192.168.') || ipAddress.startsWith('10.') || ipAddress.startsWith('172.')) {
        return {
          city: 'Local Network',
          region: 'Local',
          country: 'Local',
          ip: ipAddress,
          type: 'local'
        };
      }

      // Check cache first
      const cacheKey = ipAddress;
      const cached = this.cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp) < this.cacheTimeout) {
        return cached.data;
      }

      // Check if we can make a request
      if (!this.canMakeRequest()) {
        console.log('⚠️ Rate limit reached, using cached data or fallback');
        // Return cached data if available, otherwise return basic info
        if (cached) {
          return cached.data;
        }
        return {
          city: 'Unknown (Rate Limited)',
          region: 'Unknown',
          country: 'Unknown',
          ip: ipAddress,
          type: 'rate_limited'
        };
      }

      // Try primary service (ipapi.co)
      try {
        this.requestCount++;
        const response = await axios.get(`https://ipapi.co/${ipAddress}/json/`, {
          timeout: 3000,
          headers: {
            'User-Agent': 'KnotNetworks-CRM/1.0'
          }
        });

        if (response.data && response.data.city) {
          const locationData = {
            city: response.data.city || 'Unknown',
            region: response.data.region || 'Unknown',
            country: response.data.country_name || 'Unknown',
            ip: ipAddress,
            type: 'public',
            latitude: response.data.latitude,
            longitude: response.data.longitude,
            timezone: response.data.timezone,
            isp: response.data.org
          };

          // Cache the result
          this.cache.set(cacheKey, {
            data: locationData,
            timestamp: Date.now()
          });

          return locationData;
        }
      } catch (primaryError) {
        console.log('⚠️ Primary IP service failed, trying fallback');
        
        // Try fallback service (ip-api.com)
        try {
          const fallbackResponse = await axios.get(`http://ip-api.com/json/${ipAddress}`, {
            timeout: 3000
          });

          if (fallbackResponse.data && fallbackResponse.data.status === 'success') {
            const locationData = {
              city: fallbackResponse.data.city || 'Unknown',
              region: fallbackResponse.data.regionName || 'Unknown',
              country: fallbackResponse.data.country || 'Unknown',
              ip: ipAddress,
              type: 'public',
              latitude: fallbackResponse.data.lat,
              longitude: fallbackResponse.data.lon,
              timezone: fallbackResponse.data.timezone,
              isp: fallbackResponse.data.isp
            };

            // Cache the result
            this.cache.set(cacheKey, {
              data: locationData,
              timestamp: Date.now()
            });

            return locationData;
          }
        } catch (fallbackError) {
          console.log('⚠️ Fallback IP service also failed');
        }
      }

      // If all services fail, return basic info
      return {
        city: 'Unknown',
        region: 'Unknown',
        country: 'Unknown',
        ip: ipAddress,
        type: 'unknown'
      };

    } catch (error) {
      console.error('❌ IP location lookup failed:', error.message);
      
      // Return cached data if available
      const cached = this.cache.get(ipAddress);
      if (cached) {
        console.log('📦 Using cached location data due to error');
        return cached.data;
      }
      
      return {
        city: 'Unknown',
        region: 'Unknown',
        country: 'Unknown',
        ip: ipAddress,
        type: 'error'
      };
    }
  }

  // Format location string
  static formatLocation(location) {
    if (location.type === 'local') {
      return `Local Network (${location.ip})`;
    }
    
    if (location.type === 'rate_limited') {
      return `Location Unavailable (Rate Limited)`;
    }
    
    if (location.city && location.region && location.country) {
      return `${location.city}, ${location.region}, ${location.country}`;
    } else if (location.city && location.country) {
      return `${location.city}, ${location.country}`;
    } else if (location.country) {
      return location.country;
    } else {
      return 'Unknown Location';
    }
  }

  // Get IP type label
  static getIPTypeLabel(location) {
    switch (location.type) {
      case 'local':
        return 'Local IP';
      case 'public':
        return 'Public IP';
      case 'rate_limited':
        return 'Rate Limited';
      case 'unknown':
        return 'Unknown IP';
      case 'error':
        return 'IP Lookup Failed';
      default:
        return 'IP';
    }
  }

  // Get cache statistics
  static getCacheStats() {
    return {
      cacheSize: this.cache.size,
      requestCount: this.requestCount,
      maxRequests: this.maxRequestsPerDay,
      remainingRequests: this.maxRequestsPerDay - this.requestCount
    };
  }

  // Clear cache
  static clearCache() {
    this.cache.clear();
    console.log('️ IP location cache cleared');
  }
}

module.exports = IpLocationService;
