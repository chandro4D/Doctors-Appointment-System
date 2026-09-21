import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <p className="mt-2 text-slate-500">Manage doctors and appointments.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Link
          to="/admin/doctors"
          className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
        >
          <h2 className="text-2xl font-bold">Manage Doctors</h2>

          <p className="mt-2 text-slate-500">Add, update and delete doctors.</p>
        </Link>

        <Link
          to="/admin/appointments"
          className="rounded-xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
        >
          <h2 className="text-2xl font-bold">Manage Appointments</h2>

          <p className="mt-2 text-slate-500">
            View, confirm and cancel appointments.
          </p>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
