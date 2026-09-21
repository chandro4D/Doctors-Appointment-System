import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Stethoscope,
  CalendarClock,
  ArrowUpRight,
  ShieldCheck,
  Users,
  CalendarCheck2,
} from "lucide-react";

const cards = [
  {
    to: "/admin/doctors",
    title: "Manage Doctors",
    description:
      "Add new specialists, update their availability, and remove doctors who are no longer active.",
    icon: Stethoscope,
    gradient: "from-blue-500 via-blue-600 to-indigo-600",
    glow: "group-hover:shadow-blue-200",
    iconBg: "bg-blue-50 text-blue-600",
  },
  {
    to: "/admin/appointments",
    title: "Manage Appointments",
    description:
      "Review incoming bookings, confirm pending requests, and handle cancellations in one place.",
    icon: CalendarClock,
    gradient: "from-emerald-500 via-emerald-600 to-teal-600",
    glow: "group-hover:shadow-emerald-200",
    iconBg: "bg-emerald-50 text-emerald-600",
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

// Optional — pass real numbers as props once you have a stats endpoint.
// Falls back to placeholders so the layout still looks complete without one.
const Dashboard = ({ stats }) => {
  const {
    totalDoctors = "—",
    pendingAppointments = "—",
    todaysAppointments = "—",
  } = stats || {};

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
        {/* Decorative pattern */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-200 ring-1 ring-white/20">
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin Access
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
                Admin Dashboard
              </h1>
              <p className="mt-2 max-w-md text-slate-300">
                Manage your clinic's doctors and appointments from a single,
                streamlined control center.
              </p>
            </div>

            {/* Stat chips */}
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-3 backdrop-blur-sm ring-1 ring-white/10">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-blue-200">
                  <Users className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-lg font-bold leading-none text-white">
                    {totalDoctors}
                  </p>
                  <p className="text-xs text-slate-300">Doctors</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-3 backdrop-blur-sm ring-1 ring-white/10">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/20 text-amber-200">
                  <CalendarClock className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-lg font-bold leading-none text-white">
                    {pendingAppointments}
                  </p>
                  <p className="text-xs text-slate-300">Pending</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-3 backdrop-blur-sm ring-1 ring-white/10">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-200">
                  <CalendarCheck2 className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-lg font-bold leading-none text-white">
                    {todaysAppointments}
                  </p>
                  <p className="text-xs text-slate-300">Today</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Action cards */}
      <div className="mx-auto max-w-7xl px-4 py-14">
        <h2 className="mb-6 text-lg font-semibold text-slate-700">
          Quick actions
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid gap-6 md:grid-cols-2"
        >
          {cards.map(
            ({
              to,
              title,
              description,
              icon: Icon,
              gradient,
              glow,
              iconBg,
            }) => (
              <motion.div key={to} variants={cardVariants}>
                <Link
                  to={to}
                  className={`group relative block overflow-hidden rounded-2xl bg-white p-8 shadow-md ring-1 ring-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${glow}`}
                >
                  {/* Gradient corner glow */}
                  <div
                    className={`absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${gradient} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-20`}
                  />

                  <div className="relative flex items-start justify-between">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl ${iconBg} transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="h-8 w-8" />
                    </div>

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-300 transition-all duration-300 group-hover:bg-slate-900 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <h2 className="relative mt-6 text-2xl font-bold text-slate-900">
                    {title}
                  </h2>
                  <p className="relative mt-2 leading-relaxed text-slate-500">
                    {description}
                  </p>

                  <div
                    className={`relative mt-6 h-1 w-12 rounded-full bg-gradient-to-r ${gradient} transition-all duration-300 group-hover:w-20`}
                  />
                </Link>
              </motion.div>
            ),
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
