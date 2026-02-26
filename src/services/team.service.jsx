// src/services/team.service.js
import apiService from './api.service';
import { API_CONFIG } from '../config';

class TeamService {
  // Get all team members
  async getTeamMembers() {
    try {
      const response = await apiService.get(API_CONFIG.ENDPOINTS.TEAM);
      
      // Handle different response structures
      if (Array.isArray(response)) {
        return response;
      } else if (response?.data && Array.isArray(response.data)) {
        return response.data;
      } else if (response?.team && Array.isArray(response.team)) {
        return response.team;
      } else {
        console.warn('Unexpected team data format:', response);
        return [];
      }
    } catch (error) {
      console.error('Failed to fetch team members:', error);
      throw error;
    }
  }

  // Get all partners
  async getPartners() {
    try {
      const response = await apiService.get(API_CONFIG.ENDPOINTS.PARTNERS);
      
      // Handle different response structures
      if (Array.isArray(response)) {
        return response;
      } else if (response?.data && Array.isArray(response.data)) {
        return response.data;
      } else if (response?.partners && Array.isArray(response.partners)) {
        return response.partners;
      } else {
        console.warn('Unexpected partners data format:', response);
        return [];
      }
    } catch (error) {
      console.error('Failed to fetch partners:', error);
      throw error;
    }
  }

  // Get team member by ID
  async getTeamMemberById(id) {
    return apiService.get(`${API_CONFIG.ENDPOINTS.TEAM}/${id}`);
  }

  // Get partner by ID
  async getPartnerById(id) {
    return apiService.get(`${API_CONFIG.ENDPOINTS.PARTNERS}/${id}`);
  }
}

const teamService = new TeamService();
export default teamService;