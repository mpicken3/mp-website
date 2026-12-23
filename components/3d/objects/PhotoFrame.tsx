"use client";

import { useTexture, RoundedBox } from "@react-three/drei";
import { SRGBColorSpace } from "three";

export function PhotoFrame() {
  const photo = useTexture("/textures/desk-landscape.png");
  photo.colorSpace = SRGBColorSpace;
  return (
    <group position={[-0.64, 0.925, -0.48]} scale={1.15} rotation-y={0.46}>
      <RoundedBox args={[0.22, 0.16, 0.02]} radius={0.005} smoothness={2} castShadow receiveShadow>
        <meshStandardMaterial color="#7A5738" roughness={0.55} metalness={0.08} />
      </RoundedBox>
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[0.19, 0.135]} />
        <meshStandardMaterial color="#E7DDC7" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0, 0.013]}>
        <planeGeometry args={[0.17, 0.1133]} />
        <meshStandardMaterial map={photo} roughness={0.48} />
      </mesh>
      <mesh position={[0, -0.088, -0.045]} rotation-x={0.55}>
        <boxGeometry args={[0.03, 0.08, 0.01]} />
        <meshStandardMaterial color="#5C412B" roughness={0.62} metalness={0.06} />
      </mesh>
    </group>
  );
}
