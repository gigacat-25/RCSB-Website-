/** Small shared pieces of the Swarna interaction system (see DESIGN.md). */

const WORKER_MEDIA = "https://rcsb-api-worker.impact1-iceas.workers.dev/media/";

/** Rewrites legacy media hosts to the worker media proxy. */
export function fixImageUrl(url: string | null | undefined, fallback = "/images/placeholder.jpg") {
  if (!url) return fallback;
  if (url.includes("rotaractswarnabengaluru.in/media/")) {
    return WORKER_MEDIA + url.split("rotaractswarnabengaluru.in/media/").pop();
  }
  if (url.includes("media.rcsb.in/")) {
    return WORKER_MEDIA + url.split("media.rcsb.in/").pop();
  }
  return url;
}

/** Label that rolls up on hover/focus of its parent link or button. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/** Arrow chip that turns like a dial hand when its `.group` parent is hovered. */
export function Hand({ className = "" }: { className?: string }) {
  return (
    <span className={`hand ${className}`} aria-hidden="true">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </span>
  );
}

export const MONTHS_ROTARY = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];

/** The Rotary year runs July to June. Returns e.g. { start: 2026, label: "2026-27" }. */
export function rotaryYear(d = new Date()) {
  const start = d.getMonth() >= 6 ? d.getFullYear() : d.getFullYear() - 1;
  return { start, label: `${start}-${String(start + 1).slice(2)}` };
}

/** Month slot (0 = July ... 11 = June) of a date inside the Rotary year. */
export function rotarySlot(d: Date) {
  return (d.getMonth() + 6) % 12;
}

export function parseEventDate(p: { event_date?: string | null; created_at?: string | null }) {
  const raw = p.event_date || p.created_at;
  if (!raw) return null;
  const d = new Date(raw);
  return isNaN(d.getTime()) ? null : d;
}
