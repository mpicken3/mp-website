"use client";

import { RoundedBox } from "@react-three/drei";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";

function getClockText() {
  const now = new Date();
  const hours24 = now.getHours();
  const hours12 = hours24 % 12 || 12;
  const minutes = now.getMinutes();
  return `${String(hours12).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

const DIGIT_SEGMENTS: Record<string, number[]> = {
  "0": [1, 1, 1, 1, 1, 1, 0],
  "1": [0, 1, 1, 0, 0, 0, 0],
  "2": [1, 1, 0, 1, 1, 0, 1],
  "3": [1, 1, 1, 1, 0, 0, 1],
  "4": [0, 1, 1, 0, 0, 1, 1],
  "5": [1, 0, 1, 1, 0, 1, 1],
  "6": [1, 0, 1, 1, 1, 1, 1],
  "7": [1, 1, 1, 0, 0, 0, 0],
  "8": [1, 1, 1, 1, 1, 1, 1],
  "9": [1, 1, 1, 1, 0, 1, 1],
};

function drawSevenSegment(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, value: string, color: string) {
  const segmentMask = DIGIT_SEGMENTS[value] ?? DIGIT_SEGMENTS["0"];
  const thickness = Math.max(5, Math.floor(width * 0.16));
  const halfHeight = height / 2;
  const seg = {
    top: [x + thickness, y, width - 2 * thickness, thickness],
    upperRight: [x + width - thickness, y + thickness, thickness, halfHeight - thickness],
    lowerRight: [x + width - thickness, y + halfHeight, thickness, halfHeight - thickness],
    bottom: [x + thickness, y + height - thickness, width - 2 * thickness, thickness],
    lowerLeft: [x, y + halfHeight, thickness, halfHeight - thickness],
    upperLeft: [x, y + thickness, thickness, halfHeight - thickness],
    middle: [x + thickness, y + halfHeight - thickness / 2, width - 2 * thickness, thickness],
  };

  const keys = ["top", "upperRight", "lowerRight", "bottom", "lowerLeft", "upperLeft", "middle"] as const;
  keys.forEach((key, idx) => {
    const [px, py, w, h] = seg[key];
    ctx.fillStyle = segmentMask[idx] ? color : "rgba(51, 255, 51, 0.12)";
    if (segmentMask[idx]) {
      ctx.shadowColor = "rgba(51, 255, 51, 0.55)";
      ctx.shadowBlur = 3;
    } else {
      ctx.shadowBlur = 0;
    }
    ctx.fillRect(px, py, w, h);
  });
}

export function DigitalClock() {
  const [displayTexture, setDisplayTexture] = useState<THREE.CanvasTexture | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  const drawClockFace = useCallback((text: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "rgba(51, 255, 51, 0.26)";
    ctx.lineWidth = 7;
    ctx.strokeRect(6, 6, width - 12, height - 12);

    const digits = text.split("");
    const marginX = 48;
    const marginY = 34;
    const contentWidth = width - marginX * 2;
    const contentHeight = height - marginY * 2;
    const colonWidth = 28;
    const digitWidth = Math.floor((contentWidth - colonWidth - 3 * 16) / 4);
    const digitHeight = contentHeight;
    const digitColor = "#33FF33";

    let cursorX = marginX;
    digits.forEach((ch) => {
      if (ch === ":") {
        ctx.fillStyle = digitColor;
        ctx.shadowColor = "rgba(51, 255, 51, 0.55)";
        ctx.shadowBlur = 3;
        ctx.beginPath();
        ctx.arc(cursorX + colonWidth / 2, marginY + digitHeight * 0.35, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cursorX + colonWidth / 2, marginY + digitHeight * 0.65, 4.5, 0, Math.PI * 2);
        ctx.fill();
        cursorX += colonWidth + 16;
      } else {
        drawSevenSegment(ctx, cursorX, marginY, digitWidth, digitHeight, ch, digitColor);
        cursorX += digitWidth + 16;
      }
    });
  }, []);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 280;
    canvasRef.current = canvas;

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    setDisplayTexture(texture);

    const refresh = () => {
      drawClockFace(getClockText());
      texture.needsUpdate = true;
      if (materialRef.current) {
        materialRef.current.needsUpdate = true;
      }
    };

    refresh();
    setDisplayTexture(texture);
    window.requestAnimationFrame(refresh);
    const interval = window.setInterval(refresh, 1000);

    return () => {
      window.clearInterval(interval);
      texture.dispose();
      canvasRef.current = null;
      setDisplayTexture(null);
    };
  }, [drawClockFace]);

  return (
    <group position={[0.62, 0.843, -0.52]} scale={1.4} rotation-y={-0.12}>
      <RoundedBox args={[0.22, 0.09, 0.08]} radius={0.012} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial color="#1F1F1F" roughness={0.86} metalness={0.18} />
      </RoundedBox>

      <mesh position={[0, 0, 0.0425]}>
        <planeGeometry args={[0.184, 0.067]} />
        <meshStandardMaterial
          ref={materialRef}
          map={displayTexture ?? undefined}
          color="#081C08"
          roughness={0.42}
          metalness={0.1}
          emissive="#33FF33"
          emissiveMap={displayTexture ?? undefined}
          emissiveIntensity={0.48}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
