
import { Link } from "react-router";
import { useAuth } from "../contex/AuthContext";

const Getuser = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="p-6 text-gray-500">Loading profile...</p>;
  }

  if (!user) {
    return <p className="p-6 text-gray-500">Please login first.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">

        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          My Profile
        </h1>

        <p className="mb-8 text-gray-500">
          View and manage your personal information.
        </p>

        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

          <div className="flex items-center gap-5">
            <img
              src={
                user.image
                  ? `http://localhost:8000/uploads/${user.image}`
                  : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.firstName || "User")}`
              }
              alt="Profile"
              className="h-20 w-20 rounded-full object-cover"
            />

            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                {user.firstName} {user.lastName}
              </h2>

              <p className="text-gray-500">
                {user.email}
              </p>
            </div>
          </div>

          <div className="my-6 border-t border-gray-100" />

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">First Name</p>
              <p className="font-medium text-gray-800">
                {user.firstName}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Last Name</p>
              <p className="font-medium text-gray-800">
                {user.lastName}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-800">
                {user.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium text-gray-800">
                {user.phone || "Not provided"}
              </p>
            </div>
          </div>

          <Link
            to={`/edituser/${user._id}`}
            className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Edit Profile
          </Link>

        </div>
      </div>
    </div>
  );
};

export default Getuser;
