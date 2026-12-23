"use client";

import { Html } from "@react-three/drei";
import type { ReactNode } from "react";
import { sceneConfig } from "@/components/3d/sceneConfig";

interface MonitorScreenProps {
  isFocusMode: boolean;
  children: ReactNode;
}

// Legacy Html surface adapter. Application content mounts only after arrival;
// outside FOCUSED it cannot receive keyboard or pointer input.
export function MonitorScreen({ isFocusMode, children }: MonitorScreenProps) {
  const surface = sceneConfig.monitor.surface;

  return (
    <Html
      transform
      position={surface.position}
      scale={surface.scale}
      distanceFactor={surface.distanceFactor}
      pointerEvents={isFocusMode ? "auto" : "none"}
      style={{
        width: `${surface.width}px`,
        height: `${surface.height}px`,
        pointerEvents: isFocusMode ? "auto" : "none",
      }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-sm bg-black p-3">
        <div className="pointer-events-none absolute inset-0 opacity-10" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.35) 2px, rgba(0,0,0,0.35) 4px)" }} />
        <div className="relative h-full w-full overflow-hidden bg-cream" aria-hidden={!isFocusMode}>
          {isFocusMode ? (
            children
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-retro-black text-monitor-green">
              <div className="border-4 border-monitor-green px-16 py-12 text-center font-mono">
                <p className="text-7xl font-bold tracking-wide">START HERE</p>
                <p className="mt-6 text-3xl">Click the monitor to explore</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Html>
  );
}
