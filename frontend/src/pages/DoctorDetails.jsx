import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const DoctorDetails = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const { user } = useAuth();

  const [doctor, setDoctor] = useState(null);

  const [date, setDate] = useState("");

  const [time, setTime] = useState("");

  const [reason, setReason] = useState("");

  const [bookedSlots, setBookedSlots] = useState([]);

  const [loading, setLoading] = useState(true);

  const slots = ["05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM"];

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await api.get(`/doctors/${id}`);

        setDoctor(response.data);
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Failed to load doctor",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  useEffect(() => {
    const fetchBookedSlots = async () => {
      if (!date) {
        setBookedSlots([]);
        return;
      }

      try {
        const response = await api.get(
          `/appointments/available/${id}?date=${date}`,
        );

        setBookedSlots(response.data.bookedSlots);
      } catch (error) {
        // This endpoint will be added in the next backend improvement.
        setBookedSlots([]);
      }
    };

    fetchBookedSlots();
  }, [id, date]);

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!user) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login before booking an appointment.",
      });

      navigate("/login");

      return;
    }

    if (user.role !== "patient") {
      Swal.fire({
        icon: "warning",
        title: "Patient Account Required",
        text: "Only patients can book appointments.",
      });

      return;
    }

    try {
      const response = await api.post("/appointments", {
        doctorId: id,
        appointmentDate: date,
        appointmentTime: time,
        reason,
      });

      const serialNumber = response.data.appointment?.serialNumber;

      Swal.fire({
        icon: "success",
        title: "Appointment Booked",
        text: serialNumber
          ? `Your serial number is ${serialNumber}`
          : response.data.message,
      });

      navigate("/my-appointments");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Booking Failed",
        text: error.response?.data?.message || "Failed to book appointment",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!doctor) {
    return <div className="py-20 text-center">Doctor not found</div>;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <img
            src={doctor.image || "https://via.placeholder.com/600x500"}
            alt={doctor.name}
            className="h-[450px] w-full rounded-xl object-cover shadow"
          />
        </div>

        <div>
          <p className="font-semibold text-blue-600">{doctor.specialization}</p>

          <h1 className="mt-2 text-4xl font-bold">{doctor.name}</h1>

          <p className="mt-4 text-slate-600">{doctor.qualification}</p>

          <p className="mt-3">
            Experience: <strong>{doctor.experience} years</strong>
          </p>

          <p className="mt-3">
            Consultation Fee: <strong>৳{doctor.fee}</strong>
          </p>

          <p className="mt-4 text-slate-600">{doctor.description}</p>

          <p className="mt-5">
            <strong>Chamber:</strong> {doctor.chamber}
          </p>

          <p className="mt-3">
            <strong>Available Days:</strong> {doctor.availableDays?.join(", ")}
          </p>

          <p className="mt-3">
            <strong>Available Time:</strong> {doctor.availableTime}
          </p>

          <div className="mt-8 rounded-xl bg-slate-50 p-6">
            <h2 className="text-2xl font-bold">Book Appointment</h2>

            <form onSubmit={handleBooking} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block font-medium">
                  Appointment Date
                </label>

                <input
                  type="date"
                  value={date}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full rounded-lg border bg-white px-4 py-3"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">Select Time</label>

                <div className="grid grid-cols-2 gap-2">
                  {slots.map((slot) => {
                    const isBooked = bookedSlots.includes(slot);

                    return (
                      <button
                        type="button"
                        key={slot}
                        disabled={isBooked}
                        onClick={() => setTime(slot)}
                        className={`rounded-lg border px-3 py-2 ${
                          isBooked
                            ? "cursor-not-allowed bg-red-100 text-red-500"
                            : time === slot
                              ? "bg-blue-600 text-white"
                              : "bg-white hover:bg-blue-50"
                        }`}
                      >
                        {slot}
                        {isBooked && " - Booked"}
                      </button>
                    );
                  })}
                </div>
              </div>

              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Reason for appointment"
                rows="4"
                className="w-full rounded-lg border bg-white px-4 py-3"
              />

              <button
                type="submit"
                disabled={!date || !time}
                className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Book Appointment
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;
