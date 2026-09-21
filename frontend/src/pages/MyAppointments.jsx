import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import api from "../services/api";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const response = await api.get("/appointments/my");

      setAppointments(response.data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to load appointments",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleCancel = async (id) => {
    const result = await Swal.fire({
      title: "Cancel Appointment?",
      text: "This appointment will be cancelled.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it",
      cancelButtonText: "No",
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      await api.delete(`/appointments/${id}`);

      Swal.fire({
        icon: "success",
        title: "Cancelled",
        text: "Appointment cancelled successfully",
      });

      fetchAppointments();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Failed to cancel appointment",
      });
    }
  };

  if (loading) {
    return <div className="py-20 text-center">Loading appointments...</div>;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">My Appointments</h1>

      {appointments.length === 0 ? (
        <div className="mt-10 rounded-xl bg-white p-10 text-center shadow">
          <p className="text-slate-500">You have no appointments.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {appointments.map((appointment) => (
            <div
              key={appointment._id}
              className="rounded-xl bg-white p-6 shadow-md"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row">
                <div>
                  <h2 className="text-xl font-bold">
                    {appointment.doctorId?.name}
                  </h2>

                  <p className="text-blue-600">
                    {appointment.doctorId?.specialization}
                  </p>

                  <p className="mt-3">
                    Date: <strong>{appointment.appointmentDate}</strong>
                  </p>

                  <p>
                    Time: <strong>{appointment.appointmentTime}</strong>
                  </p>

                  <p>
                    Fee: <strong>৳{appointment.fee}</strong>
                  </p>

                  <p className="mt-2 text-slate-500">
                    Reason: {appointment.reason || "Not provided"}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-3 md:items-end">
                  <span
                    className={`rounded-full px-4 py-2 text-sm font-semibold ${
                      appointment.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : appointment.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {appointment.status}
                  </span>

                  {appointment.status !== "cancelled" && (
                    <button
                      onClick={() => handleCancel(appointment._id)}
                      className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
