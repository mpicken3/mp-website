"use client";

import { useMemo } from "react";
import { CatmullRomCurve3, Vector3 } from "three";

const routes: [number, number, number][][] = [
  [[-0.25, 0.8025, -0.05], [-0.32, 0.795, -0.15], [-0.36, 0.795, -0.35], [-0.34, 0.83, -0.5], [-0.269, 0.924, -0.5]],
  [[0.53, 0.8085, 0.054], [0.53, 0.795, -0.06], [0.45, 0.795, -0.22], [0.34, 0.83, -0.4], [0.269, 0.924, -0.5]],
];
export function PeripheralCables() {
  const curves = useMemo(() => routes.map(points => new CatmullRomCurve3(points.map(p => new Vector3(...p)), false, "centripetal")), []);
  return <group>
    {curves.map((curve, i) => <mesh key={i} castShadow>
      <tubeGeometry args={[curve, 40, 0.003, 6, false]} />
      <meshStandardMaterial color="#49463E" roughness={0.9} />
    </mesh>)}
    {[-1, 1].map(side => <mesh key={side} position={[side * 0.27, 0.924, -0.5]} rotation-z={Math.PI / 2}>
      <cylinderGeometry args={[0.008, 0.008, 0.018, 12]} />
      <meshStandardMaterial color="#53564A" roughness={0.8} />
    </mesh>)}
  </group>;
}
