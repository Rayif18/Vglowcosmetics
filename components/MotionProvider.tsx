"use client";

import { MotionConfig } from "framer-motion";

/** Turns animations down automatically for visitors who set "reduce motion" in their OS. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
