import { useState } from "react";
import axiosClient from "../api/axiosClient";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function CreateEvent() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [status, setStatus] = useState("BUSY");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post("/events", { title, description, startTime, endTime, status });
      navigate("/dashboard");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to create event");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 px-8 py-10 pt-28">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-6">Create Event</h2>

          {error && <p className="bg-red-100 text-red-700 px-3 py-2 rounded mb-4">{error}</p>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full border p-3 rounded" />
            </div>

            <div>
              <label className="block text-sm mb-1">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full border p-3 rounded" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Start Time</label>
                <input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} required className="w-full border p-3 rounded" />
              </div>
              <div>
                <label className="block text-sm mb-1">End Time</label>
                <input type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} required className="w-full border p-3 rounded" />
              </div>
            </div>

            <div>
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={status === "SWAPPABLE"} onChange={(e) => setStatus(e.target.checked ? "SWAPPABLE" : "BUSY")} />
                <span className="text-sm">Mark as swappable</span>
              </label>
            </div>

            <div className="flex justify-end gap-3">
              <button onClick={() => navigate(-1)} type="button" className="px-4 py-2 rounded border">Cancel</button>
              <button type="submit" className="px-6 py-2 bg-black text-white rounded">Create</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
