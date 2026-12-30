const contractors = [
  {
    name: "Mike's HVAC",
    services: ["hvac"],
    area: "Detroit metro",
    rating: 4.8,
    jobs: 140,
    phone: "(313) 555-0101",
  },
  {
    name: "Reliable Plumbing Co",
    services: ["plumbing"],
    area: "Phoenix & suburbs",
    rating: 4.9,
    jobs: 210,
    phone: "(602) 555-0199",
  },
  {
    name: "Sparks Electric",
    services: ["electrical"],
    area: "Philadelphia area",
    rating: 4.7,
    jobs: 95,
    phone: "(215) 555-0142",
  },
  {
    name: "Quick Garage Doors",
    services: ["garage"],
    area: "Las Vegas",
    rating: 4.6,
    jobs: 78,
    phone: "(702) 555-0177",
  },
];

export default function ContractorsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Local Contractors</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {contractors.map((c) => (
          <div key={c.name} className="bg-white border rounded-xl p-5">
            <div className="flex justify-between items-start">
              <h2 className="font-semibold text-lg">{c.name}</h2>
              <span className="text-sm bg-green-100 text-green-800 px-2 py-0.5 rounded">{c.rating} ★</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">{c.area}</p>
            <p className="text-sm mt-2 capitalize">{c.services.join(", ")}</p>
            <p className="text-sm text-gray-600 mt-2">{c.jobs} jobs completed</p>
            <p className="mt-3 font-medium">{c.phone}</p>
          </div>
        ))}
      </div>
      <p className="text-sm text-gray-500 mt-6">
        These are example contractors. In production, load from your database and filter by zip/service.
      </p>
    </div>
  );
}
