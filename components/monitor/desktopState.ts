import type { ApplicationId } from "@/components/monitor/appRegistry";

export type DesktopState = {
  activeApplicationId: ApplicationId | null;
};

export type DesktopEvent =
  | { type: "OPEN"; applicationId: ApplicationId }
  | { type: "CLOSE" }
  | { type: "RESET" };

export function createDesktopState(): DesktopState {
  return { activeApplicationId: null };
}

export function desktopReducer(state: DesktopState, event: DesktopEvent): DesktopState {
  if (event.type === "RESET" || event.type === "CLOSE") {
    return state.activeApplicationId === null ? state : { activeApplicationId: null };
  }
  if (event.type === "OPEN") {
    return state.activeApplicationId === event.applicationId
      ? state
      : { activeApplicationId: event.applicationId };
  }
  return state;
}
