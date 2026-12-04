import { useContext, useState } from "react";
import { AuthContext } from "../context/auth.context.value.js";
import { login, register, logout } from "../servises/auth.api.jsx";

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an Authprovider");
  }

  const { user, setUser, loading } = context;
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlelogin = async ({ email, password }) => {
    setActionLoading(true);
    setError(null);
    try {
      const data = await login({ email, password });
      if (data?.user) {
        setUser(data.user);
        return { success: true, user: data.user };
      } else {
        throw new Error(data?.message || "Login failed");
      }
    } catch (err) {
      const msg = err.message || "Failed to log in";
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setActionLoading(false);
    }
  };

  const handleregister = async ({ username, email, password }) => {
    setActionLoading(true);
    setError(null);
    try {
      const data = await register({ username, email, password });
      if (data?.user) {
        setUser(data.user);
        return { success: true, user: data.user };
      } else {
        throw new Error(data?.message || "Registration failed");
      }
    } catch (err) {
      const msg = err.message || "Failed to register";
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setActionLoading(false);
    }
  };

  const handlelogout = async () => {
    setActionLoading(true);
    try {
      await logout();
      setUser(null);
      return { success: true };
    } catch (err) {
      console.error("Logout error:", err);
      setUser(null);
      return { success: true };
    } finally {
      setActionLoading(false);
    }
  };

  return {
    user,
    setUser,
    loading: loading || actionLoading,
    isInitialLoading: loading,
    actionLoading,
    error,
    setError,
    handlelogin,
    handleregister,
    handlelogout,
  };
};