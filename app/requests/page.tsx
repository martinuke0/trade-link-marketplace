"use client";

import { useEffect, useState } from "react";

export default function RequestsPage() {
  const [requests, setRequests] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("requests") || "[]");
    setRequests(data.reverse());
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Incoming Leads</h1>
      {requests.length === 0 ? (
        <p className="text-gray-500">No requests yet. Submit one from the home page.</p>
      ) : (
        <div className="space-y-3">
          {requests.map((r) => (
            <div key={r.id} className="bg-white border rounded-lg p-4">
              <div className="flex justify-between">
                <span className="font-medium capitalize">{r.service}</span>
                <span className="text-sm text-gray-500">ZIP {r.zip}</span>
              </div>
              <p className="mt-1 text-sm">{r.description}</p>
              <p className="mt-2 text-sm text-gray-600">
                {r.name} · {r.phone}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(r.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
