"use client";

import { RoundedBox } from "@react-three/drei";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import * as THREE from "three";
import { registerInteractiveObject, unregisterInteractiveObject } from "@/components/3d/InteractionManager";

export function DeskLamp() {
  const lampRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.SpotLight>(null);
  const targetRef = useRef<THREE.Object3D>(null);
  const [isOn, setIsOn] = useState(true);
  const enamel = { color: "#655D4D", roughness: 0.58, metalness: 0.25 };
  const metal = { color: "#9B927D", roughness: 0.38, metalness: 0.7 };
  useEffect(() => {
    if (!lampRef.current) return;
    registerInteractiveObject("desk-lamp", lampRef.current, {
      onClick: () => setIsOn(value => !value), tooltip: "Desk lamp (click to toggle)",
    });
    return () => unregisterInteractiveObject("desk-lamp");
  }, []);
  useLayoutEffect(() => {
    if (lightRef.current && targetRef.current) {
      lightRef.current.target = targetRef.current;
      targetRef.current.updateMatrixWorld(true);
    }
  }, []);
  return (
    <group ref={lampRef} position={[-0.72, 0.78, -0.67]} rotation-y={0.46}>
      <RoundedBox position={[0, 0.018, 0]} args={[0.19, 0.036, 0.17]} radius={0.025} smoothness={3} castShadow receiveShadow>
        <meshStandardMaterial {...enamel} />
      </RoundedBox>
      <RoundedBox position={[0.05, 0.04, 0.045]} args={[0.028, 0.012, 0.022]} radius={0.003} smoothness={2}>
        <meshStandardMaterial color="#302D27" roughness={0.8} />
      </RoundedBox>
      <mesh position={[0, 0.21, -0.025]} castShadow>
        <cylinderGeometry args={[0.012, 0.016, 0.36, 16]} />
        <meshStandardMaterial {...metal} />
      </mesh>
      <mesh position={[0, 0.39, -0.025]} rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 0.045, 20]} />
        <meshStandardMaterial {...enamel} />
      </mesh>
      <mesh position={[0, 0.39, 0.065]} rotation-x={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.18, 16]} />
        <meshStandardMaterial {...metal} />
      </mesh>
      <group position={[0, 0.415, 0.16]} rotation-x={-0.12}>
        <RoundedBox args={[0.26, 0.065, 0.13]} radius={0.025} smoothness={3} castShadow>
          <meshStandardMaterial {...enamel} />
        </RoundedBox>
        <mesh position={[0, -0.034, 0]} rotation-x={Math.PI / 2}>
          <planeGeometry args={[0.215, 0.095]} />
          <meshStandardMaterial color="#ECE5CE" emissive="#FFF0CD" emissiveIntensity={isOn ? 1.1 : 0} roughness={0.8} />
        </mesh>
      </group>
      <object3D ref={targetRef} position={[-0.012, 0.145, 0.225]} />
      <spotLight ref={lightRef} position={[0, 0.375, 0.175]} intensity={isOn ? 0.65 : 0} color="#FFF0D8" angle={0.75} penumbra={0.85} distance={1.5} decay={2} />
    </group>
  );
}
