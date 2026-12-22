"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

// Returns false during server render and the first client (hydration) render, then true once
// mounted. Built on useSyncExternalStore so there is no setState-in-effect and no hydration
// mismatch. Components use it to apply the hidden/animated reveal state only after mount — so if
// hydration never happens, the element keeps its visible (unmounted) state.
export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
