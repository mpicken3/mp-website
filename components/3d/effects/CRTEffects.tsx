"use client";

import { EffectComposer, Vignette } from "@react-three/postprocessing";
import { CRTEffect } from "@/components/3d/effects/CRTEffect";
import { ScanlineEffect } from "@/components/3d/effects/ScanlineEffect";
import type { SceneQuality } from "@/lib/stores/sceneSettingsStore";

interface CRTEffectsProps {
  quality: SceneQuality;
}

export function CRTEffects({ quality }: CRTEffectsProps) {
  const scanlineOpacity = quality === "low" ? 0.015 : quality === "high" ? 0.035 : 0.025;
  const bloomIntensity = quality === "low" ? 0.06 : quality === "high" ? 0.2 : 0.12;

  if (quality === "low") {
    return (
      <EffectComposer>
        <ScanlineEffect opacity={scanlineOpacity} />
      </EffectComposer>
    );
  }

  if (quality === "medium") {
    return (
      <EffectComposer>
        <ScanlineEffect opacity={scanlineOpacity} />
        <Vignette eskil={false} offset={0.25} darkness={0.3} />
      </EffectComposer>
    );
  }

  return (
    <EffectComposer>
      <ScanlineEffect opacity={scanlineOpacity} />
      <CRTEffect bloomIntensity={bloomIntensity} />
    </EffectComposer>
  );
}

