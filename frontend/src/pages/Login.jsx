import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import useAuthStore from "../store/useAuthStore";
import Navbar from "../components/Navbar";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axiosClient.post("/auth/login", { email, password });
      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6 pt-28">
        <div className="max-w-md w-full bg-white p-10 rounded-xl shadow-md">
          <h1 className="text-4xl font-extrabold text-black text-center mb-8">Welcome Back</h1>
          <p className="text-gray-600 text-center mb-6">Log in to manage and swap your slots seamlessly.</p>

          {error && <p className="bg-red-100 text-red-700 text-sm px-4 py-2 rounded mb-4 text-center">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 text-sm mb-2">Email</label>
              <input type="email" className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>

            <div>
              <label className="block text-gray-700 text-sm mb-2">Password</label>
              <input type="password" className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>

            <button type="submit" className="w-full bg-black text-white py-3 font-semibold uppercase tracking-wider rounded-md hover:bg-gray-800 transition">Log In</button>
          </form>

          <p className="mt-8 text-center text-gray-600">Don’t have an account? <Link to="/register" className="text-black font-semibold hover:underline">Register</Link></p>
        </div>
      </div>
    </>
  );
}
