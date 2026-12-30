"use client";

import { useState } from "react";
import { Wrench, Droplets, Zap, DoorOpen } from "lucide-react";

const services = [
  { id: "hvac", name: "HVAC / AC", icon: Wrench },
  { id: "plumbing", name: "Plumbing", icon: Droplets },
  { id: "electrical", name: "Electrical", icon: Zap },
  { id: "garage", name: "Garage Door", icon: DoorOpen },
];

export default function Home() {
  const [form, setForm] = useState({
    service: "hvac",
    zip: "",
    description: "",
    name: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const requests = JSON.parse(localStorage.getItem("requests") || "[]");
    requests.push({ ...form, id: Date.now(), createdAt: new Date().toISOString() });
    localStorage.setItem("requests", JSON.stringify(requests));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-semibold mb-2">Request received</h2>
        <p className="text-gray-600 mb-6">We'll match you with local pros shortly.</p>
        <a href="/requests" className="text-blue-600 underline">View all leads</a>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Need a pro fast?</h1>
        <p className="text-gray-600">HVAC, plumbing, electrical, and garage door service in high-demand areas.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border p-6 space-y-4 max-w-lg">
        <div>
          <label className="block text-sm font-medium mb-2">Service</label>
          <div className="grid grid-cols-2 gap-2">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setForm({ ...form, service: s.id })}
                  className={`flex items-center gap-2 p-3 border rounded-lg text-left ${
                    form.service === s.id ? "border-blue-500 bg-blue-50" : "border-gray-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{s.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">ZIP Code</label>
          <input
            required
            value={form.zip}
            onChange={(e) => setForm({ ...form, zip: e.target.value })}
            className="w-full border rounded-lg px-3 py-2"
            placeholder="48201"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">What's going on?</label>
          <textarea
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 h-24"
            placeholder="AC not cooling, leak under sink..."
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium mb-1">Your name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border rounded-lg px-3 py-2"
              placeholder="(555) 123-4567"
            />
          </div>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700">
          Get matched
        </button>
      </form>
    </div>
  );
}
