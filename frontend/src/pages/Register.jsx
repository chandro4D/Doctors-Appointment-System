import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import { useAuth } from "../context/AuthContext";

/* ---------- Styles: fonts and animations ---------- */

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

.register-page { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; }
.register-display { font-family: 'Fraunces', Georgia, 'Times New Roman', serif; font-optical-sizing: auto; }

.register-fade { animation: register-fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }
.register-float { animation: register-float 6s ease-in-out infinite alternate; }
.register-ecg { stroke-dasharray: 1; stroke-dashoffset: 1; animation: register-ecg 4.5s ease-in-out infinite; }

@keyframes register-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes register-float { from { transform: translateY(0); } to { transform: translateY(-8px); } }
@keyframes register-ecg {
  0% { stroke-dashoffset: 1; opacity: 1; }
  55% { stroke-dashoffset: 0; opacity: 1; }
  85% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .register-fade, .register-float { animation: none !important; }
  .register-ecg { animation: none !important; stroke-dashoffset: 0; }
}
`;

/* ---------- Shared helpers ---------- */

const Icon = ({ children, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2";

const focusRingOnBlue =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white py-3 text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

const BrandMark = () => (
  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  </span>
);

// Decorative heartbeat line that draws itself in a loop
const EcgLine = ({ className = "" }) => (
  <svg
    viewBox="0 0 600 120"
    className={className}
    fill="none"
    aria-hidden="true"
  >
    <path
      className="register-ecg"
      pathLength="1"
      d="M0 60 H170 L195 60 L215 18 L245 104 L270 34 L285 60 H600"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PhoneIllustration = () => (
  <svg viewBox="0 0 320 400" className="h-full w-full" aria-hidden="true">
    <circle cx="270" cy="60" r="70" fill="#BFDBFE" />
    <circle cx="40" cy="350" r="60" fill="#BFDBFE" />

    <rect x="70" y="20" width="180" height="360" rx="30" fill="#1E3A8A" />
    <rect x="78" y="28" width="164" height="344" rx="24" fill="#fff" />
    <path
      d="M78 52 a24 24 0 0 1 24 -24 H218 a24 24 0 0 1 24 24 V108 H78 Z"
      fill="#2563EB"
    />
    <rect x="130" y="34" width="60" height="7" rx="3.5" fill="#1E3A8A" />
    <text x="94" y="68" fontSize="14" fontWeight="700" fill="#fff">
      Find a doctor
    </text>

    <rect x="94" y="78" width="132" height="22" rx="11" fill="#fff" />
    <circle
      cx="108"
      cy="89"
      r="4.5"
      fill="none"
      stroke="#94A3B8"
      strokeWidth="1.6"
    />
    <path
      d="m111.5 92.5 3.5 3.5"
      stroke="#94A3B8"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <text x="122" y="93" fontSize="10" fill="#64748B">
      Cardiology
    </text>

    <rect x="92" y="120" width="136" height="56" rx="14" fill="#F1F5F9" />
    <circle cx="118" cy="148" r="16" fill="#BFDBFE" />
    <circle cx="118" cy="143" r="5" fill="#fff" />
    <path d="M108 158 c2 -7 18 -7 20 0" fill="#fff" />
    <rect
      x="142"
      y="136"
      width="56"
      height="8"
      rx="4"
      fill="#1E3A8A"
      opacity="0.85"
    />
    <rect x="142" y="152" width="40" height="6" rx="3" fill="#94A3B8" />
    <rect x="204" y="138" width="16" height="20" rx="8" fill="#2563EB" />

    <rect
      x="92"
      y="188"
      width="136"
      height="56"
      rx="14"
      fill="#EFF6FF"
      stroke="#2563EB"
      strokeWidth="2"
    />
    <circle cx="118" cy="216" r="16" fill="#FDE68A" />
    <circle cx="118" cy="211" r="5" fill="#fff" />
    <path d="M108 226 c2 -7 18 -7 20 0" fill="#fff" />
    <rect
      x="142"
      y="204"
      width="56"
      height="8"
      rx="4"
      fill="#1E3A8A"
      opacity="0.85"
    />
    <rect x="142" y="220" width="40" height="6" rx="3" fill="#94A3B8" />
    <circle cx="212" cy="216" r="10" fill="#10B981" />
    <path
      d="m207.5 216 3 3 5 -6"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    <rect x="92" y="256" width="136" height="56" rx="14" fill="#F1F5F9" />
    <circle cx="118" cy="284" r="16" fill="#FBCFE8" />
    <circle cx="118" cy="279" r="5" fill="#fff" />
    <path d="M108 294 c2 -7 18 -7 20 0" fill="#fff" />
    <rect
      x="142"
      y="272"
      width="56"
      height="8"
      rx="4"
      fill="#1E3A8A"
      opacity="0.85"
    />
    <rect x="142" y="288" width="40" height="6" rx="3" fill="#94A3B8" />
    <rect x="204" y="274" width="16" height="20" rx="8" fill="#2563EB" />

    <rect x="94" y="324" width="132" height="34" rx="17" fill="#2563EB" />
    <text
      x="160"
      y="345"
      textAnchor="middle"
      fontSize="12"
      fontWeight="700"
      fill="#fff"
    >
      Book appointment
    </text>

    <g transform="translate(196 118)">
      <rect
        width="112"
        height="40"
        rx="20"
        fill="#fff"
        stroke="#BFDBFE"
        strokeWidth="2"
      />
      <circle cx="22" cy="20" r="12" fill="#D1FAE5" />
      <path
        d="m16.5 20 4 4 6.5 -8"
        fill="none"
        stroke="#059669"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="70"
        y="25"
        textAnchor="middle"
        fontSize="13"
        fontWeight="700"
        fill="#1E3A8A"
      >
        Booked
      </text>
    </g>

    <g transform="translate(2 262)">
      <rect
        width="96"
        height="40"
        rx="20"
        fill="#fff"
        stroke="#BFDBFE"
        strokeWidth="2"
      />
      <circle cx="21" cy="20" r="12" fill="#DBEAFE" />
      <path
        d="M21 14 v6 l4 2.5"
        fill="none"
        stroke="#2563EB"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="64"
        y="25"
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#1E3A8A"
      >
        10:00 AM
      </text>
    </g>
  </svg>
);

// Labelled input with a leading icon and an optional trailing control
const TextField = ({
  id,
  name,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  autoComplete,
  icon,
  trailing,
}) => (
  <div>
    <label
      htmlFor={id}
      className="mb-1.5 block text-sm font-medium text-slate-700"
    >
      {label}
    </label>

    <div className="relative">
      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
        {icon}
      </span>

      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={`${inputClass} pl-11 ${trailing ? "pr-12" : "pr-4"}`}
      />

      {trailing}
    </div>
  </div>
);

const PasswordToggle = ({ shown, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={shown ? "Hide passwords" : "Show passwords"}
    aria-pressed={shown}
    className={`absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-lg text-slate-400 transition-colors hover:text-slate-700 ${focusRing}`}
  >
    {shown ? (
      <Icon>
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <path d="m2 2 20 20" />
      </Icon>
    ) : (
      <Icon>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </Icon>
    )}
  </button>
);

const perks = [
  "Book appointments in a few clicks",
  "Keep track of all your bookings",
  "Find the right specialist faster",
];

/* ---------- Page ---------- */

const Register = () => {
  const navigate = useNavigate();

  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      Swal.fire({
        icon: "error",
        title: "Password Mismatch",
        text: "Passwords do not match",
        confirmButtonColor: "#2563eb",
      });

      return;
    }

    try {
      setLoading(true);

      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      Swal.fire({
        icon: "success",
        title: "Registration Successful",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/doctors");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.response?.data?.message || "Something went wrong",
        confirmButtonColor: "#2563eb",
      });
    } finally {
      setLoading(false);
    }
  };

  const passwordsMatch = formData.password === formData.confirmPassword;

  return (
    <div className="register-page flex min-h-[80vh] items-center justify-center px-4 py-10 sm:py-16">
      <style>{styles}</style>

      <div className="register-fade grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200 lg:grid-cols-2">
        {/* Brand panel (desktop) */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-blue-700 p-10 text-white lg:flex">
          <div
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-white/10"
            aria-hidden="true"
          >
            <EcgLine className="w-full" />
          </div>

          <Link
            to="/"
            className={`relative inline-flex w-fit items-center gap-2.5 rounded-lg ${focusRingOnBlue}`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-700">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            <span className="text-xl font-bold tracking-tight">MediCare</span>
          </Link>

          <div
            className="register-float relative mx-auto my-8 w-52 overflow-hidden rounded-3xl bg-blue-100 shadow-2xl"
            style={{ aspectRatio: "4 / 5" }}
          >
            <PhoneIllustration />
          </div>

          <div className="relative">
            <h2 className="register-display text-3xl font-semibold leading-tight tracking-tight">
              Join MediCare
            </h2>

            <ul className="mt-5 space-y-3 text-blue-100">
              {perks.map((perk) => (
                <li key={perk} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-emerald-300">
                    <Icon className="h-3.5 w-3.5">
                      <path d="M20 6 9 17l-5-5" />
                    </Icon>
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Form panel */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
          {/* Brand (mobile and tablet) */}
          <Link
            to="/"
            className={`mb-8 inline-flex w-fit items-center gap-2.5 rounded-lg lg:hidden ${focusRing}`}
          >
            <BrandMark />
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Medi<span className="text-blue-600">Care</span>
            </span>
          </Link>

          <h1 className="register-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Create Account
          </h1>

          <p className="mt-2 text-slate-600">
            Join MediCare to book and manage appointments online.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <TextField
              id="register-name"
              name="name"
              label="Full name"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              icon={
                <Icon>
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </Icon>
              }
            />

            <TextField
              id="register-email"
              name="email"
              type="email"
              label="Email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              icon={
                <Icon>
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </Icon>
              }
            />

            <TextField
              id="register-password"
              name="password"
              type={showPassword ? "text" : "password"}
              label="Password"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
              icon={
                <Icon>
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </Icon>
              }
              trailing={
                <PasswordToggle
                  shown={showPassword}
                  onToggle={() => setShowPassword((prev) => !prev)}
                />
              }
            />

            <div>
              <TextField
                id="register-confirm-password"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                label="Confirm password"
                autoComplete="new-password"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                icon={
                  <Icon>
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    <path d="m9.5 16.5 1.8 1.8 3.2-3.6" />
                  </Icon>
                }
              />

              <div aria-live="polite">
                {formData.confirmPassword && (
                  <p
                    className={`mt-2 flex items-center gap-1.5 text-sm ${
                      passwordsMatch ? "text-emerald-600" : "text-red-600"
                    }`}
                  >
                    <Icon className="h-4 w-4">
                      {passwordsMatch ? (
                        <path d="M20 6 9 17l-5-5" />
                      ) : (
                        <path d="M18 6 6 18M6 6l12 12" />
                      )}
                    </Icon>
                    {passwordsMatch
                      ? "Passwords match"
                      : "Passwords do not match"}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
            >
              {loading && (
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    opacity="0.25"
                  />
                  <path
                    d="M22 12a10 10 0 0 0-10-10"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              )}
              {loading ? "Creating Account..." : "Register"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className={`rounded font-semibold text-blue-600 transition-colors hover:text-blue-700 ${focusRing}`}
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
