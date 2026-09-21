import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import api from "../services/api";

const ManageAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const response = await api.get("/appointments");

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

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/appointments/${id}/status`, {
        status,
      });

      Swal.fire({
        icon: "success",
        title: "Status Updated",
        timer: 1000,
        showConfirmButton: false,
      });

      fetchAppointments();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: error.response?.data?.message || "Something went wrong",
      });
    }
  };

  if (loading) {
    return <div className="py-20 text-center">Loading appointments...</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">Manage Appointments</h1>

      <div className="mt-8 overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[1000px]">
          <thead>
            <tr className="border-b bg-slate-50 text-left">
              <th className="p-4">Patient</th>
              <th className="p-4">Doctor</th>
              <th className="p-4">Date</th>
              <th className="p-4">Time</th>
              <th className="p-4">Fee</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment._id} className="border-b">
                <td className="p-4">
                  <p className="font-semibold">{appointment.patientId?.name}</p>

                  <p className="text-sm text-slate-500">
                    {appointment.patientId?.email}
                  </p>
                </td>

                <td className="p-4">
                  <p className="font-semibold">{appointment.doctorId?.name}</p>

                  <p className="text-sm text-blue-600">
                    {appointment.doctorId?.specialization}
                  </p>
                </td>

                <td className="p-4">{appointment.appointmentDate}</td>

                <td className="p-4">{appointment.appointmentTime}</td>

                <td className="p-4">৳{appointment.fee}</td>

                <td className="p-4">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${
                      appointment.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : appointment.status === "cancelled"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {appointment.status}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex gap-2">
                    {appointment.status !== "confirmed" && (
                      <button
                        onClick={() =>
                          updateStatus(appointment._id, "confirmed")
                        }
                        className="rounded-lg bg-green-600 px-3 py-2 text-sm text-white"
                      >
                        Confirm
                      </button>
                    )}

                    {appointment.status !== "cancelled" && (
                      <button
                        onClick={() =>
                          updateStatus(appointment._id, "cancelled")
                        }
                        className="rounded-lg bg-red-500 px-3 py-2 text-sm text-white"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageAppointments;
