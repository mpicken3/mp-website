"use client";

import { useEffect, useRef, useState } from "react";
import { sceneConfig } from "@/components/3d/sceneConfig";
import * as THREE from "three";
import { registerInteractiveObject, unregisterInteractiveObject } from "@/components/3d/InteractionManager";

export function PostItNotes() {
  const notesRef = useRef<THREE.Group>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!notesRef.current) return;

    registerInteractiveObject("post-its", notesRef.current, {
      onHover: () => setIsHovered(true),
      onHoverEnd: () => setIsHovered(false),
      tooltip: "Post-it notes",
    });

    return () => unregisterInteractiveObject("post-its");
  }, []);

  return (
    <group ref={notesRef} position={[sceneConfig.monitor.position[0] - 0.07, sceneConfig.monitor.position[1] - 0.26, sceneConfig.monitor.surface.position[2] + 0.012]}>
      <mesh rotation-z={0.06}>
        <planeGeometry args={[0.075, 0.085]} />
        <meshStandardMaterial color={isHovered ? "#FFF4A8" : "#FFE97A"} />
      </mesh>
      <mesh position={[0.095, -0.006, 0.001]} rotation-z={-0.07}>
        <planeGeometry args={[0.07, 0.08]} />
        <meshStandardMaterial color={isHovered ? "#CBE9FF" : "#BCE0FF"} />
      </mesh>
    </group>
  );
}
