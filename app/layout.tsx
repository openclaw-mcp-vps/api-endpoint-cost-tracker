import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Endpoint Cost Tracker – Track Real API Costs Per Endpoint",
  description: "Monitor API usage costs broken down by endpoint, user, and feature. Identify expensive calls and optimize your SaaS spending."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="737fa3dd-7f7a-40db-af8d-b23e6d532677"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
