"use client";

import { useRealtime } from "@/lib/useWebSocket";
import { createContext, useContext, type ReactNode } from "react";

type RealtimeValue = ReturnType<typeof useRealtime>;

const RealtimeContext = createContext<RealtimeValue | null>(null); //a context object (a channel or container)

/** Single shared WebSocket connection for the whole page. */
export function RealtimeProvider({ children }: { children: ReactNode }) {
  const value = useRealtime();
  return (
    <RealtimeContext.Provider value={value}>{children}</RealtimeContext.Provider> //a componnent that puts a value into the channel.
  );
}

export function useRealtimeContext() {
  const ctx = useContext(RealtimeContext); //reads the context value from the nearest provider above in the tree
  if (!ctx) {
    throw new Error("useRealtimeContext must be used within <RealtimeProvider>");
  }
  return ctx;
}
