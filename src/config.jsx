
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'https://consulting.risegmbh.com/api',
  ENDPOINTS: {
    CONTACT: '/contact',
    ABOUT: '/about',
    POSTS: '/post',
    SERVICES: '/services'
  },
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
};