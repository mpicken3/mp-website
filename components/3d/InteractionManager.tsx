"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useInteractionStore } from "@/lib/stores/interactionStore";

type InteractiveHandlers = {
  mesh: THREE.Object3D;
  onClick?: () => void;
  onHover?: () => void;
  onHoverEnd?: () => void;
  tooltip?: string;
};

const interactiveObjects = new Map<string, InteractiveHandlers>();

export function registerInteractiveObject(
  id: string,
  mesh: THREE.Object3D,
  handlers: Omit<InteractiveHandlers, "mesh">
) {
  interactiveObjects.set(id, { mesh, ...handlers });
}

export function unregisterInteractiveObject(id: string) {
  interactiveObjects.delete(id);
}

function findInteractiveId(intersectedObject: THREE.Object3D): string | null {
  for (const [id, data] of interactiveObjects.entries()) {
    let current: THREE.Object3D | null = intersectedObject;
    while (current) {
      if (current === data.mesh) {
        return id;
      }
      current = current.parent;
    }
  }
  return null;
}

interface InteractionManagerProps {
  enabled: boolean;
}

export function InteractionManager({ enabled }: InteractionManagerProps) {
  const { camera, gl, scene } = useThree();
  const setCursor = useInteractionStore((state) => state.setCursor);
  const setHovered = useInteractionStore((state) => state.setHovered);
  const clearHovered = useInteractionStore((state) => state.clearHovered);

  useEffect(() => {
    const canvas = gl.domElement;
    const previousCursor = canvas.style.cursor;
    let hovered: string | null = null;
    const clear = () => {
      if (hovered) interactiveObjects.get(hovered)?.onHoverEnd?.();
      hovered = null;
      clearHovered();
      canvas.style.cursor = enabled ? "crosshair" : "default";
    };
    clear();
    if (!enabled) return () => { canvas.style.cursor = previousCursor; };

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const hit = (event: MouseEvent) => {
      if (event.target !== canvas) return null;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      mouse.set(((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1);
      camera.updateMatrixWorld();
      raycaster.setFromCamera(mouse, camera);
      const intersections = raycaster.intersectObjects(scene.children, true);
      for (const intersection of intersections) {
        const id = findInteractiveId(intersection.object);
        if (id) return id;
      }
      return null;
    };
    const move = (event: PointerEvent) => {
      setCursor(event.clientX, event.clientY);
      const next = hit(event);
      if (next !== hovered) {
        if (hovered) interactiveObjects.get(hovered)?.onHoverEnd?.();
        hovered = next;
        if (next) interactiveObjects.get(next)?.onHover?.();
      }
      setHovered(next, next ? interactiveObjects.get(next)?.tooltip ?? null : null);
      canvas.style.cursor = next ? "pointer" : "crosshair";
    };
    const click = (event: MouseEvent) => {
      if (event.button !== 0) return;
      const id = hit(event);
      if (id) interactiveObjects.get(id)?.onClick?.();
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", clear);
    canvas.addEventListener("click", click);
    return () => {
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", clear);
      canvas.removeEventListener("click", click);
      clear();
      canvas.style.cursor = previousCursor;
    };
  }, [camera, gl, scene, enabled, setCursor, setHovered, clearHovered]);
  return null;
}
