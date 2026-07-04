import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ApiError } from "../../api/client";
import SiteLayout from "../../components/site/SiteLayout";
import { useAuth } from "../../context/AuthContext";

export default function CustomerAuthPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    isAuthenticated,
    isCustomer,
    login,
    register,
    verifyOtp,
    resendOtp,
    forgotPassword,
    logout,
  } = useAuth();

  const [tab, setTab] = useState("login");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pendingEmail, setPendingEmail] = useState("");

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });
  const [otp, setOtp] = useState("");
  const [forgotEmail, setForgotEmail] = useState("");

  useEffect(() => {
    if (isAuthenticated && isCustomer) {
      navigate("/account", { replace: true });
    }
  }, [isAuthenticated, isCustomer, navigate]);

  const redirectPath = useMemo(() => location.state?.from || "/account", [location.state]);
  const showOtpTab = Boolean(pendingEmail) || tab === "otp";

  function clearAlerts() {
    setError("");
    setMessage("");
  }

  async function handleLogin(event) {
    event.preventDefault();
    setSubmitting(true);
    clearAlerts();

    try {
      const user = await login(loginForm.email, loginForm.password);
      if (user?.role !== "customer") {
        await logout();
        setError("Please login with a customer account.");
        return;
      }

      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to login.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRegister(event) {
    event.preventDefault();
    setSubmitting(true);
    clearAlerts();

    try {
      await register(registerForm);
      setPendingEmail(registerForm.email);
      setTab("otp");
      setMessage("Signup successful. OTP sent to your email.");
    } catch (err) {
      if (err instanceof ApiError && err.errors) {
        const firstKey = Object.keys(err.errors)[0];
        setError(err.errors[firstKey]?.[0] || err.message);
      } else {
        setError(err.message || "Unable to signup.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleVerifyOtp(event) {
    event.preventDefault();
    setSubmitting(true);
    clearAlerts();

    try {
      const email = pendingEmail || registerForm.email;
      const user = await verifyOtp(email, otp);
      if (user?.role !== "customer") {
        await logout();
        setError("Please login with a customer account.");
        return;
      }

      setMessage("Email verified. Redirecting...");
      setOtp("");
      setPendingEmail("");
      navigate(redirectPath, { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "OTP verification failed.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResendOtp() {
    const email = pendingEmail || registerForm.email;
    if (!email) {
      setError("Enter your email in signup first.");
      return;
    }

    setSubmitting(true);
    clearAlerts();

    try {
      await resendOtp(email);
      setMessage("OTP resent successfully.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to resend OTP.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleForgotPassword(event) {
    event.preventDefault();
    setSubmitting(true);
    clearAlerts();

    try {
      await forgotPassword(forgotEmail);
      setMessage("Password reset link sent to your email.");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Unable to send reset link.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <SiteLayout
      pageId="customer-auth"
      title="Account | Rang E Henna"
      description="Customer login, signup and OTP verification."
      hideTopbar
    >
      <section className="auth-screen">
        <div className="container auth-page-grid auth-page-grid-single">
          <article className="card auth-workspace reveal">
            <header className="auth-workspace-head">
              <div className="auth-brand-mark" aria-hidden="true">
                <img src="/images/logo.png" alt="" />
              </div>
            </header>

            <div className="auth-tabbar">
              <button type="button" data-tab="login" className={tab === "login" ? "active" : ""} onClick={() => setTab("login")}>Login</button>
              <button type="button" data-tab="signup" className={tab === "signup" ? "active" : ""} onClick={() => setTab("signup")}>Sign Up</button>
              {showOtpTab && (
                <button type="button" data-tab="otp" className={tab === "otp" ? "active" : ""} onClick={() => setTab("otp")}>Verify OTP</button>
              )}
              <button type="button" data-tab="forgot" className={tab === "forgot" ? "active" : ""} onClick={() => setTab("forgot")}>Forgot Password</button>
            </div>

            {(error || message) && (
              <div className="auth-alert-stack">
                {error && <div className="admin-alert admin-alert-error">{error}</div>}
                {message && <div className="admin-alert admin-alert-success">{message}</div>}
              </div>
            )}

            {tab === "login" && (
              <form className="form auth-form" onSubmit={handleLogin}>
                <div className="form-row">
                  <label>Email</label>
                  <input type="email" value={loginForm.email} onChange={(event) => setLoginForm((prev) => ({ ...prev, email: event.target.value }))} required />
                </div>
                <div className="form-row">
                  <label>Password</label>
                  <input type="password" value={loginForm.password} onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))} required />
                </div>
                <div className="auth-form-actions">
                  <button className="btn btn-main" type="submit" disabled={submitting}>{submitting ? "Logging in..." : "Login"}</button>
                  <button className="btn btn-soft" type="button" onClick={() => setTab("forgot")}>Forgot Password?</button>
                </div>
              </form>
            )}

            {tab === "signup" && (
              <form className="form auth-form" onSubmit={handleRegister}>
                <div className="form-row">
                  <label>Full Name</label>
                  <input value={registerForm.name} onChange={(event) => setRegisterForm((prev) => ({ ...prev, name: event.target.value }))} required />
                </div>
                <div className="form-2">
                  <div className="form-row">
                    <label>Email</label>
                    <input type="email" value={registerForm.email} onChange={(event) => setRegisterForm((prev) => ({ ...prev, email: event.target.value }))} required />
                  </div>
                  <div className="form-row">
                    <label>Phone</label>
                    <input value={registerForm.phone} onChange={(event) => setRegisterForm((prev) => ({ ...prev, phone: event.target.value }))} />
                  </div>
                </div>
                <div className="form-2">
                  <div className="form-row">
                    <label>Password</label>
                    <input type="password" value={registerForm.password} onChange={(event) => setRegisterForm((prev) => ({ ...prev, password: event.target.value }))} minLength={8} required />
                  </div>
                  <div className="form-row">
                    <label>Confirm Password</label>
                    <input type="password" value={registerForm.password_confirmation} onChange={(event) => setRegisterForm((prev) => ({ ...prev, password_confirmation: event.target.value }))} minLength={8} required />
                  </div>
                </div>
                <button className="btn btn-main" type="submit" disabled={submitting}>{submitting ? "Creating account..." : "Create Account"}</button>
              </form>
            )}

            {tab === "otp" && (
              <form className="form auth-form" onSubmit={handleVerifyOtp}>
                <div className="form-row">
                  <label>Email</label>
                  <input type="email" value={pendingEmail} onChange={(event) => setPendingEmail(event.target.value)} required />
                </div>
                <div className="form-row">
                  <label>OTP</label>
                  <input value={otp} onChange={(event) => setOtp(event.target.value)} maxLength={6} required />
                </div>
                <div className="auth-form-actions">
                  <button className="btn btn-main" type="submit" disabled={submitting}>{submitting ? "Verifying..." : "Verify OTP"}</button>
                  <button className="btn btn-soft" type="button" onClick={handleResendOtp} disabled={submitting}>Resend OTP</button>
                </div>
              </form>
            )}

            {tab === "forgot" && (
              <form className="form auth-form" onSubmit={handleForgotPassword}>
                <div className="form-row">
                  <label>Email</label>
                  <input type="email" value={forgotEmail} onChange={(event) => setForgotEmail(event.target.value)} required />
                </div>
                <button className="btn btn-main" type="submit" disabled={submitting}>{submitting ? "Sending..." : "Send Reset Link"}</button>
              </form>
            )}
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
