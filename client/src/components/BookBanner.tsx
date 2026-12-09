import { useState } from "react";
import { X } from "lucide-react";
import { useLocation } from "wouter";

const BOOK_PURCHASE_URL = "https://www.amazon.com/dp/B0HCMVK5ZN";
const DISMISSED_KEY = "btb-book-announcement-dismissed";

export function BookBanner() {
  const [location] = useLocation();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISSED_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (location === "/" || dismissed) return null;

  function dismiss() {
    setDismissed(true);
    try {
      sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      /* The current view still dismisses the banner without storage. */
    }
  }

  return (
    <section
      aria-label="Book announcement"
      className="no-print border-b border-[#8CFF00]/30 bg-[#0b0b0b] text-white"
    >
      <div className="container relative flex min-h-12 flex-wrap items-center justify-center gap-x-3 gap-y-0 px-12 py-1 text-center sm:px-14">
        <span className="meta shrink-0 bg-[#8CFF00] px-2 py-1 text-[0.52rem] font-bold tracking-[0.14em] text-black">
          BTB BOOK
        </span>
        <p className="text-xs leading-snug text-white/85 sm:text-sm">
          BTB: The Foundation of Fitness and Health
        </p>
        <a
          href={BOOK_PURCHASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="meta shrink-0 text-[0.6rem] font-bold text-[#8CFF00] transition-colors hover:text-white"
        >
          Get Your Copy →
        </a>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss book announcement"
          className="absolute right-3 inline-flex h-11 w-11 items-center justify-center text-white/70 transition-colors hover:bg-white/10 hover:text-[#8CFF00] sm:right-4"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
