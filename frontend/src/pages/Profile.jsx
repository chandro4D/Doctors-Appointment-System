import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, ShieldCheck, Pencil, Copy, Check } from "lucide-react";

import { useAuth } from "../context/AuthContext";

const ROLE_STYLES = {
  admin: "bg-purple-50 text-purple-700 ring-1 ring-purple-200",
  doctor: "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
  patient: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
};

const getInitials = (name) => {
  if (!name) return "?";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
};

const Profile = () => {
  const { user } = useAuth();
  const [copied, setCopied] = useState(false);

  const roleStyle =
    ROLE_STYLES[user?.role] ||
    "bg-slate-100 text-slate-600 ring-1 ring-slate-200";

  const handleCopyEmail = async () => {
    if (!user?.email) return;
    try {
      await navigator.clipboard.writeText(user.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard not available — fail silently
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold text-slate-900">My Profile</h1>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-100"
        >
          {/* Header banner */}
          <div className="relative bg-gradient-to-r from-blue-600 to-blue-500 px-8 pb-16 pt-8">
            <button
              type="button"
              className="absolute right-6 top-6 flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>
          </div>

          {/* Avatar + name, overlapping the banner */}
          <div className="flex flex-col items-center px-8 mt-10">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white p-1.5 shadow-md">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                {getInitials(user?.name)}
              </div>
            </div>

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              {user?.name || "Unnamed user"}
            </h2>

            <span
              className={`mt-2 flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize ${roleStyle}`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              {user?.role || "unknown"}
            </span>
          </div>

          {/* Details */}
          <div className="mt-8 divide-y divide-slate-100 border-t border-slate-100 px-8">
            <div className="flex items-center justify-between gap-4 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                  <User className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Name
                  </p>
                  <p className="font-semibold text-slate-800">
                    {user?.name || "—"}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Email
                  </p>
                  <p className="font-semibold text-slate-800">
                    {user?.email || "—"}
                  </p>
                </div>
              </div>

              <button
                onClick={handleCopyEmail}
                disabled={!user?.email}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span className="text-emerald-600">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-50 text-slate-400">
                  <ShieldCheck className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Role
                  </p>
                  <p className="font-semibold capitalize text-slate-800">
                    {user?.role || "—"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-8" />
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
