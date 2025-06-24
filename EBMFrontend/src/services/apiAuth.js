import axios from "axios";

const BASE_URL = "http://localhost:4000/api/v1";

// Reusable axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const endpoints = {
  signup: {
    user: "/users/register-user",
    company: "/companies/register-company",
  },
  login: {
    user: "/users/login",
    company: "/companies/login",
    admin: "/admins/login", // 🔹 Admin login endpoint
  },
};

// Signup API (user, company only)
export const apiSignup = async (userData, role = "user") => {
  const endpoint = endpoints.signup[role] || endpoints.signup.user;

  try {
    const response = await api.post(endpoint, userData);
    return response.data;
  } catch (error) {
    const errMsg = error.response?.data?.message || "Signup failed. Try again.";
    console.error(`Signup error [${role}]:`, error.response || error.message);
    throw new Error(errMsg);
  }
};

// Login API (user, company, admin)
export const apiLogin = async (credentials, role = "user") => {
  const endpoint = endpoints.login[role] || endpoints.login.user;

  try {
    const response = await api.post(endpoint, credentials);
    return response.data;
  } catch (error) {
    const errMsg = error.response?.data?.message || "Login failed. Try again.";
    console.error(`Login error [${role}]:`, error.response || error.message);
    throw new Error(errMsg);
  }
};
