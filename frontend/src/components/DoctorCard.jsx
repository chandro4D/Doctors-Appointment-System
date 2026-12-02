import { Link } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  const fallbackImage = "https://placehold.co/600x600?text=Doctor";

  return (
    <div className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Doctor Image */}
      <div className="h-60 w-full overflow-hidden bg-slate-100">
        <img
          src={doctor.image || fallbackImage}
          alt={doctor.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = fallbackImage;
          }}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Doctor Information */}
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
          className="mt-4 block rounded-lg bg-blue-600 py-2 text-center text-white transition hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;
