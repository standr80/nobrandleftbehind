"use client";

import { useEffect } from "react";
import { requestPersistentStorage } from "@/lib/repeatafterme/persistence";

/** Mount-once device setup, rendered from app/repeatafterme/layout.tsx so it runs on
 *  every route in the app rather than only the drill page. Two jobs, both "ask the
 *  browser for something and carry on regardless": register the offline service
 *  worker, and ask for the storage grant that stops the browser quietly evicting the
 *  learner's decks and sync key (see lib/repeatafterme/persistence.ts). */
export default function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/repeatafterme/sw.js", { scope: "/repeatafterme/" }).catch(() => {
        // best-effort — a failed SW registration shouldn't block the app
      });
    }
    // Deliberately not awaited and not surfaced here: the Save & Sync panel reads the
    // resulting state back with getPersistState() and reports it there, where the
    // learner is already being told what is and isn't safe.
    void requestPersistentStorage();
  }, []);
  return null;
}
