import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="text-center mt-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="bg-white shadow-lg rounded-lg p-6">

        <h1 className="text-3xl font-bold mb-6">
          Volunteer Dashboard
        </h1>
        <p>Admin Status: {String(user?.is_staff)}</p>

        <div className="grid md:grid-cols-2 gap-4">

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Full Name</h3>
            <p>{user.full_name}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Email</h3>
            <p>{user.email}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Phone</h3>
            <p>{user.phone}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Skill</h3>
            <p>{user.skill}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Availability</h3>
            <p>{user.availability}</p>
          </div>

          <div className="border p-4 rounded">
            <h3 className="font-semibold">Status</h3>

            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded">
              {user.status}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}