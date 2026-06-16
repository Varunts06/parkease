import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Intercept all fetch calls to inject x-user-id header for API routes
const originalFetch = window.fetch.bind(window);
window.fetch = (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : (input as Request).url;
  if (url.includes("/api/")) {
    try {
      const user = JSON.parse(localStorage.getItem("parkease_user") || "{}");
      if (user?.id) {
        const headers = new Headers(init?.headers);
        headers.set("x-user-id", String(user.id));
        return originalFetch(input, { ...init, headers });
      }
    } catch {}
  }
  return originalFetch(input, init);
};

createRoot(document.getElementById("root")!).render(<App />);
