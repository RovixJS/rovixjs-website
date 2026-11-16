import React from "react";
import { Outlet } from "react-router";
import { Navbar } from "../components/Navbar.js";
import { Footer } from "../components/Footer.js";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
