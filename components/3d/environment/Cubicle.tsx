"use client";

import { useSurfaceGrain } from "./useSurfaceGrain";

function Partition({ width }: { width: number }) {
  const felt = useSurfaceGrain(width * 2, 4, "felt");
  const fabric = useSurfaceGrain(width * 5, 4);
  return (
    <group>
      <mesh position={[0, 1.1, 0]} receiveShadow>
        <boxGeometry args={[width, 2.2, 0.1]} />
        <meshStandardMaterial color="#D7D4C8" roughness={1} map={felt} bumpMap={felt} bumpScale={0.012} />
      </mesh>
      <mesh position={[0, 1.04, 0.058]} receiveShadow>
        <boxGeometry args={[width - 0.12, 0.7, 0.025]} />
        <meshStandardMaterial color="#536E60" roughness={0.98} bumpMap={fabric} bumpScale={0.005} />
      </mesh>
      {[0.66, 1.42].map((y) => (
        <mesh key={y} position={[0, y, 0.065]} castShadow receiveShadow>
          <boxGeometry args={[width, 0.045, 0.065]} />
          <meshStandardMaterial color="#72543D" roughness={0.65} />
        </mesh>
      ))}
      {[-width / 2 + 0.025, 0, width / 2 - 0.025].map((x) => (
        <mesh key={x} position={[x, 1.1, 0.065]} castShadow receiveShadow>
          <boxGeometry args={[0.035, 2.2, 0.04]} />
          <meshStandardMaterial color="#8A7965" roughness={0.7} metalness={0.12} />
        </mesh>
      ))}
    </group>
  );
}

export function Cubicle() {
  const carpet = useSurfaceGrain(32, 32);
  return (
    <group>
      <group position={[0, 0, -1.55]}><Partition width={3.7} /></group>
      <group position={[-1.8, 0, 0]} rotation-y={Math.PI / 2}><Partition width={3.2} /></group>
      <group position={[1.8, 0, 0]} rotation-y={-Math.PI / 2}><Partition width={3.2} /></group>
      <mesh rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#304B3D" roughness={1} bumpMap={carpet} bumpScale={0.006} />
      </mesh>
    </group>
  );
}
