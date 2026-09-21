import { Link } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <img
        src={doctor.image || "https://via.placeholder.com/500x400"}
        alt={doctor.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-bold text-slate-800">{doctor.name}</h3>

        <p className="mt-1 font-medium text-blue-600">
          {doctor.specialization}
        </p>

        <p className="mt-2 text-sm text-slate-500">{doctor.qualification}</p>

        <p className="mt-2 text-sm text-slate-600">
          Experience: {doctor.experience} years
        </p>

        <p className="mt-2 font-semibold">Consultation Fee: ৳{doctor.fee}</p>

        <Link
          to={`/doctors/${doctor._id}`}
          className="mt-4 block rounded-lg bg-blue-600 py-2 text-center text-white hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;
