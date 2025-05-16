import axios from 'axios';

export const apiSignup = async (userData) => {
  try {
    const response = await axios.post("http://localhost:4000/api/v1/users/register-user", userData);
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error("Error response from backend:", error.response);
      throw error; 
    } else {
      throw new Error("Network error or server is down");
    }
  }
};

export const apiLogin = async (credentials) => {
  try {
    const response = await axios.post("http://localhost:4000/api/v1/users/login", credentials);
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error("Login error from backend:", error.response);
      throw error;
    } else {
      throw new Error("Network error or server is down");
    }
  }
};
