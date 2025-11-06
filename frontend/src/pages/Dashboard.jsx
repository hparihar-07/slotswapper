import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosClient from "../api/axiosClient";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: events = [], isLoading } = useQuery({
    queryKey: ["my-events"],
    queryFn: async () => (await axiosClient.get("/events")).data,
  });

  const toggleMutation = useMutation({
    mutationFn: async (id) => axiosClient.patch(`/events/${id}/toggle-swappable`),
    onSuccess: () => queryClient.invalidateQueries(["my-events"]),
  });

  if (isLoading)
    return (
      <>
        <Navbar />
        <div className="pt-32 flex flex-col items-center justify-center min-h-screen bg-gray-50">
          <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600 font-medium">Loading your schedule...</p>
        </div>
      </>
    );

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 px-6 py-10 pt-28">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-12 border-b pb-6 border-gray-200">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">My Schedule</h1>
            <p className="text-gray-500 text-sm mt-1">
              Manage, view, and swap your upcoming events.
            </p>
          </div>

          <button
            onClick={() => navigate("/create-event")}
            className="mt-4 sm:mt-0 bg-indigo-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-indigo-700 transition"
          >
            + Add Event
          </button>
        </header>

        <section>
          {events.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((ev) => (
                <EventCard
                  key={ev._id}
                  event={ev}
                  onToggle={(id) => toggleMutation.mutate(id)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center mt-20">
              <img
                src="https://illustrations.popsy.co/gray/lost.svg"
                alt="No events"
                className="w-48 mb-6 opacity-80"
              />
              <p className="text-gray-600 text-lg mb-3">
                You don’t have any events yet.
              </p>
              <button
                onClick={() => navigate("/create-event")}
                className="text-indigo-600 font-medium hover:underline"
              >
                Create one now
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
