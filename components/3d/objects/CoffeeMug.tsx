"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { registerInteractiveObject, unregisterInteractiveObject } from "@/components/3d/InteractionManager";

export function CoffeeMug() {
  const anchor = useRef<THREE.Group>(null);
  const mug = useRef<THREE.Group>(null);
  const hovered = useRef(false);
  const reduced = useRef(false);
  const [monogram, setMonogram] = useState<THREE.CanvasTexture>();
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#72543D"; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = "#C5AB80"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(128, 128, 108, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#E5D8B6"; ctx.font = "bold 90px Georgia";
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("MP", 128, 134);
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace;
    setMonogram(texture);
    return () => texture.dispose();
  }, []);
  useEffect(() => {
    if (!anchor.current) return;
    registerInteractiveObject("coffee-mug", anchor.current, {
      onHover: () => { hovered.current = true; },
      onHoverEnd: () => { hovered.current = false; },
      tooltip: "MP coffee break",
    });
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { reduced.current = query.matches; };
    update(); query.addEventListener("change", update);
    return () => { unregisterInteractiveObject("coffee-mug"); query.removeEventListener("change", update); };
  }, []);
  useFrame((_, delta) => {
    if (!mug.current) return;
    mug.current.traverse(object => {
      if (object instanceof THREE.Mesh) object.castShadow = !hovered.current && mug.current!.position.y < 0.076;
    });
    const y = hovered.current ? 0.23 : 0.074;
    const z = hovered.current ? -0.055 : 0;
    mug.current.position.y = reduced.current ? y : THREE.MathUtils.damp(mug.current.position.y, y, 9, delta);
    mug.current.position.z = reduced.current ? z : THREE.MathUtils.damp(mug.current.position.z, z, 9, delta);
  });
  return <group ref={anchor} position={[-0.62, 0.78, -0.02]}>
    <mesh position={[0, 0.004, 0]} receiveShadow>
      <cylinderGeometry args={[0.09, 0.09, 0.008, 48]} />
      <meshStandardMaterial color="#72543D" roughness={0.95} />
    </mesh>
    <mesh position={[0, 0.0082, 0]} rotation-x={-Math.PI / 2} receiveShadow>
      <circleGeometry args={[0.086, 48]} />
      <meshStandardMaterial map={monogram} roughness={0.9} />
    </mesh>
    {/* Retain the resting hover footprint while the cup lifts away. */}
    <mesh position={[0, 0.074, 0]}>
      <cylinderGeometry args={[0.072, 0.072, 0.132, 16]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
    </mesh>
    <group ref={mug} position={[0, 0.074, 0]} scale={1.2} rotation-y={Math.PI}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.055, 0.06, 0.11, 32, 1, true]} />
        <meshStandardMaterial color="#E1D8C6" roughness={0.45} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0.065, 0.01, 0]} castShadow>
        <torusGeometry args={[0.02, 0.006, 10, 20]} />
        <meshStandardMaterial color="#E1D8C6" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.048, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.052, 32]} />
        <meshStandardMaterial color="#4B2E21" roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.054, 0]} rotation-x={Math.PI / 2}>
        <circleGeometry args={[0.059, 32]} />
        <meshStandardMaterial color="#E1D8C6" roughness={0.65} />
      </mesh>
    </group>
  </group>;
}
