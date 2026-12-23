"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { sceneConfig } from "@/components/3d/sceneConfig";
import { Lighting } from "@/components/3d/environment/Lighting";
import { Cubicle } from "@/components/3d/environment/Cubicle";
import { Desk } from "@/components/3d/environment/Desk";
import { Monitor } from "@/components/3d/objects/Monitor";
import { Keyboard } from "@/components/3d/objects/Keyboard";
import { PeripheralCables } from "@/components/3d/objects/PeripheralCables";
import { Mouse } from "@/components/3d/objects/Mouse";
import { CoffeeMug } from "@/components/3d/objects/CoffeeMug";
import { DigitalClock } from "@/components/3d/objects/DigitalClock";
import { PostItNotes } from "@/components/3d/objects/PostItNotes";
import { PenPaper } from "@/components/3d/objects/PenPaper";
import { PhotoFrame } from "@/components/3d/objects/PhotoFrame";
import { Wastebasket } from "@/components/3d/objects/Wastebasket";
import { DeskLamp } from "@/components/3d/objects/DeskLamp";
import { CRTEffects } from "@/components/3d/effects/CRTEffects";
import { LoadingScreen } from "@/components/3d/ui/LoadingScreen";
import { InteractionTooltip } from "@/components/3d/ui/InteractionTooltip";
import { QualitySettings } from "@/components/3d/ui/QualitySettings";
import { useSceneSettingsStore } from "@/lib/stores/sceneSettingsStore";

interface Scene3DProps {
  onEnterRequested: () => void;
  keyboardActive: boolean;
  children: ReactNode;
  overlay?: ReactNode;
}

export function Scene3D({ onEnterRequested, keyboardActive, children, overlay }: Scene3DProps) {
  const quality = useSceneSettingsStore((state) => state.quality);
  const shadowsEnabled = quality !== "low";
  const dpr: [number, number] = quality === "high" ? [1.5, 2] : quality === "medium" ? [1, 2] : [1, 1.25];

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-retro-black">
      <Canvas
        className="h-full w-full"
        camera={{
          position: sceneConfig.camera.seatedPosition,
          fov: sceneConfig.camera.fov,
          near: sceneConfig.camera.near,
          far: sceneConfig.camera.far,
        }}
        shadows={shadowsEnabled}
        dpr={dpr}
        fallback={
          <div className="flex h-screen w-screen items-center justify-center bg-retro-black p-6 text-center text-green-crt">
            <div className="space-y-4 font-mono">
              <p>3D workstation unavailable.</p>
              <Link className="focus-ring underline" href="/mobile">Open text portfolio</Link>
            </div>
          </div>
        }
      >
        <Suspense fallback={null}>
          <Lighting />
          <Cubicle />
          <Desk />
          <Monitor onEnterRequested={onEnterRequested} />
          <Keyboard isFocusMode={keyboardActive} />
          <Mouse />
          <PeripheralCables />
          <CoffeeMug />
          <DigitalClock />
          <PostItNotes />
          <PenPaper />
          <PhotoFrame />
          <DeskLamp />
          <Wastebasket />
          {children}
          <CRTEffects quality={quality} />
        </Suspense>
      </Canvas>

      <LoadingScreen />
      <InteractionTooltip />
      <QualitySettings />
      {overlay}
    </div>
  );
}
