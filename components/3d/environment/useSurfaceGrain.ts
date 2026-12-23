"use client";

import { useEffect, useState } from "react";
import { DataTexture, RepeatWrapping, RGBAFormat, LinearFilter, LinearMipmapLinearFilter } from "three";

// Small deterministic height map: no downloaded assets or per-frame work.
export function useSurfaceGrain(repeatX: number, repeatY: number, finish: "weave" | "plaster" | "laminate" | "felt" = "weave") {
  const [texture, setTexture] = useState<DataTexture>();
  useEffect(() => {
    const size = 128;
    const pixels = new Uint8Array(size * size * 4);
    let seed = 137;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const noise = seed % 40;
        const value = finish === "felt"
          ? 140 + noise + Math.round(20 * Math.sin(x * Math.PI / 4) * Math.cos(y * Math.PI / 4)) + ((x * 7 + y * 11) % 13)
          : finish === "weave"
          ? 100 + noise + ((x + y) % 2) * 20
          : finish === "plaster"
            ? 110 + noise + Math.round(8 * Math.sin(x * Math.PI / 16) * Math.cos(y * Math.PI / 16))
            : 120 + noise / 3 + Math.round(5 * Math.sin(x * Math.PI / 8));
        const offset = (y * size + x) * 4;
        pixels.set([value, value, value, 255], offset);
      }
    }
    const grain = new DataTexture(pixels, size, size, RGBAFormat);
    grain.wrapS = grain.wrapT = RepeatWrapping;
    grain.magFilter = LinearFilter;
    grain.minFilter = LinearMipmapLinearFilter;
    grain.generateMipmaps = true;
    grain.repeat.set(repeatX, repeatY);
    grain.needsUpdate = true;
    setTexture(grain);
    return () => grain.dispose();
  }, [repeatX, repeatY, finish]);
  return texture;
}
