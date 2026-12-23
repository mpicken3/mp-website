export type ExperiencePhase = "ROOM" | "APPROACH" | "FOCUSED" | "RETREAT";
export type ExperienceState = { phase: ExperiencePhase; revision: number };
export type ExperienceEvent =
  | { type: "ENTER" | "EXIT" | "RESET" }
  | { type: "ARRIVED"; revision: number };

export function createExperienceState(): ExperienceState {
  return { phase: "ROOM", revision: 0 };
}

// Pure lifecycle; camera rendering and motion preferences do not own semantics.
export function experienceReducer(state: ExperienceState, event: ExperienceEvent): ExperienceState {
  let phase = state.phase;
  if (event.type === "RESET") {
    return { phase: "ROOM", revision: state.revision + 1 };
  }
  if (event.type === "ENTER" && phase === "ROOM") phase = "APPROACH";
  if (event.type === "EXIT" && (phase === "APPROACH" || phase === "FOCUSED")) phase = "RETREAT";
  if (event.type === "ARRIVED" && event.revision === state.revision) {
    if (phase === "APPROACH") phase = "FOCUSED";
    else if (phase === "RETREAT") phase = "ROOM";
  }
  return phase === state.phase ? state : { phase, revision: state.revision + 1 };
}

export function transitionProgress(elapsedSeconds: number, durationSeconds: number, reducedMotion: boolean) {
  if (reducedMotion || durationSeconds <= 0) return 1;
  return Math.min(1, Math.max(0, elapsedSeconds / durationSeconds));
}

export function smoothTransition(progress: number) {
  return progress * progress * (3 - 2 * progress);
}

export function shouldRequestExit(phase: ExperiencePhase, event: {
  key: string; defaultPrevented: boolean; isComposing: boolean; repeat: boolean;
}) {
  return event.key === "Escape" && !event.defaultPrevented && !event.isComposing && !event.repeat
    && (phase === "APPROACH" || phase === "FOCUSED");
}
