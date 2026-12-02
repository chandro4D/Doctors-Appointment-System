import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  Stethoscope,
  Wallet,
  FileText,
  XCircle,
  CheckCircle2,
  Hourglass,
  CalendarX2,
  Ticket,
} from "lucide-react";
import Swal from "sweetalert2";

import api from "../services/api";

const STATUS_FILTERS = ["all", "pending", "confirmed", "cancelled"];

const STATUS_STYLES = {
  confirmed: {
    badge: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
    icon: CheckCircle2,
    accent: "before:bg-emerald-400",
  },
  cancelled: {
    badge: "bg-rose-50 text-rose-700 ring-1 ring-rose-200",
    icon: XCircle,
    accent: "before:bg-rose-400",
  },
  pending: {
    badge: "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
    icon: Hourglass,
    accent: "before:bg-amber-400",
  },
};

const SkeletonCard = () => (
  <div className="animate-pulse rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
    <div className="flex flex-col justify-between gap-6 md:flex-row">
      <div className="flex-1 space-y-3">
        <div className="h-5 w-40 rounded bg-slate-200" />
        <div className="h-3 w-24 rounded bg-slate-100" />
        <div className="mt-4 space-y-2">
          <div className="h-3 w-48 rounded bg-slate-100" />
          <div className="h-3 w-40 rounded bg-slate-100" />
          <div className="h-3 w-56 rounded bg-slate-100" />
        </div>
      </div>
      <div className="flex flex-col items-start gap-3 md:items-end">
        <div className="h-7 w-24 rounded-full bg-slate-100" />
        <div className="h-9 w-24 rounded-lg bg-slate-100" />
      </div>
    </div>
  </div>
);

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [filter, setFilter] = useState("all");

  const fetchAppointments = async () => {
    try {
      const response = await api.get("/appointments/my");
      setAppointments(response.data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Couldn't load appointments",
        text: "Please check your connection and try again.",
        confirmButtonColor: "#2563eb",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (id, doctorName) => {
    const result = await Swal.fire({
      title: "Cancel this appointment?",
      html: `Your appointment with <strong>${doctorName || "the doctor"}</strong> will be cancelled. This can't be undone.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it",
      cancelButtonText: "Keep appointment",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      reverseButtons: true,
      focusCancel: true,
    });

    if (!result.isConfirmed) return;

    setCancellingId(id);
    try {
      await api.delete(`/appointments/${id}`);
      Swal.fire({
        icon: "success",
        title: "Appointment cancelled",
        timer: 1800,
        showConfirmButton: false,
      });
      await fetchAppointments();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Couldn't cancel",
        text: error.response?.data?.message || "Please try again.",
        confirmButtonColor: "#2563eb",
      });
    } finally {
      setCancellingId(null);
    }
  };

  const counts = useMemo(() => {
    const base = {
      all: appointments.length,
      pending: 0,
      confirmed: 0,
      cancelled: 0,
    };
    appointments.forEach((a) => {
      if (base[a.status] !== undefined) base[a.status] += 1;
    });
    return base;
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    if (filter === "all") return appointments;
    return appointments.filter((a) => a.status === filter);
  }, [appointments, filter]);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-1">
          <h1 className="text-3xl font-bold text-slate-900">My Appointments</h1>
          <p className="text-slate-500">
            {loading
              ? "Loading your appointments…"
              : `You have ${counts.all} appointment${counts.all === 1 ? "" : "s"} on record.`}
          </p>
        </div>

        {/* Filter tabs */}
        {!loading && appointments.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors ${
                  filter === status
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                }`}
              >
                {status}{" "}
                <span className="ml-1 opacity-70">({counts[status]})</span>
              </button>
            ))}
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="space-y-5">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Empty states */}
        {!loading && appointments.length === 0 && (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-200 bg-white px-10 py-16 text-center shadow-sm">
            <CalendarX2 className="mb-4 h-12 w-12 text-slate-300" />
            <h3 className="text-lg font-semibold text-slate-800">
              No appointments yet
            </h3>
            <p className="mt-1 max-w-sm text-slate-500">
              When you book an appointment with a doctor, it will show up here.
            </p>
          </div>
        )}

        {!loading &&
          appointments.length > 0 &&
          filteredAppointments.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-10 py-14 text-center shadow-sm">
              <p className="text-slate-500">No {filter} appointments.</p>
            </div>
          )}

        {/* Appointment cards */}
        {!loading && filteredAppointments.length > 0 && (
          <div className="space-y-5">
            <AnimatePresence initial={false}>
              {filteredAppointments.map((appointment) => {
                const statusStyle =
                  STATUS_STYLES[appointment.status] || STATUS_STYLES.pending;
                const StatusIcon = statusStyle.icon;
                const isCancelling = cancellingId === appointment._id;

                return (
                  <motion.div
                    key={appointment._id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className={`relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 transition-shadow hover:shadow-md before:absolute before:inset-y-0 before:left-0 before:w-1.5 ${statusStyle.accent}`}
                  >
                    <div className="flex flex-col justify-between gap-6 pl-3 md:flex-row md:items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                            <Stethoscope className="h-5 w-5" />
                          </div>
                          <div>
                            <h2 className="text-lg font-bold text-slate-900">
                              {appointment.doctorId?.name ||
                                "Doctor unavailable"}
                            </h2>
                            <p className="text-sm font-medium text-blue-600">
                              {appointment.doctorId?.specialization}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-slate-600 sm:grid-cols-2">
                          <div className="flex items-center gap-2">
                            <CalendarDays className="h-4 w-4 text-slate-400" />
                            <span>{appointment.appointmentDate}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-slate-400" />
                            <span>{appointment.appointmentTime}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Wallet className="h-4 w-4 text-slate-400" />
                            <span>৳{appointment.fee}</span>
                          </div>
                          <div className="flex items-start gap-2 sm:col-span-2">
                            <FileText className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" />
                            <span className="text-slate-500">
                              {appointment.reason || "No reason provided"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-row flex-wrap items-center gap-3 md:flex-col md:items-end">
                        {appointment.serialNumber && (
                          <div
                            className={`flex items-center gap-2 rounded-xl border border-dashed px-4 py-2 ${
                              appointment.status === "cancelled"
                                ? "border-slate-200 bg-slate-50 text-slate-400 line-through"
                                : "border-blue-200 bg-blue-50 text-blue-700"
                            }`}
                          >
                            <Ticket className="h-4 w-4" />
                            <span className="text-xs font-medium">Serial</span>
                            <span className="text-2xl font-bold leading-none">
                              {String(appointment.serialNumber).padStart(
                                2,
                                "0",
                              )}
                            </span>
                          </div>
                        )}

                        <span
                          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${statusStyle.badge}`}
                        >
                          <StatusIcon className="h-3.5 w-3.5" />
                          {appointment.status}
                        </span>

                        {appointment.status !== "cancelled" && (
                          <button
                            onClick={() =>
                              handleCancel(
                                appointment._id,
                                appointment.doctorId?.name,
                              )
                            }
                            disabled={isCancelling}
                            className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {isCancelling ? "Cancelling…" : "Cancel"}
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;
