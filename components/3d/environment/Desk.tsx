"use client";

import { RoundedBox } from "@react-three/drei";

import { useSurfaceGrain } from "./useSurfaceGrain";

export function Desk() {
  const laminate = useSurfaceGrain(5, 3, "laminate");
  return (
    <group>
      <RoundedBox position={[0, 0.716, -0.3]} args={[2.21, 0.038, 1.36]} radius={0.012} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color="#72543D" roughness={0.65} />
      </RoundedBox>
      <RoundedBox position={[0, 0.74, -0.3]} args={[2.2, 0.08, 1.35]} radius={0.018} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial color="#DDDFD4" roughness={0.52} bumpMap={laminate} bumpScale={0.0015} />
      </RoundedBox>

      <mesh position={[-0.95, 0.37, -0.9]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.74, 0.08]} />
        <meshStandardMaterial color="#586761" roughness={0.65} metalness={0.25} />
      </mesh>

      <mesh position={[0.95, 0.37, -0.9]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.74, 0.08]} />
        <meshStandardMaterial color="#586761" roughness={0.65} metalness={0.25} />
      </mesh>

      <mesh position={[-0.95, 0.37, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.74, 0.08]} />
        <meshStandardMaterial color="#586761" roughness={0.65} metalness={0.25} />
      </mesh>

      <mesh position={[0.95, 0.37, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[0.08, 0.74, 0.08]} />
        <meshStandardMaterial color="#586761" roughness={0.65} metalness={0.25} />
      </mesh>
    </group>
  );
}
