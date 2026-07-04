import { apiRequest } from "./client";

export async function registerApi(payload) {
  const res = await apiRequest("/auth/signup", {
    method: "POST",
    body: payload,
  });

  return res?.data?.user || null;
}

export async function verifyOtpApi(payload) {
  const res = await apiRequest("/auth/verify-otp", {
    method: "POST",
    body: payload,
  });

  const token = res?.data?.token;
  const user = res?.data?.user;

  if (!token || !user) {
    throw new Error("OTP verification response is invalid.");
  }

  return { token, user };
}

export async function resendOtpApi(email) {
  await apiRequest("/auth/resend-otp", {
    method: "POST",
    body: { email },
  });
}

export async function forgotPasswordApi(email) {
  await apiRequest("/auth/forgot-password", {
    method: "POST",
    body: { email },
  });
}

export async function resetPasswordApi(payload) {
  await apiRequest("/auth/reset-password", {
    method: "POST",
    body: payload,
  });
}

export async function loginApi(credentials) {
  const res = await apiRequest("/auth/login", {
    method: "POST",
    body: credentials,
  });

  const token = res?.data?.token;
  const user = res?.data?.user;

  if (!token || !user) {
    throw new Error("Login response is invalid.");
  }

  return { token, user };
}

export async function logoutApi(token) {
  if (!token) {
    return;
  }

  await apiRequest("/auth/logout", {
    method: "POST",
    token,
  });
}

export async function getProfileApi(token) {
  const res = await apiRequest("/profile", { token });
  return res?.data?.user || null;
}

export async function updateProfileApi(token, payload) {
  const res = await apiRequest("/profile", {
    method: "PUT",
    token,
    body: payload,
  });

  return res?.data?.user || null;
}

export async function changePasswordApi(token, payload) {
  await apiRequest("/auth/change-password", {
    method: "PUT",
    token,
    body: payload,
  });
}
