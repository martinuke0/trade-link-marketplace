import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TradeLink | Local Home Services",
  description: "Find trusted HVAC, plumbing, and electrical pros in your area.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-white border-b">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-700">TradeLink</h1>
            <nav className="space-x-4 text-sm">
              <a href="/" className="hover:text-blue-600">Request</a>
              <a href="/contractors" className="hover:text-blue-600">Contractors</a>
              <a href="/requests" className="hover:text-blue-600">Leads</a>
            </nav>
          </div>
        </header>
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
