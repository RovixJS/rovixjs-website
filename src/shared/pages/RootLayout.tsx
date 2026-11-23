import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { ThemeProvider } from "../theme.js";
import { Navbar } from "../components/Navbar.js";
import { Footer } from "../components/Footer.js";

export function RootLayout() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        if (typeof window.scrollTo === "function" && typeof window.matchMedia === "function") {
          window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        }
      } catch {
        // Safe fallback
      }
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
    }
  }, [location.pathname]);
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white text-[#181A1F] dark:bg-[#181A1F] dark:text-[#F5F2ED] flex flex-col font-sans selection:bg-[#D95D39]/15 selection:text-[#D95D39] dark:selection:bg-[#D95D39]/30 dark:selection:text-[#F5F2ED] transition-colors duration-200">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
