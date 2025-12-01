import axios from 'axios';

const client = axios.create({
  // baseURL: 'http://localhost:8080', // Removed to use Vite proxy
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add response interceptor for error handling
client.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response || error.message);
    return Promise.reject(error);
  }
);

export default client;
