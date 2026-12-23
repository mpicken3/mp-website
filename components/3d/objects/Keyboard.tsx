"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export function Keyboard({ isFocusMode }: { isFocusMode: boolean }) {
  const keyboardRef = useRef<THREE.Group>(null);
  const [isPressed, setIsPressed] = useState(false);

  useEffect(() => {
    if (!isFocusMode) setIsPressed(false);
    const handleKeyDown = () => {
      if (!isFocusMode) return;
      setIsPressed(true);
    };

    const handleKeyUp = () => {
      if (!isFocusMode) return;
      setIsPressed(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [isFocusMode]);

  useFrame(() => {
    if (!keyboardRef.current) return;
    const targetY = isPressed ? 0.8 : 0.8025;
    keyboardRef.current.position.y = THREE.MathUtils.lerp(keyboardRef.current.position.y, targetY, 0.2);
  });

  return (
    <group ref={keyboardRef} position={[0, 0.8025, 0.08]}>
      <RoundedBox args={[0.75, 0.045, 0.26]} radius={0.012} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color="#C9C5B8" roughness={0.72} />
      </RoundedBox>
      <mesh position={[0, 0.025, -0.012]}>
        <boxGeometry args={[0.69, 0.008, 0.205]} />
        <meshStandardMaterial color="#77756D" roughness={0.85} />
      </mesh>
      {Array.from({ length: 4 }, (_, row) => Array.from({ length: 14 }, (_, col) => (
        <RoundedBox key={`${row}-${col}`} position={[-0.312 + col * 0.048, 0.042 + (3 - row) * 0.003, -0.085 + row * 0.043]} args={[0.041, 0.028, 0.035]} radius={0.004} smoothness={1} castShadow receiveShadow>
          <meshStandardMaterial color={col === 0 || col === 13 ? "#AEACA2" : "#D5D2C7"} roughness={0.88} />
        </RoundedBox>
      )))}
      <RoundedBox position={[0, 0.039, 0.087]} args={[0.3, 0.022, 0.035]} radius={0.004} smoothness={1} castShadow>
        <meshStandardMaterial color="#BDBBB1" roughness={0.7} />
      </RoundedBox>
    </group>
  );
}
