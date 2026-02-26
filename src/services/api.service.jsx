// src/services/api.service.js
import { API_CONFIG } from '../config';

class ApiService {
  constructor() {
    this.baseURL = API_CONFIG.BASE_URL;
    this.headers = API_CONFIG.HEADERS;
  }

  // Build full URL
  buildUrl(endpoint) {
    const base = this.baseURL.endsWith('/') ? this.baseURL.slice(0, -1) : this.baseURL;
    const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    return `${base}${path}`;
  }

  // GET request
  async get(endpoint) {
    const url = this.buildUrl(endpoint);
    
    try {
      console.log(`📤 GET: ${url}`);
      
      const response = await fetch(url, {
        method: 'GET',
        headers: this.headers
      });

      const data = await response.json();
      console.log(`📥 Response:`, data);

      if (!response.ok) {
        throw new Error(data.message || `HTTP error ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`❌ GET failed:`, error);
      throw error;
    }
  }

  // POST request
  async post(endpoint, body) {
    const url = this.buildUrl(endpoint);
    
    try {
      console.log(`📤 POST: ${url}`, body);
      
      const response = await fetch(url, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(body)
      });

      const data = await response.json();
      console.log(`📥 Response:`, data);

      if (!response.ok) {
        throw new Error(data.message || `HTTP error ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`❌ POST failed:`, error);
      throw error;
    }
  }
}

const apiService = new ApiService();
export default apiService;