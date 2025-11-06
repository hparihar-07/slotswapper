import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosClient from "../api/axiosClient";
import Navbar from "../components/Navbar";

export default function SwapRequests() {
  const queryClient = useQueryClient();

  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["swap-requests"],
    queryFn: async () => (await axiosClient.get("/swaps")).data,
  });

  const respond = useMutation({
    mutationFn: async ({ id, accept }) => axiosClient.post(`/swaps/response/${id}`, { accept }),
    onSuccess: () => queryClient.invalidateQueries(["swap-requests"]),
  });

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 px-8 py-10 pt-28">
        <header className="flex justify-between items-center mb-12 border-b pb-6 border-gray-200">
          <h1 className="text-4xl font-extrabold text-black tracking-tight">Swap Requests</h1>
        </header>

        {isLoading ? (
          <div className="flex justify-center items-center h-40">Loading requests...</div>
        ) : requests.length ? (
          <div className="space-y-6">
            {requests.map((r) => (
              <div key={r._id} className="bg-white p-6 rounded-lg shadow flex justify-between items-center">
                <div>
                  <p className="font-semibold">{r.requesterId?.name || r.requesterId?.email} → {r.receiverId?.name || r.receiverId?.email}</p>
                  <p className="text-sm text-gray-600">Status: {r.status}</p>
                </div>

                {r.status === "PENDING" && (
                  <div className="flex gap-3">
                    <button onClick={() => respond.mutate({ id: r._id, accept: true })} className="bg-green-500 text-white px-4 py-2 rounded">Accept</button>
                    <button onClick={() => respond.mutate({ id: r._id, accept: false })} className="bg-red-500 text-white px-4 py-2 rounded">Reject</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600 text-lg mt-20">No swap requests found.</p>
        )}
      </div>
    </>
  );
}
