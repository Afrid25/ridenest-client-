"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { api } from "@/lib/api";

const AuthContext = createContext(null);

// Poro app e ekbar /auth/me call kore dekhe user logged in kina
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Prothome true. Ei somoy dashboard redirect kore na, noile reload e user ke baire fele dey
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    async function loadCurrentUser() {
      try {
        const result = await api("/auth/me");
        if (!isCancelled) setUser(result.data);
      } catch {
        // 401 (login nai) ba 403 (blocked) dui-i ekhane "user nai"
        if (!isCancelled) setUser(null);
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }

    loadCurrentUser();
    return () => {
      isCancelled = true;
    };
  }, []);

  // Server cookie muche dey, tarpor amra state khali kori
  const logout = async () => {
    try {
      await api("/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  };

  return <AuthContext value={{ user, loading, setUser, logout }}>{children}</AuthContext>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
