import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <div className="rounded-xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold">My Profile</h1>

        <div className="mt-8 space-y-5">
          <div>
            <p className="text-sm text-slate-500">Name</p>

            <p className="text-lg font-semibold">{user?.name}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Email</p>

            <p className="text-lg font-semibold">{user?.email}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Role</p>

            <p className="text-lg font-semibold capitalize">{user?.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
