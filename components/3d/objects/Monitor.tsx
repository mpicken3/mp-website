"use client";

import { useEffect, useRef, useState } from "react";
import { RoundedBox } from "@react-three/drei";
import { useSurfaceGrain } from "@/components/3d/environment/useSurfaceGrain";
import * as THREE from "three";
import { sceneConfig } from "@/components/3d/sceneConfig";
import { registerInteractiveObject, unregisterInteractiveObject } from "@/components/3d/InteractionManager";

interface MonitorProps {
  onEnterRequested: () => void;
}

export function Monitor({ onEnterRequested }: MonitorProps) {
  const { position, bodySize, bezel, screen, glass } = sceneConfig.monitor;
  const monitorRef = useRef<THREE.Group>(null);
  const [isHovered, setIsHovered] = useState(false);

  const plastic = useSurfaceGrain(4, 4, "plaster");
  const casingColor = isHovered ? "#EDEEE2" : "#D9DDCF";

  useEffect(() => {
    if (!monitorRef.current) return;

    registerInteractiveObject("monitor", monitorRef.current, {
      onClick: onEnterRequested,
      onHover: () => setIsHovered(true),
      onHoverEnd: () => setIsHovered(false),
      tooltip: "Click to interact with monitor",
    });
    return () => unregisterInteractiveObject("monitor");
  }, [onEnterRequested]);

  return (
    <group ref={monitorRef} position={position} scale={sceneConfig.monitor.scale}>
      <RoundedBox args={bodySize} radius={0.022} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial
          color={casingColor}
          bumpMap={plastic}
          bumpScale={0.0015}
          roughness={0.78}
          metalness={0.1}
          emissive={isHovered ? "#2F2618" : "#000000"}
          emissiveIntensity={isHovered ? 0.12 : 0}
        />
      </RoundedBox>

      <RoundedBox position={[0, 0.005, -0.15]} args={[0.425, 0.365, 0.36]} radius={0.025} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color="#C9CBBB" roughness={0.82} bumpMap={plastic} bumpScale={0.0015} />
      </RoundedBox>
      <RoundedBox position={[0, -0.25, -0.015]} args={[0.43, 0.15, 0.4]} radius={0.012} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color={casingColor} roughness={0.8} bumpMap={plastic} bumpScale={0.0015} />
      </RoundedBox>
      <mesh position={[0, -0.19, 0.201]}>
        <boxGeometry args={[0.405, 0.003, 0.002]} />
        <meshStandardMaterial color="#827F70" roughness={0.9} />
      </mesh>
      <mesh position={[0.105, -0.25, 0.187]}>
        <boxGeometry args={[0.14, 0.012, 0.005]} />
        <meshStandardMaterial color="#494B42" roughness={0.9} />
      </mesh>
      <mesh position={[0.156, -0.274, 0.19]}>
        <boxGeometry args={[0.025, 0.009, 0.006]} />
        <meshStandardMaterial color="#A4A796" roughness={0.75} />
      </mesh>
      {Array.from({ length: 6 }, (_, i) => (
        <mesh key={`speaker-${i}`} position={[-0.16 + i * 0.012, -0.258, 0.187]}>
          <boxGeometry args={[0.003, 0.035, 0.003]} />
          <meshStandardMaterial color="#767A6B" roughness={0.95} />
        </mesh>
      ))}
      <mesh position={[0.183, -0.146, 0.213]}>
        <sphereGeometry args={[0.0035, 8, 8]} />
        <meshStandardMaterial color="#74A96B" emissive="#33FF33" emissiveIntensity={0.3} />
      </mesh>
      <mesh castShadow={false} receiveShadow position={[0, 0, bezel.z]}>
        <boxGeometry args={bezel.size} />
        <meshStandardMaterial color="#B4BFB1" roughness={0.6} metalness={0.08} />
      </mesh>

      <mesh castShadow={false} receiveShadow position={[0, 0, screen.z]}>
        <planeGeometry args={screen.size} />
        <meshStandardMaterial
          color="#0D1014"
          roughness={0.1}
          metalness={0.15}
          emissive={isHovered ? "#0A0F17" : "#05070A"}
          emissiveIntensity={isHovered ? 0.08 : 0.04}
        />
      </mesh>

      <mesh castShadow={false} receiveShadow={false} position={[0, 0, glass.z]}>
        <planeGeometry args={glass.size} />
        <meshStandardMaterial color="#111418" roughness={0.14} metalness={0.1} transparent opacity={0.92} />
      </mesh>

      <mesh castShadow={false} receiveShadow position={[-0.14, -0.145, 0.209]}>
        <boxGeometry args={[0.11, 0.025, 0.004]} />
        <meshStandardMaterial color="#D7D7C4" roughness={0.62} metalness={0.05} />
      </mesh>

      <mesh castShadow={false} receiveShadow position={[0.162, -0.146, 0.211]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.011, 0.011, 0.01, 18]} />
        <meshStandardMaterial color="#6F726E" roughness={0.45} metalness={0.06} />
      </mesh>

      {Array.from({ length: 7 }).map((_, index) => {
        const ventY = 0.11 - index * 0.035;
        return (
          <mesh key={`left-vent-${index}`} position={[-0.226, ventY, -0.02]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[0.14, 0.01, 0.003]} />
            <meshStandardMaterial color="#858B79" roughness={0.78} metalness={0.03} />
          </mesh>
        );
      })}

      {Array.from({ length: 7 }).map((_, index) => {
        const ventY = 0.11 - index * 0.035;
        return (
          <mesh key={`right-vent-${index}`} position={[0.226, ventY, -0.02]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[0.14, 0.01, 0.003]} />
            <meshStandardMaterial color="#858B79" roughness={0.78} metalness={0.03} />
          </mesh>
        );
      })}

      <mesh castShadow receiveShadow position={[0, -0.25, -0.02]}>
        <boxGeometry args={[0.08, 0.15, 0.12]} />
        <meshStandardMaterial color="#D9DDCF" roughness={0.7} metalness={0.08} />
      </mesh>

      <mesh castShadow receiveShadow position={[0, -0.35, -0.02]}>
        <boxGeometry args={[0.35, 0.03, 0.25]} />
        <meshStandardMaterial color="#BDC6B7" roughness={0.7} metalness={0.06} />
      </mesh>
    </group>
  );
}
