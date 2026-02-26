import { API_CONFIG } from '../config';

class AboutService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.endpoints = API_CONFIG.ENDPOINTS;
    this.headers = API_CONFIG.HEADERS;
    // Add CORS proxy for development
    this.corsProxy = 'https://cors-anywhere.herokuapp.com/';
  }

  async getAboutData() {
    // Use proxy for about data if needed
    const url = `${this.corsProxy}${this.baseURL}${this.endpoints.ABOUT}`;
    
    try {
      console.log('📤 Fetching about data from:', url);
      const response = await fetch(url, {
        method: 'GET',
        headers: this.headers
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      console.log('📥 About data received:', data);
      return data;
    } catch (error) {
      console.error('❌ Error fetching about data:', error);
      // Try without proxy as fallback
      try {
        const fallbackUrl = `${this.baseURL}${this.endpoints.ABOUT}`;
        console.log('📤 Retrying without proxy:', fallbackUrl);
        const response = await fetch(fallbackUrl, {
          method: 'GET',
          headers: this.headers
        });
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        console.log('📥 About data received (no proxy):', data);
        return data;
      } catch (fallbackError) {
        throw error;
      }
    }
  }

  async getTeamMembers() {
    // Try with proxy first
    const proxyUrl = `${this.corsProxy}${this.baseURL}/our-teams`;
    
    try {
      console.log('🔍 Trying team with proxy:', proxyUrl);
      const response = await fetch(proxyUrl, {
        method: 'GET',
        headers: this.headers
      });
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅✅✅ TEAM DATA FOUND with proxy:', data);
        return data;
      }
    } catch (error) {
      console.log('❌ Proxy failed, trying without proxy');
    }
    
    // If proxy fails, return null (no team data)
    console.log('⚠️ No team data available due to CORS');
    return null;
  }
}

export default new AboutService();