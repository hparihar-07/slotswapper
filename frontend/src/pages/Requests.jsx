import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosClient from "../api/axiosClient";

export default function Requests() {
  const queryClient = useQueryClient();
  const { data: requests, isLoading } = useQuery({
    queryKey: ["swap-requests"],
    queryFn: async () => (await axiosClient.get("/swaps/requests")).data,
  });

  const respond = useMutation({
    mutationFn: async ({ id, accept }) =>
      axiosClient.post(`/swaps/response/${id}`, { accept }),
    onSuccess: () => queryClient.invalidateQueries(["swap-requests"]),
  });

  if (isLoading) return <p className="p-6">Loading requests...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Swap Requests</h1>
      {requests?.length ? (
        requests.map((r) => (
          <div
            key={r._id}
            className="p-4 bg-white shadow rounded mb-3 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">
                {r.requesterId.name} ↔ {r.receiverId.name}
              </p>
              <p className="text-sm text-gray-600">{r.status}</p>
            </div>
            {r.status === "PENDING" && (
              <div className="space-x-2">
                <button
                  onClick={() => respond.mutate({ id: r._id, accept: true })}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Accept
                </button>
                <button
                  onClick={() => respond.mutate({ id: r._id, accept: false })}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))
      ) : (
        <p>No swap requests found.</p>
      )}
    </div>
  );
}
