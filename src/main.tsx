import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";

const root = document.getElementById("root")!;
if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  // Vite serves an empty HTML shell during development.
  createRoot(root).render(<App />);
}
