import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import { useAuth } from "../context/AuthContext";

/* ---------- Styles: fonts and animations ---------- */

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

.login-page { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; }
.login-display { font-family: 'Fraunces', Georgia, 'Times New Roman', serif; font-optical-sizing: auto; }

.login-fade { animation: login-fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: var(--d, 0ms); }
.login-spin-slow { animation: login-rotate 60s linear infinite; }
.login-ecg { stroke-dasharray: 1; stroke-dashoffset: 1; animation: login-ecg 4.5s ease-in-out infinite; }

@keyframes login-fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes login-rotate { to { transform: rotate(360deg); } }
@keyframes login-ecg {
  0% { stroke-dashoffset: 1; opacity: 1; }
  55% { stroke-dashoffset: 0; opacity: 1; }
  85% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: 0; opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .login-fade, .login-spin-slow { animation: none !important; }
  .login-ecg { animation: none !important; stroke-dashoffset: 0; }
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
      className="login-ecg"
      pathLength="1"
      d="M0 60 H170 L195 60 L215 18 L245 104 L270 34 L285 60 H600"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DoctorIllustration = () => (
  <svg
    viewBox="0 0 400 400"
    className="h-full w-full"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
  >
    <circle cx="200" cy="215" r="150" fill="#fff" opacity="0.1" />

    <g stroke="#fff" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round">
      <path d="M70 96 v22 M59 107 h22" />
      <path d="M330 150 v18 M321 159 h18" />
      <path d="M96 246 v14 M89 253 h14" />
    </g>

    <path
      transform="translate(0 26)"
      d="M140 205 C128 128 168 98 205 98 C246 98 276 132 262 208 C262 250 272 290 288 322 L122 322 C138 290 142 250 140 205 Z"
      fill="#1F2937"
    />

    <path
      d="M45 400 C45 336 95 302 200 302 C305 302 355 336 355 400 Z"
      fill="#fff"
    />
    <path d="M168 304 L200 364 L232 304 Z" fill="#5EEAD4" />
    <path
      d="M168 304 C130 318 112 352 108 400 H150 L190 368 Z"
      fill="#EEF2F7"
    />
    <path
      d="M232 304 C270 318 288 352 292 400 H250 L210 368 Z"
      fill="#EEF2F7"
    />

    <path d="M182 256 H218 V306 C218 318 182 318 182 306 Z" fill="#C98F63" />

    <g transform="translate(0 26)">
      <ellipse cx="200" cy="192" rx="40" ry="48" fill="#DBA57A" />
      <path
        d="M157 192 C148 132 184 116 205 116 C240 116 258 146 243 194 C238 170 226 152 205 152 C180 152 165 166 157 192 Z"
        fill="#1F2937"
      />
      <circle cx="186" cy="196" r="2.8" fill="#3B2A20" />
      <circle cx="214" cy="196" r="2.8" fill="#3B2A20" />
      <path
        d="M189 217 Q200 227 211 217"
        fill="none"
        stroke="#8B4A3A"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>

    <path
      d="M170 308 C154 362 186 394 226 380"
      fill="none"
      stroke="#334155"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <path
      d="M230 308 C244 338 240 358 232 368"
      fill="none"
      stroke="#334155"
      strokeWidth="5"
      strokeLinecap="round"
    />
    <circle cx="170" cy="306" r="5" fill="#64748B" />
    <circle cx="230" cy="306" r="5" fill="#64748B" />
    <circle
      cx="228"
      cy="382"
      r="13"
      fill="#94A3B8"
      stroke="#334155"
      strokeWidth="4"
    />
    <circle cx="228" cy="382" r="5" fill="#E2E8F0" />

    <rect x="268" y="352" width="28" height="28" rx="8" fill="#2563EB" />
    <path
      d="M282 358 v16 M274 366 h16"
      stroke="#fff"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

const perks = [
  "Book and track your appointments",
  "Browse doctors by specialty",
  "Manage your details in one place",
];

/* ---------- Page ---------- */

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await login(email, password);

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: response.message,
        timer: 1500,
        showConfirmButton: false,
      });

      if (response.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/doctors");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.response?.data?.message || "Something went wrong",
        confirmButtonColor: "#2563eb",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page flex min-h-[80vh] items-center justify-center px-4 py-10 sm:py-16">
      <style>{styles}</style>

      <div className="login-fade grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200 lg:grid-cols-2">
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

          <div className="relative mx-auto my-8 h-52 w-52">
            <div
              className="login-spin-slow pointer-events-none absolute -inset-3 rounded-full border border-dashed border-white/30"
              aria-hidden="true"
            />
            <div className="h-full w-full overflow-hidden rounded-full bg-blue-500 shadow-2xl">
              <DoctorIllustration />
            </div>
          </div>

          <div className="relative">
            <h2 className="login-display text-3xl font-semibold leading-tight tracking-tight">
              Welcome back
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

          <h1 className="login-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Login
          </h1>

          <p className="mt-2 text-slate-600">Login to your MediCare account</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Email
              </label>

              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <Icon>
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </Icon>
                </span>

                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={`${inputClass} pl-11 pr-4`}
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Password
              </label>

              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                  <Icon>
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </Icon>
                </span>

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={`${inputClass} pl-11 pr-12`}
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className={`absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-lg text-slate-400 transition-colors hover:text-slate-700 ${focusRing}`}
                >
                  {showPassword ? (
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
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-600">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className={`rounded font-semibold text-blue-600 transition-colors hover:text-blue-700 ${focusRing}`}
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
