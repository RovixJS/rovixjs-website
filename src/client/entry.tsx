import "./styles.css";
import React, { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { routes } from "../shared/routes.js";

declare global {
  interface Window {
    __staticRouterHydrationData?: unknown;
  }
}

const hydrationData = window.__staticRouterHydrationData as Parameters<typeof createBrowserRouter>[1] extends { hydrationData?: infer H } ? H : never;

const router = createBrowserRouter(routes, {
  hydrationData,
});

const root = document.getElementById("root");
if (root) {
  hydrateRoot(
    root,
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
}
