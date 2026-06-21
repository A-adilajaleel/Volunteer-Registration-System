import { useEffect, useState } from "react";
import api from "../services/api";

export default function Reports() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchReport = async () => {
    try {
      const res = await api.get("/admin/reports/summary/");
      setData(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  if (loading) {
    return <div className="text-center mt-10 text-xl">Loading...</div>;
  }

  if (!data) {
    return <div className="text-center mt-10 text-xl">No data available</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">Volunteer Reports</h1>

      {/* Total count */}
      <div className="bg-blue-600 text-white rounded-xl p-6 mb-8 text-center">
        <h2 className="text-lg">Total Volunteers</h2>
        <p className="text-5xl font-bold">{data.total_volunteers}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* By status */}
        <div className="bg-white shadow-md rounded-xl p-5 border">
          <h3 className="font-semibold text-lg mb-4">By Status</h3>
          {data.by_status.map((item) => (
            <div key={item.status} className="flex justify-between border-b py-2">
              <span className="capitalize">{item.status}</span>
              <span className="font-bold">{item.count}</span>
            </div>
          ))}
        </div>

        {/* By skill */}
        <div className="bg-white shadow-md rounded-xl p-5 border">
          <h3 className="font-semibold text-lg mb-4">By Skill</h3>
          {data.by_skill.map((item) => (
            <div key={item.skill} className="flex justify-between border-b py-2">
              <span className="capitalize">{item.skill.replace("_", " ")}</span>
              <span className="font-bold">{item.count}</span>
            </div>
          ))}
        </div>

        {/* By availability */}
        <div className="bg-white shadow-md rounded-xl p-5 border">
          <h3 className="font-semibold text-lg mb-4">By Availability</h3>
          {data.by_availability.map((item) => (
            <div key={item.availability} className="flex justify-between border-b py-2">
              <span className="capitalize">{item.availability}</span>
              <span className="font-bold">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}