import axios from 'axios';

const API_BASE = 'https://api.example.com'; // replace with real backend URL if needed

export const getToken = async () => {
  // Optional function for auth if required
  return 'dummy-token';
};

export const shortenURL = async (originalUrl) => {
  try {
    const response = await axios.post(`${API_BASE}/shorten`, {
      originalUrl,
    });
    return response.data;
  } catch (error) {
    console.error('Error shortening URL:', error);
    throw error;
  }
};

export const getStats = async () => {
  try {
    const response = await axios.get(`${API_BASE}/stats`);
    return response.data;
  } catch (error) {
    console.error('Error fetching stats:', error);
    throw error;
  }
};
