import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import App from "./App";
import "./index.css";

// Click tracking for GoatCounter: any element with data-track="name" is counted as an event.
// One page-wide listener, so it also works for elements React renders after count.js loads.
type GoatCounter = { count?: (o: { path: string; title?: string; event?: boolean }) => void };
document.addEventListener("click", (e) => {
  const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
  const gc = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
  if (!el || !gc?.count) return;
  gc.count({ path: el.dataset.track!, title: el.dataset.trackTitle || el.dataset.track, event: true });
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>
);
