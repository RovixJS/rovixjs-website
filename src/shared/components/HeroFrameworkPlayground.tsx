import React from "react";
import { FrameworkBenchmarkArena } from "./FrameworkBenchmarkArena.js";

/**
 * Compatibility wrapper retained for design experiments that referenced the
 * earlier playground component. Benchmark content is sourced exclusively from
 * the committed Phase 10 evidence rendered by FrameworkBenchmarkArena.
 */
export function HeroFrameworkPlayground() {
  return <FrameworkBenchmarkArena />;
}
