import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import api from "../services/api";
import DoctorCard from "../components/DoctorCard";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);

  const [search, setSearch] = useState("");

  const [specialization, setSpecialization] = useState("All");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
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
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const specializations = [
    "All",
    ...new Set(doctors.map((doctor) => doctor.specialization)),
  ];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesSpecialization =
      specialization === "All" || doctor.specialization === specialization;

    return matchesSearch && matchesSpecialization;
  });

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg">Loading doctors...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Find a Doctor</h1>

        <p className="mt-2 text-slate-500">
          Search and choose the right doctor for your needs.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search doctor by name..."
          className="rounded-lg border bg-white px-4 py-3 outline-none focus:border-blue-500"
        />

        <select
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
          className="rounded-lg border bg-white px-4 py-3 outline-none"
        >
          {specializations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {filteredDoctors.length === 0 ? (
        <div className="mt-12 text-center">
          <p className="text-slate-500">No doctors found.</p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor._id} doctor={doctor} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Doctors;
