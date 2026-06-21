import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    full_name: "",
    phone: "",
    address: "",
    skill: "tech_support",
    availability: "weekends",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Submitting:", form);

    try {
      await register(form);

      alert("Registration Successful");

      setForm({
        username: "",
        email: "",
        password: "",
        full_name: "",
        phone: "",
        address: "",
        skill: "tech_support",
        availability: "weekends",
      });
    } catch (err) {
      console.error("Registration Error:", err.response?.data);
      alert(
        JSON.stringify(err.response?.data || "Registration Failed")
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6">
          Volunteer Registration
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            value={form.full_name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <textarea
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          />

          <select
            name="skill"
            value={form.skill}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="teaching">Teaching</option>
            <option value="medical">Medical</option>
            <option value="event_management">Event Management</option>
            <option value="tech_support">Tech Support</option>
            <option value="fundraising">Fundraising</option>
            <option value="other">Other</option>
          </select>

          <select
            name="availability"
            value={form.availability}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="weekdays">Weekdays</option>
            <option value="weekends">Weekends</option>
            <option value="both">Both</option>
          </select>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}