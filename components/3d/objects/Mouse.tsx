"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { RoundedBox } from "@react-three/drei";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import * as THREE from "three";
import { registerInteractiveObject, unregisterInteractiveObject } from "@/components/3d/InteractionManager";

export function Mouse() {
  const mouseRef = useRef<THREE.Group>(null);
  const [isHovered, setIsHovered] = useState(false);
  const buttons = useMemo(() => [-1, 1].map(side => {
    const shell = new RoundedBoxGeometry(0.105, 0.045, 0.155, 3, 0.02);
    const positions = shell.getAttribute("position"), normals = shell.getAttribute("normal");
    const output: number[] = [], normalOutput: number[] = [];
    // Clip the actual curved shell into two upper-front patches.
    for (let i = 0; i < positions.count; i += 3) {
      let polygon = [0, 1, 2].map(j => ({ p: new THREE.Vector3().fromBufferAttribute(positions, i + j), n: new THREE.Vector3().fromBufferAttribute(normals, i + j) }));
      for (const distance of [(p: THREE.Vector3) => side * p.x - 0.001, (p: THREE.Vector3) => -0.012 - p.z, (p: THREE.Vector3) => p.y - 0.003]) {
        const clipped: typeof polygon = [];
        for (let j = 0; j < polygon.length; j++) {
          const a = polygon[j], b = polygon[(j + 1) % polygon.length];
          const da = distance(a.p), db = distance(b.p);
          if (da >= 0) clipped.push(a);
          if ((da >= 0) !== (db >= 0)) {
            const t = da / (da - db);
            clipped.push({ p: a.p.clone().lerp(b.p, t), n: a.n.clone().lerp(b.n, t).normalize() });
          }
        }
        polygon = clipped;
      }
      for (let j = 1; j < polygon.length - 1; j++) {
        for (const v of [polygon[0], polygon[j], polygon[j + 1]]) {
          output.push(v.p.x, v.p.y + 0.0012, v.p.z);
          normalOutput.push(v.n.x, v.n.y, v.n.z);
        }
      }
    }
    shell.dispose();
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(output, 3));
    geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normalOutput, 3));
    return geometry;
  }), []);
  useEffect(() => () => buttons.forEach(geometry => geometry.dispose()), [buttons]);
  const mat = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.115, -0.13); shape.lineTo(0.115, -0.13);
    shape.quadraticCurveTo(0.14, -0.13, 0.14, -0.105); shape.lineTo(0.14, 0.105);
    shape.quadraticCurveTo(0.14, 0.13, 0.115, 0.13); shape.lineTo(-0.115, 0.13);
    shape.quadraticCurveTo(-0.14, 0.13, -0.14, 0.105); shape.lineTo(-0.14, -0.105);
    shape.quadraticCurveTo(-0.14, -0.13, -0.115, -0.13);
    return shape;
  }, []);
  useEffect(() => {
    if (!mouseRef.current) return;
    registerInteractiveObject("mouse", mouseRef.current, {
      onHover: () => setIsHovered(true), onHoverEnd: () => setIsHovered(false), tooltip: "Mouse",
    });
    return () => unregisterInteractiveObject("mouse");
  }, []);
  return (
    <group position={[0.53, 0, 0.13]}>
      <mesh position={[0, 0.78, 0.005]} rotation-x={-Math.PI / 2} receiveShadow>
        <extrudeGeometry args={[mat, { depth: 0.006, bevelEnabled: false, curveSegments: 12 }]} />
        <meshStandardMaterial color="#343A35" roughness={0.98} />
      </mesh>
      <group ref={mouseRef} position={[0, 0.8085, 0]}>
        <RoundedBox args={[0.105, 0.045, 0.155]} radius={0.02} smoothness={3} castShadow receiveShadow>
          <meshStandardMaterial color={isHovered ? "#F1EADA" : "#DFD8CA"} roughness={0.7} />
        </RoundedBox>
        {buttons.map((geometry, index) => (
          <mesh key={index} geometry={geometry} castShadow receiveShadow>
            <meshStandardMaterial color="#D2CAB9" roughness={0.75} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
