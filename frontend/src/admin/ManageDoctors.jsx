import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import api from "../services/api";

const emptyForm = {
  name: "",
  specialization: "",
  qualification: "",
  experience: "",
  fee: "",
  image: "",
  description: "",
  chamber: "",
  availableDays: "",
  availableTime: "",
};

const ManageDoctors = () => {
  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState(emptyForm);

  const [editingId, setEditingId] = useState(null);

  const fetchDoctors = async () => {
    try {
      const response = await api.get("/doctors");

      setDoctors(response.data);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to load doctors",
      });
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const doctorData = {
      ...formData,
      experience: Number(formData.experience),
      fee: Number(formData.fee),
      availableDays: formData.availableDays
        .split(",")
        .map((day) => day.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await api.put(`/doctors/${editingId}`, doctorData);

        Swal.fire({
          icon: "success",
          title: "Doctor Updated",
          timer: 1200,
          showConfirmButton: false,
        });
      } else {
        await api.post("/doctors", doctorData);

        Swal.fire({
          icon: "success",
          title: "Doctor Added",
          timer: 1200,
          showConfirmButton: false,
        });
      }

      setFormData(emptyForm);
      setEditingId(null);

      fetchDoctors();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Operation Failed",
        text: error.response?.data?.message || "Something went wrong",
      });
    }
  };

  const handleEdit = (doctor) => {
    setEditingId(doctor._id);

    setFormData({
      name: doctor.name,
      specialization: doctor.specialization,
      qualification: doctor.qualification,
      experience: doctor.experience,
      fee: doctor.fee,
      image: doctor.image || "",
      description: doctor.description || "",
      chamber: doctor.chamber || "",
      availableDays: doctor.availableDays?.join(", ") || "",
      availableTime: doctor.availableTime || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Doctor?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    });

    if (!result.isConfirmed) {
      return;
    }

    try {
      await api.delete(`/doctors/${id}`);

      Swal.fire({
        icon: "success",
        title: "Doctor Deleted",
        timer: 1200,
        showConfirmButton: false,
      });

      fetchDoctors();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Delete Failed",
        text: error.response?.data?.message || "Something went wrong",
      });
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">Manage Doctors</h1>

      <div className="mt-8 rounded-xl bg-white p-6 shadow">
        <h2 className="text-2xl font-bold">
          {editingId ? "Update Doctor" : "Add Doctor"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4 md:grid-cols-2"
        >
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="Doctor name"
            className="rounded-lg border px-4 py-3"
          />

          <input
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            required
            placeholder="Specialization"
            className="rounded-lg border px-4 py-3"
          />

          <input
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            required
            placeholder="Qualification"
            className="rounded-lg border px-4 py-3"
          />

          <input
            name="experience"
            type="number"
            value={formData.experience}
            onChange={handleChange}
            required
            placeholder="Experience"
            className="rounded-lg border px-4 py-3"
          />

          <input
            name="fee"
            type="number"
            value={formData.fee}
            onChange={handleChange}
            required
            placeholder="Consultation fee"
            className="rounded-lg border px-4 py-3"
          />

          <input
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Image URL"
            className="rounded-lg border px-4 py-3"
          />

          <input
            name="chamber"
            value={formData.chamber}
            onChange={handleChange}
            placeholder="Chamber"
            className="rounded-lg border px-4 py-3"
          />

          <input
            name="availableTime"
            value={formData.availableTime}
            onChange={handleChange}
            placeholder="Available time e.g. 5 PM - 8 PM"
            className="rounded-lg border px-4 py-3"
          />

          <input
            name="availableDays"
            value={formData.availableDays}
            onChange={handleChange}
            placeholder="Saturday, Monday, Wednesday"
            className="rounded-lg border px-4 py-3"
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            rows="4"
            className="rounded-lg border px-4 py-3 md:col-span-2"
          />

          <div className="flex gap-3 md:col-span-2">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              {editingId ? "Update Doctor" : "Add Doctor"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setFormData(emptyForm);
                }}
                className="rounded-lg bg-slate-200 px-6 py-3 font-semibold"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="mt-10 overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[800px]">
          <thead>
            <tr className="border-b bg-slate-50 text-left">
              <th className="p-4">Doctor</th>
              <th className="p-4">Specialization</th>
              <th className="p-4">Experience</th>
              <th className="p-4">Fee</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doctor) => (
              <tr key={doctor._id} className="border-b">
                <td className="p-4">{doctor.name}</td>

                <td className="p-4">{doctor.specialization}</td>

                <td className="p-4">{doctor.experience} years</td>

                <td className="p-4">৳{doctor.fee}</td>

                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(doctor)}
                      className="rounded-lg bg-yellow-500 px-3 py-2 text-white"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(doctor._id)}
                      className="rounded-lg bg-red-500 px-3 py-2 text-white"
                    >
                      Delete
                    </button>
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

export default ManageDoctors;
