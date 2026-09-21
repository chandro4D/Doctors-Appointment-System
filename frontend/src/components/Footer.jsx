import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const linkClass =
  "rounded text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900";

const quickLinks = [
  { to: "/", label: "Home" },
  { to: "/doctors", label: "Doctors" },
];

const specializations = [
  "Cardiology",
  "Neurology",
  "Dermatology",
  "Medicine",
  "Orthopedics",
  "Pediatrics",
];

const Footer = () => {
  const { user } = useAuth();

  // Same role rules as the Navbar
  let accountLinks = [];
  if (!user) {
    accountLinks = [
      { to: "/login", label: "Login" },
      { to: "/register", label: "Register" },
    ];
  } else if (user.role === "patient") {
    accountLinks = [
      { to: "/my-appointments", label: "My Appointments" },
      { to: "/profile", label: "Profile" },
    ];
  } else if (user.role === "admin") {
    accountLinks = [{ to: "/admin/dashboard", label: "Admin Dashboard" }];
  }

  return (
    <footer className="mt-16 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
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
              <span className="text-xl font-bold tracking-tight text-white">
                Medi<span className="text-blue-400">Care</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              Simple and reliable appointment system.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h2 className="text-sm font-semibold text-white">Quick links</h2>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Account */}
          {accountLinks.length > 0 && (
            <nav aria-label="Account">
              <h2 className="text-sm font-semibold text-white">Account</h2>
              <ul className="mt-4 space-y-3">
                {accountLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Specializations */}
          <div>
            <h2 className="text-sm font-semibold text-white">
              Specializations
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-slate-400">
              {specializations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl text-center  gap-2 px-4 py-6 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} MediCare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
