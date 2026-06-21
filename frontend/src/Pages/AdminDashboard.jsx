import { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminDashboard() {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchVolunteers = async () => {
    try {
      const res = await api.get("/admin/volunteers/");
      setVolunteers(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/admin/volunteers/${id}/status/`, {
        status,
      });

      fetchVolunteers();
    } catch (err) {
      console.log(err);
      alert("Failed to update status");
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-10 text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid gap-6">
        {volunteers.map((volunteer) => (
          <div
            key={volunteer.id}
            className="bg-white shadow-md rounded-xl p-6 border"
          >
            <div className="grid md:grid-cols-3 gap-4">

              <div>
                <h3 className="font-semibold">Name</h3>
                <p>{volunteer.full_name}</p>
              </div>

              <div>
                <h3 className="font-semibold">Email</h3>
                <p>{volunteer.email}</p>
              </div>

              <div>
                <h3 className="font-semibold">Phone</h3>
                <p>{volunteer.phone}</p>
              </div>

              <div>
                <h3 className="font-semibold">Skill</h3>
                <p>{volunteer.skill}</p>
              </div>

              <div>
                <h3 className="font-semibold">Availability</h3>
                <p>{volunteer.availability}</p>
              </div>

              <div>
                <h3 className="font-semibold">Status</h3>
                <p className="font-medium">
                  {volunteer.status}
                </p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() =>
                  updateStatus(volunteer.id, "approved")
                }
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                Approve
              </button>

              <button
                onClick={() =>
                  updateStatus(volunteer.id, "rejected")
                }
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}