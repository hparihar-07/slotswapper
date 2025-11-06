import { useNavigate } from "react-router-dom";

export default function EventCard({ event, onToggle }) {
  const navigate = useNavigate();
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition flex flex-col justify-between">
      <div>
        <h2 className="text-2xl font-semibold text-black mb-2">{event.title}</h2>
        <p className="text-gray-600 text-sm mb-3">{event.description || "No description provided."}</p>
        <p className="text-gray-700 text-sm font-medium">
          {new Date(event.startTime).toLocaleString()} → {new Date(event.endTime).toLocaleString()}
        </p>
      </div>

      <div className="mt-6 flex justify-between items-center">
        <span className={`text-xs font-bold uppercase tracking-wider ${event.status === "SWAPPABLE" ? "text-yellow-600" : event.status === "SWAP_PENDING" ? "text-blue-600" : "text-gray-600"}`}>
          {event.status}
        </span>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(`/events/${event._id}`)} className="text-sm text-indigo-600 font-semibold">View</button>
          <button onClick={() => onToggle(event._id)} className={`px-4 py-2 rounded-sm text-sm font-semibold uppercase tracking-wide transition ${event.status === "SWAPPABLE" ? "bg-yellow-400 hover:bg-yellow-500 text-black" : "bg-gray-200 hover:bg-gray-300 text-gray-800"}`}>
            Toggle
          </button>
        </div>
      </div>
    </div>
  );
}
