import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { auth, authApi, type UserProfile } from "@/lib/api";

type AuthContextType = {
  user: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  login: (credentials: { email: string; password: string }) => Promise<UserProfile>;
  signup: (data: { name: string; email: string; password: string }) => Promise<UserProfile>;
  logout: () => void;
  refreshUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(auth.token);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    if (!auth.token) {
      setUser(null);
      setIsLoading(false);
      return;
    }
    try {
      const data = await authApi.me();
      setUser({
        ...data.user,
        initials: data.user.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase(),
        firstName: data.user.name.split(" ")[0],
      });
    } catch {
      auth.token = null;
      setToken(null);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = async (credentials: { email: string; password: string }) => {
    const data = await authApi.login(credentials);
    auth.token = data.token;
    setToken(data.token);
    const userProfile: UserProfile = {
      ...data.user,
      initials: data.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
      firstName: data.user.name.split(" ")[0],
    };
    setUser(userProfile);
    return userProfile;
  };

  const signup = async (formData: { name: string; email: string; password: string }) => {
    const data = await authApi.signup(formData);
    auth.token = data.token;
    setToken(data.token);
    const userProfile: UserProfile = {
      ...data.user,
      initials: data.user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
      firstName: data.user.name.split(" ")[0],
    };
    setUser(userProfile);
    return userProfile;
  };

  const logout = () => {
    auth.token = null;
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        login,
        signup,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
