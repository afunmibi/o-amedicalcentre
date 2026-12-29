import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const SKIP_PREFIXES = ["/dashboard", "/login"];

export default function useTracking() {
  const { pathname } = useLocation();
  const seen = useRef(new Set());

  useEffect(() => {
    if (SKIP_PREFIXES.some((p) => pathname.startsWith(p))) return;

    if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") return;

    if (seen.current.has(pathname)) return;
    seen.current.add(pathname);

    let entryReferrer = sessionStorage.getItem("entryReferrer");
    if (entryReferrer === null) {
      entryReferrer = document.referrer || "";
      sessionStorage.setItem("entryReferrer", entryReferrer);
    }

    const payload = JSON.stringify({
      page: pathname,
      referrer: entryReferrer || null,
    });

    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(
          "/api/track",
          new Blob([payload], { type: "application/json" })
        );
      } else {
        fetch("/api/track", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        });
      }
    } catch {
      /* fire and forget */
    }
  }, [pathname]);
}