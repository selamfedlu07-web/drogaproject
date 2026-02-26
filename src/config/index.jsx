export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'https://consulting.risegmbh.com/api',
  ENDPOINTS: {
    CONTACT: '/contact',
    ABOUT: '/about',
    TEAMS: '/our-teams',     // Add this for team data
    PARTNERS: '/partners'     // Keep this for partners
  },
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};