import React from "react";
import { Outlet } from "react-router";
import { ThemeProvider } from "../theme.js";
import { Navbar } from "../components/Navbar.js";
import { Footer } from "../components/Footer.js";

export function RootLayout() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#090A0D] dark:text-[#EDEDEF] flex flex-col font-sans selection:bg-blue-600/10 selection:text-[#0F172A] dark:selection:bg-blue-500/20 dark:selection:text-blue-400 transition-colors duration-200">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
