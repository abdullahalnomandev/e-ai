/** Run work after first paint / when the browser is idle (keeps LCP/TBT healthier). */
export function scheduleIdleWork(work: () => void, timeoutMs = 2800) {
  if (typeof window === "undefined") return;
  const run = () => work();
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(run, { timeout: timeoutMs });
  } else {
    setTimeout(run, Math.min(1200, timeoutMs));
  }
}
