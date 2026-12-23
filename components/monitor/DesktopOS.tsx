"use client";

import { useReducer } from "react";
import { WindowManager } from "@/components/monitor/WindowManager";
import { applicationImplementations } from "@/components/monitor/appImplementations";
import { applicationRegistry, getApplication, type ApplicationId } from "@/components/monitor/appRegistry";
import { createDesktopState, desktopReducer } from "@/components/monitor/desktopState";

export function DesktopOS() {
  const [desktop, dispatch] = useReducer(desktopReducer, undefined, createDesktopState);
  const applicationId: ApplicationId | null = desktop.activeApplicationId;
  const application = applicationId ? getApplication(applicationId) : undefined;
  const Application = application ? applicationImplementations[application.componentKey] : null;

  return (
    <div className="flex h-full w-full font-mono text-sm">
      <aside className="w-44 border-r-2 border-retro-gray bg-beige p-2">
        <p className="mb-2 text-xs font-semibold text-dark-brown">Portfolio.exe</p>
        <div className="space-y-2">
          <button
            type="button"
            onClick={() => dispatch({ type: "CLOSE" })}
            className={`w-full rounded border px-2 py-1 text-left ${applicationId === null ? "border-dark-brown bg-cream" : "border-retro-gray bg-paper-bg"}`}
          >
            Home
          </button>
          {applicationRegistry.map((registeredApplication) => (
            <button
              key={registeredApplication.id}
              type="button"
              onClick={() => dispatch({ type: "OPEN", applicationId: registeredApplication.id })}
              className={`w-full rounded border px-2 py-1 text-left ${applicationId === registeredApplication.id ? "border-dark-brown bg-cream" : "border-retro-gray bg-paper-bg"}`}
            >
              {registeredApplication.displayName}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-1 pl-1">
          <span className="h-2 w-2 rounded-full bg-[#FF0000]" />
          <span className="h-2 w-2 rounded-full bg-[#FF7F00]" />
          <span className="h-2 w-2 rounded-full bg-[#FFFF00]" />
          <span className="h-2 w-2 rounded-full bg-[#00FF00]" />
          <span className="h-2 w-2 rounded-full bg-[#0000FF]" />
          <span className="h-2 w-2 rounded-full bg-[#8B00FF]" />
        </div>
      </aside>

      <main className="h-full flex-1 bg-cream p-4">
        <WindowManager
          title={application?.displayName ?? "Portfolio.exe"}
          onClose={application ? () => dispatch({ type: "CLOSE" }) : undefined}
        >
          {!Application ? (
            <div className="space-y-3 text-dark-brown">
              <h2 className="text-xl font-semibold">Welcome</h2>
              <p>Everything from the 2D portfolio is accessible here inside the CRT desktop.</p>
            </div>
          ) : <Application />}
        </WindowManager>
      </main>
    </div>
  );
}