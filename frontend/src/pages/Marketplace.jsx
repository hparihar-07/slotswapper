import { useQuery, useMutation } from "@tanstack/react-query";
import { useState } from "react";
import axiosClient from "../api/axiosClient";
import Navbar from "../components/Navbar";

export default function Marketplace() {
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [mySwappableSlots, setMySwappableSlots] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch available slots from other users
  const {
    data: slots = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["swappable-slots"],
    queryFn: async () => (await axiosClient.get("/swaps/swappable-slots")).data,
  });

  // Fetch user’s own swappable slots (for modal)
  const fetchMySwappableSlots = async () => {
    const res = await axiosClient.get("/events?status=SWAPPABLE");
    setMySwappableSlots(res.data);
  };

  // Mutation for requesting swap
  const requestSwap = useMutation({
    mutationFn: async ({ mySlotId, theirSlotId }) =>
      axiosClient.post("/swaps/request", { mySlotId, theirSlotId }),
    onSuccess: () => {
      setMessage("✅ Swap request sent successfully!");
      setSelectedSlot(null);
    },
    onError: () => {
      setMessage("❌ Failed to send swap request. Try again.");
    },
  });

  const openSwapModal = async (slot) => {
    setSelectedSlot(slot);
    await fetchMySwappableSlots();
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 px-8 py-10 pt-28">
        <header className="flex justify-between items-center mb-12 border-b pb-6 border-gray-200">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Slot Marketplace
          </h1>
        </header>

        {message && (
          <div className="text-center mb-6 py-3 rounded bg-green-100 text-green-700 font-medium">
            {message}
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center h-40 text-gray-600">
            Loading available slots...
          </div>
        ) : isError ? (
          <div className="text-center text-red-600 mt-10">
            Failed to load slots. Please refresh.
          </div>
        ) : slots.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {slots.map((slot) => (
              <div
                key={slot._id}
                className="bg-white p-6 rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition duration-200 flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                    {slot.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4">
                    {slot.description || "No description provided."}
                  </p>
                  <p className="text-gray-700 text-sm font-medium">
                    {new Date(slot.startTime).toLocaleString()} →{" "}
                    {new Date(slot.endTime).toLocaleString()}
                  </p>
                  <p className="text-xs mt-3 text-gray-500">
                    Posted by:{" "}
                    <span className="font-semibold">
                      {slot.user?.name || slot.user?.email || "Unknown"}
                    </span>
                  </p>
                </div>

                <button
                  onClick={() => openSwapModal(slot)}
                  className="mt-6 bg-black text-white py-2 rounded-md text-sm uppercase font-semibold tracking-wide hover:bg-gray-800 transition"
                >
                  Request Swap
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 text-lg mt-20">
            No swappable slots available right now. Check back later!
          </p>
        )}
      </div>

      {/* Swap Modal */}
      {selectedSlot && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md relative">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">
              Offer a Swap for: <span className="text-blue-600">{selectedSlot.title}</span>
            </h2>

            {mySwappableSlots.length ? (
              <div className="space-y-3">
                {mySwappableSlots.map((mySlot) => (
                  <button
                    key={mySlot._id}
                    onClick={() =>
                      requestSwap.mutate({
                        mySlotId: mySlot._id,
                        theirSlotId: selectedSlot._id,
                      })
                    }
                    className="w-full text-left border border-gray-300 rounded-md p-3 hover:bg-gray-100 transition"
                  >
                    <p className="font-medium text-gray-800">{mySlot.title}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(mySlot.startTime).toLocaleString()} →{" "}
                      {new Date(mySlot.endTime).toLocaleString()}
                    </p>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-sm mb-4">
                You don’t have any swappable slots yet.
              </p>
            )}

            <button
              onClick={() => setSelectedSlot(null)}
              className="mt-6 w-full bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
