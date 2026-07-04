import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  changePasswordApi,
  forgotPasswordApi,
  getProfileApi,
  loginApi,
  logoutApi,
  registerApi,
  resendOtpApi,
  resetPasswordApi,
  updateProfileApi,
  verifyOtpApi,
} from "../api/authApi";

const AuthContext = createContext(null);
const STORAGE_KEY = "rang_e_henna_auth";

function readInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { token: "", user: null };
    }

    const parsed = JSON.parse(raw);
    return {
      token: parsed?.token || "",
      user: parsed?.user || null,
    };
  } catch {
    return { token: "", user: null };
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [bootstrapped, setBootstrapped] = useState(false);

  useEffect(() => {
    const initial = readInitialState();
    setToken(initial.token);
    setUser(initial.user);
    setBootstrapped(true);
  }, []);

  useEffect(() => {
    if (!bootstrapped) {
      return;
    }

    if (!token || !user) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }));
  }, [bootstrapped, token, user]);

  useEffect(() => {
    let ignore = false;

    async function refreshIfNeeded() {
      if (!bootstrapped || !token) {
        return;
      }

      try {
        const profile = await getProfileApi(token);
        if (!ignore && profile) {
          setUser(profile);
        }
      } catch {
        if (!ignore) {
          setToken("");
          setUser(null);
        }
      }
    }

    refreshIfNeeded();

    return () => {
      ignore = true;
    };
  }, [bootstrapped, token]);

  function clearAuth() {
    setToken("");
    setUser(null);
  }

  async function register(payload) {
    return registerApi(payload);
  }

  async function verifyOtp(email, otp) {
    const result = await verifyOtpApi({ email, otp });
    setToken(result.token);
    setUser(result.user);
    return result.user;
  }

  async function resendOtp(email) {
    return resendOtpApi(email);
  }

  async function forgotPassword(email) {
    return forgotPasswordApi(email);
  }

  async function resetPassword(payload) {
    return resetPasswordApi(payload);
  }

  async function login(email, password) {
    const result = await loginApi({ email, password });
    setToken(result.token);
    setUser(result.user);
    return result.user;
  }

  async function refreshProfile() {
    if (!token) {
      return null;
    }

    const profile = await getProfileApi(token);
    if (profile) {
      setUser(profile);
    }
    return profile;
  }

  async function updateProfile(payload) {
    if (!token) {
      throw new Error("Unauthorized.");
    }

    const profile = await updateProfileApi(token, payload);
    if (profile) {
      setUser(profile);
    }
    return profile;
  }

  async function changePassword(payload) {
    if (!token) {
      throw new Error("Unauthorized.");
    }

    await changePasswordApi(token, payload);
  }

  async function logout() {
    try {
      await logoutApi(token);
    } catch {
      // Ignore API logout errors and clear local auth.
    } finally {
      clearAuth();
    }
  }

  const value = useMemo(() => {
    const role = user?.role || "";

    return {
      token,
      user,
      role,
      isAuthenticated: Boolean(token && user),
      isAdmin: role === "admin",
      isCustomer: role === "customer",
      bootstrapped,
      register,
      verifyOtp,
      resendOtp,
      forgotPassword,
      resetPassword,
      login,
      logout,
      refreshProfile,
      updateProfile,
      changePassword,
      clearAuth,
    };
  }, [bootstrapped, token, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
