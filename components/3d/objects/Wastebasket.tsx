"use client";

import { DoubleSide } from "three";

function DrinkCan({ x, z, tilt }: { x: number; z: number; tilt: number }) {
  return (
    <group position={[x, 0.24, z]} rotation={[tilt, 0.4, 0.25]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.028, 0.028, 0.105, 16]} />
        <meshStandardMaterial color="#BFC3C1" metalness={0.75} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.005, 0]}>
        <cylinderGeometry args={[0.0285, 0.0285, 0.022, 16]} />
        <meshStandardMaterial color="#8D3430" metalness={0.3} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.053, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.011, 0.003, 4, 12]} />
        <meshStandardMaterial color="#747C7A" metalness={0.8} roughness={0.35} />
      </mesh>
    </group>
  );
}

export function Wastebasket() {
  return (
    <group position={[0.72, 0, 0.16]}>
      <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.145, 0.11, 0.3, 32, 1, true]} />
        <meshStandardMaterial color="#625F50" roughness={0.8} metalness={0.15} side={DoubleSide} />
      </mesh>
      <mesh position={[0, 0.009, 0]} receiveShadow>
        <cylinderGeometry args={[0.11, 0.11, 0.018, 24]} />
        <meshStandardMaterial color="#383A32" roughness={1} />
      </mesh>
      <mesh position={[0, 0.3, 0]} rotation-x={Math.PI / 2} castShadow>
        <torusGeometry args={[0.145, 0.009, 6, 32]} />
        <meshStandardMaterial color="#777364" roughness={0.65} />
      </mesh>
      {Array.from({ length: 9 }, (_, i) => (
        <mesh key={i} position={[Math.sin(i * 2.4) * 0.075, 0.14 + (i % 3) * 0.055, Math.cos(i * 2.4) * 0.075]} rotation={[i, i * 0.7, i * 0.4]} scale={[1, 0.8, 1.15]} castShadow>
          <icosahedronGeometry args={[0.042, 0]} />
          <meshStandardMaterial color={i % 2 ? "#DDD8C9" : "#ECE9DF"} roughness={1} flatShading />
        </mesh>
      ))}
      <DrinkCan x={0.065} z={-0.02} tilt={0.65} />
      <DrinkCan x={-0.04} z={0.025} tilt={-0.9} />
      {[0, 1, 2].map(i => (
        <mesh key={`wrapper-${i}`} position={[-0.065 + i * 0.055, 0.285, -0.03 + (i % 2) * 0.08]} rotation={[1.1, i * 0.8, 0.4]} scale={[1.7, 0.65, 0.25]} castShadow>
          <octahedronGeometry args={[0.035, 0]} />
          <meshStandardMaterial color={i === 1 ? "#A99762" : "#704A3C"} roughness={0.48} metalness={0.3} flatShading />
        </mesh>
      ))}
    </group>
  );
}

