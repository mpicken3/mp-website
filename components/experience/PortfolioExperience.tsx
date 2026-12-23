"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import { Scene3D } from "@/components/3d/Scene";
import { CameraController } from "@/components/3d/CameraController";
import { InteractionManager } from "@/components/3d/InteractionManager";
import { MonitorScreen } from "@/components/3d/objects/MonitorScreen";
import { DesktopOS } from "@/components/monitor/DesktopOS";
import { createExperienceState, experienceReducer, shouldRequestExit } from "./experienceState";
import { useReducedMotion } from "./useReducedMotion";

export function PortfolioExperience() {
  // Instance-local state: navigating away/remounting always starts in ROOM.
  const [state, dispatch] = useReducer(experienceReducer, undefined, createExperienceState);
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const entryRef = useRef<HTMLButtonElement>(null);
  const exitRef = useRef<HTMLButtonElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const previousPhase = useRef(state.phase);
  const requestEntry = useCallback(() => dispatch({ type: "ENTER" }), []);
  const requestExit = useCallback(() => dispatch({ type: "EXIT" }), []);
  const arrived = useCallback((revision: number) => dispatch({ type: "ARRIVED", revision }), []);
  const focused = state.phase === "FOCUSED";

  useEffect(() => {
    if (state.phase === "APPROACH") exitRef.current?.focus({ preventScroll: true });
    if (state.phase === "RETREAT") rootRef.current?.focus({ preventScroll: true });
    if (state.phase === "ROOM" && previousPhase.current !== "ROOM") {
      entryRef.current?.focus({ preventScroll: true });
    }
    if (state.phase === "FOCUSED") {
      let frame = 0;
      let attempts = 0;
      const focusSurface = () => {
        if (surfaceRef.current) {
          surfaceRef.current.focus({ preventScroll: true });
          return;
        }
        if (attempts < 8) {
          attempts += 1;
          frame = window.requestAnimationFrame(focusSurface);
        }
      };
      frame = window.requestAnimationFrame(focusSurface);
      previousPhase.current = state.phase;
      return () => window.cancelAnimationFrame(frame);
    }
    previousPhase.current = state.phase;
  }, [state.phase]);

  useEffect(() => {
    // Bubble after child React/native handlers. Children can preventDefault or
    // stopPropagation to consume Escape. Ignore keys outside this experience.
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) return;
      if (shouldRequestExit(state.phase, event)) {
        event.preventDefault();
        requestExit();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state.phase, requestExit]);

  return (
    <div ref={rootRef} tabIndex={-1} className="outline-none" data-experience-state={state.phase}>
      <Scene3D
        onEnterRequested={requestEntry}
        keyboardActive={focused}
        overlay={
          <div className="absolute right-4 top-4 z-[16777272] rounded border border-dark-brown bg-paper-bg p-2 text-sm text-dark-brown">
            {state.phase === "ROOM" ? (
              <button ref={entryRef} type="button" onClick={requestEntry} className="focus-ring rounded border border-dark-brown px-3 py-1">
                Enter monitor
              </button>
            ) : (
              <button ref={exitRef} type="button" onClick={requestExit} disabled={state.phase === "RETREAT"} className="focus-ring rounded border border-dark-brown px-3 py-1 disabled:opacity-60">
                EXIT — return to room
              </button>
            )}
            <p role="status" aria-live="polite" className="mt-1 text-xs">
              {state.phase === "ROOM" ? "Click the monitor or use Enter monitor." :
                state.phase === "APPROACH" ? "Approaching monitor. Escape cancels." :
                state.phase === "FOCUSED" ? "Monitor active. Escape returns to room." : "Returning to room…"}
            </p>
          </div>
        }
      >
        <MonitorScreen isFocusMode={focused}>
          <div ref={surfaceRef} tabIndex={-1} role="region" aria-label="Monitor desktop" className="h-full w-full focus-ring">
            <DesktopOS />
          </div>
        </MonitorScreen>
        <CameraController state={state} reducedMotion={reducedMotion} onArrived={arrived} />
        <InteractionManager enabled={state.phase === "ROOM"} />
      </Scene3D>
    </div>
  );
}
