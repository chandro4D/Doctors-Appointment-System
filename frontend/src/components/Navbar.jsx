import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";
import {
  Menu,
  X,
  Stethoscope,
  CalendarDays,
  UserRound,
  LayoutDashboard,
  LogIn,
  UserPlus,
  LogOut,
  ChevronDown,
  Search,
  ShieldCheck,
  HeartPulse,
  Info,
} from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);

  // --------------------------------------------------
  // Close mobile menu when route changes
  // --------------------------------------------------
  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  // --------------------------------------------------
  // Close profile dropdown when clicking outside
  // --------------------------------------------------
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // --------------------------------------------------
  // Close menus with Escape key
  // --------------------------------------------------
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setProfileOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // --------------------------------------------------
  // Logout
  // --------------------------------------------------

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out of your account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        setProfileOpen(false);
        setMobileOpen(false);

        logout();
        navigate("/");

        Swal.fire({
          title: "Logged Out!",
          text: "You have been successfully logged out.",
          icon: "success",
          confirmButtonColor: "#2563eb",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };

  // --------------------------------------------------
  // Navigation link style
  // --------------------------------------------------
  const navLinkClass = ({ isActive }) =>
    `group relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-50 text-blue-700"
        : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
    }`;

  // --------------------------------------------------
  // Mobile navigation link style
  // --------------------------------------------------
  const mobileLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
      isActive
        ? "bg-blue-50 text-blue-700"
        : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
    }`;

  return (
    <>
      {/* =====================================================
          MAIN NAVBAR
      ====================================================== */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-[76px] items-center justify-between">
            {/* =================================================
                LOGO
            ================================================== */}
            <Link
              to="/"
              className="group flex items-center gap-3"
              aria-label="MediCare Home"
            >
              {/* Logo Icon */}
              <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 shadow-md shadow-blue-200 transition-transform duration-200 group-hover:scale-105">
                <Stethoscope
                  size={23}
                  strokeWidth={2.2}
                  className="text-white"
                />

                {/* Online/status indicator */}
                <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-500" />
              </div>

              {/* Brand text */}
              <div className="hidden sm:block">
                <div className="flex items-center gap-1">
                  <span className="text-xl font-bold tracking-tight text-slate-900">
                    Medi
                  </span>

                  <span className="text-xl font-bold tracking-tight text-blue-600">
                    Care
                  </span>
                </div>

                <p className="-mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Healthcare Platform
                </p>
              </div>
            </Link>

            {/* =================================================
                DESKTOP NAVIGATION
            ================================================== */}
            <nav className="hidden items-center rounded-2xl bg-slate-50 p-1 md:flex">
              <NavLink to="/" className={navLinkClass}>
                <HeartPulse size={17} />
                <span>Home</span>
              </NavLink>

              <NavLink to="/doctors" className={navLinkClass}>
                <Search size={17} />
                <span>Find Doctors</span>
              </NavLink>

              <NavLink to="/About" className={navLinkClass}>
                <Info size={17} />
                <span>About</span>
              </NavLink>

              {user?.role === "patient" && (
                <NavLink to="/my-appointments" className={navLinkClass}>
                  <CalendarDays size={17} />
                  <span>My Appointments</span>
                </NavLink>
              )}

              {user?.role === "admin" && (
                <NavLink to="/admin/dashboard" className={navLinkClass}>
                  <LayoutDashboard size={17} />
                  <span>Dashboard</span>
                </NavLink>
              )}
            </nav>

            {/* =================================================
                DESKTOP RIGHT SIDE
            ================================================== */}
            <div className="hidden items-center gap-3 md:flex">
              {/* Not Logged In */}
              {!user ? (
                <>
                  <Link
                    to="/login"
                    className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
                  >
                    <LogIn size={17} />
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200"
                  >
                    <UserPlus size={17} />
                    Get Started
                  </Link>
                </>
              ) : (
                /* =================================================
                   LOGGED IN USER
                ================================================== */
                <div className="relative" ref={profileRef}>
                  <button
                    type="button"
                    onClick={() => setProfileOpen((prev) => !prev)}
                    className={`flex items-center gap-3 rounded-2xl border px-3 py-2 transition-all duration-200 ${
                      profileOpen
                        ? "border-blue-200 bg-blue-50"
                        : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
                    }`}
                    aria-expanded={profileOpen}
                    aria-haspopup="menu"
                  >
                    {/* Avatar */}
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-sm font-bold text-white">
                      {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>

                    {/* User information */}
                    <div className="hidden text-left lg:block">
                      <p className="max-w-[130px] truncate text-sm font-semibold text-slate-800">
                        {user?.name || "User"}
                      </p>

                      <div className="flex items-center gap-1">
                        {user?.role === "admin" ? (
                          <ShieldCheck size={11} className="text-blue-600" />
                        ) : (
                          <UserRound size={11} className="text-emerald-600" />
                        )}

                        <span className="text-[11px] capitalize text-slate-400">
                          {user?.role || "Patient"}
                        </span>
                      </div>
                    </div>

                    <ChevronDown
                      size={16}
                      className={`text-slate-400 transition-transform duration-200 ${
                        profileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* =================================================
                      PROFILE DROPDOWN
                  ================================================== */}
                  {profileOpen && (
                    <div className="absolute right-0 top-[calc(100%+10px)] w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
                      {/* User Header */}
                      <div className="border-b border-slate-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 font-bold text-white shadow-sm">
                            {user?.name
                              ? user.name.charAt(0).toUpperCase()
                              : "U"}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-slate-900">
                              {user?.name || "User"}
                            </p>

                            <p className="truncate text-xs text-slate-500">
                              {user?.email || "user@example.com"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Menu */}
                      <div className="p-2">
                        {user?.role === "patient" && (
                          <>
                            <Link
                              to="/profile"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-blue-600"
                            >
                              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                                <UserRound size={17} />
                              </span>

                              <div>
                                <p>My Profile</p>
                                <p className="text-[11px] font-normal text-slate-400">
                                  Manage your account
                                </p>
                              </div>
                            </Link>

                            <Link
                              to="/my-appointments"
                              onClick={() => setProfileOpen(false)}
                              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-blue-600"
                            >
                              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                                <CalendarDays size={17} />
                              </span>

                              <div>
                                <p>Appointments</p>
                                <p className="text-[11px] font-normal text-slate-400">
                                  View your bookings
                                </p>
                              </div>
                            </Link>
                          </>
                        )}

                        {user?.role === "admin" && (
                          <Link
                            to="/admin/dashboard"
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-blue-600"
                          >
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                              <LayoutDashboard size={17} />
                            </span>

                            <div>
                              <p>Admin Dashboard</p>
                              <p className="text-[11px] font-normal text-slate-400">
                                Manage MediCare
                              </p>
                            </div>
                          </Link>
                        )}

                        {/* Divider */}
                        <div className="my-2 border-t border-slate-100" />

                        {/* Logout */}
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                        >
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50">
                            <LogOut size={17} />
                          </span>

                          <div className="text-left">
                            <p>Logout</p>
                            <p className="text-[11px] font-normal text-red-400">
                              Sign out securely
                            </p>
                          </div>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* =================================================
                MOBILE MENU BUTTON
            ================================================== */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 md:hidden"
              aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* =====================================================
            MOBILE NAVIGATION
        ====================================================== */}
        {mobileOpen && (
          <div className="border-t border-slate-100 bg-white md:hidden">
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
              {/* User Information */}
              {user && (
                <div className="mb-4 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 font-bold text-white">
                      {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {user?.name || "User"}
                      </p>

                      <p className="truncate text-xs text-slate-500">
                        {user?.email}
                      </p>

                      <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold capitalize text-blue-600">
                        {user?.role === "admin" && <ShieldCheck size={10} />}

                        {user?.role === "patient" && <UserRound size={10} />}

                        {user?.role}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <nav className="space-y-1">
                <NavLink to="/" className={mobileLinkClass}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                    <HeartPulse size={18} />
                  </span>
                  Home
                </NavLink>

                <NavLink to="/doctors" className={mobileLinkClass}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                    <Search size={18} />
                  </span>
                  Find Doctors
                </NavLink>

                {user?.role === "patient" && (
                  <>
                    <NavLink to="/my-appointments" className={mobileLinkClass}>
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                        <CalendarDays size={18} />
                      </span>
                      My Appointments
                    </NavLink>

                    <NavLink to="/profile" className={mobileLinkClass}>
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                        <UserRound size={18} />
                      </span>
                      My Profile
                    </NavLink>
                  </>
                )}

                {user?.role === "admin" && (
                  <NavLink to="/admin/dashboard" className={mobileLinkClass}>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100">
                      <LayoutDashboard size={18} />
                    </span>
                    Admin Dashboard
                  </NavLink>
                )}
              </nav>

              {/* =================================================
                  MOBILE AUTH ACTIONS
              ================================================== */}
              <div className="mt-4 border-t border-slate-100 pt-4">
                {!user ? (
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      to="/login"
                      className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <LogIn size={17} />
                      Login
                    </Link>

                    <Link
                      to="/register"
                      className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-700"
                    >
                      <UserPlus size={17} />
                      Register
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                )}
              </div>

              {/* Trust Message */}
              <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-center">
                <ShieldCheck size={16} className="text-emerald-500" />

                <span className="text-[11px] font-medium text-slate-500">
                  Secure & trusted healthcare platform
                </span>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
