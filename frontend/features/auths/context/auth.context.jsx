import React, { createContext, useState, useEffect } from "react";
import { getme } from "../servises/auth.api";

export const AuthContext = createContext(null);

export const Authprovider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    async function checkAuth() {
      try {
        const data = await getme();
        if (isMounted && data && data.user) {
          setUser(data.user);
        }
      } catch (err) {
        // Not logged in or token expired
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }
    checkAuth();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        setLoading,
        authError,
        setAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
