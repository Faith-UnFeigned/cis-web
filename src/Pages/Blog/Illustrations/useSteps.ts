import { useEffect, useState } from "react";
import { useInViewport, useReducedMotion } from "@mantine/hooks";

/**
 * Goes through the steps of an animation, over and over, while it is on screen.
 * `durations` has the time of each step in milliseconds and must not change.
 * Visitors who ask for less motion see `restStep`, until they press play.
 */
export function useSteps(durations: readonly number[], restStep: number) {
  const { ref, inViewport } = useInViewport();
  const prefersStill = useReducedMotion();
  const [choice, setChoice] = useState<"play" | "pause">();
  const [step, setStep] = useState(0);

  const isPlaying = choice ? choice === "play" : !prefersStill;
  const isRunning = isPlaying && inViewport;

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(() => setStep((step + 1) % durations.length), durations[step]);
    return () => window.clearTimeout(timer);
  }, [isRunning, step, durations]);

  return {
    ref,
    step: choice || !prefersStill ? step : restStep,
    isPlaying,
    toggle: () => setChoice(isPlaying ? "pause" : "play"),
  };
}
