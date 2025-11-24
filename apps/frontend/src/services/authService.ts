import { userApi as api } from '../utils/api';

export const login = async (email, password) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  } catch (error) {
    console.error('Error during login:', error);
    throw error;
  }
};

export const register = async (userData) => {
  try {
    const response = await api.post('/user', userData);
    return response.data;
  } catch (error) {
    console.error('Error during registration:', error);
    throw error;
  }
};

export const getAccount = async (email) => {
  try {
    const response = await api.get('/user/by-email', { params: { email } });
    return response.data;
  } catch (error) {
    console.error('Error fetching account data:', error);
    throw error;
  }
};
