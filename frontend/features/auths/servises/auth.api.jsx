import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

export async function register({ username, email, password }) {
  try {
    const response = await api.post("/auth/register", {
      username,
      email,
      password,
    });
    return response.data;
  } catch (err) {
    const message = err.response?.data?.message || err.message || "Registration failed";
    console.error("Register API error:", message);
    throw new Error(message, { cause: err });
  }
}

export async function login({ email, password }) {
  try {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
  } catch (err) {
    const message = err.response?.data?.message || err.message || "Login failed";
    console.error("Login API error:", message);
    throw new Error(message, { cause: err });
  }
}

export async function logout() {
  try {
    const response = await api.post("/auth/logout");
    return response.data;
  } catch {
    // Also try GET if POST fails
    try {
      const fallback = await api.get("/auth/logout");
      return fallback.data;
    } catch (fallbackErr) {
      console.error("Logout API error:", fallbackErr);
      return { success: true };
    }
  }
}

export async function getme() {
  try {
    const response = await api.get("/auth/get-me");
    return response.data;
  } catch {
    // Silently return null when user is not authenticated
    return null;
  }
}

export default api;
