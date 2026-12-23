"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { getFocusedPosition, getPointerLook, sceneConfig } from "@/components/3d/sceneConfig";
import { smoothTransition, transitionProgress, type ExperienceState } from "@/components/experience/experienceState";

interface CameraControllerProps {
  state: ExperienceState;
  reducedMotion: boolean;
  onArrived: (revision: number) => void;
}

export function CameraController({ state, reducedMotion, onArrived }: CameraControllerProps) {
  const { camera, gl, size } = useThree();
  const targetLook = useRef({ x: 0, y: 0 });
  const travel = useRef<{
    revision: number; elapsed: number; completed: boolean;
    position: THREE.Vector3; rotation: THREE.Quaternion;
  } | null>(null);
  const targetPosition = useRef(new THREE.Vector3());
  const neutral = useRef(new THREE.Quaternion().setFromEuler(new THREE.Euler(...sceneConfig.camera.neutralRotation)));

  const seated = useRef(new THREE.Quaternion().setFromEuler(new THREE.Euler(...sceneConfig.camera.seatedRotation)));

  useLayoutEffect(() => {
    targetLook.current = { x: 0, y: 0 };
    travel.current = {
      revision: state.revision, elapsed: 0, completed: false,
      position: camera.position.clone(), rotation: camera.quaternion.clone(),
    };
    if (state.phase === "ROOM") {
      camera.position.set(...sceneConfig.camera.seatedPosition);
      camera.quaternion.copy(seated.current);
    }
  }, [camera, state.phase, state.revision]);

  useEffect(() => {
    const canvas = gl.domElement;
    const move = (event: PointerEvent) => {
      if (state.phase !== "ROOM" || reducedMotion || event.pointerType === "touch") return;
      if (event.target !== canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const y = THREE.MathUtils.clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      const nextLook = getPointerLook(x, y);
      targetLook.current.x = nextLook.x;
      targetLook.current.y = nextLook.y;
    };
    const leave = () => { targetLook.current = { x: 0, y: 0 }; };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [gl, state.phase, reducedMotion]);

  useFrame((_, delta) => {
    const config = sceneConfig.camera;
    if (state.phase === "ROOM") {
      camera.position.set(...config.seatedPosition);
      if (reducedMotion) camera.quaternion.copy(seated.current);
      else {
        camera.rotation.x = THREE.MathUtils.damp(camera.rotation.x, config.seatedRotation[0] + targetLook.current.x, config.look.damping, delta);
        camera.rotation.y = THREE.MathUtils.damp(camera.rotation.y, config.seatedRotation[1] + targetLook.current.y, config.look.damping, delta);
        camera.rotation.z = config.neutralRotation[2];
      }
      return;
    }
    targetPosition.current.set(...(state.phase === "RETREAT"
      ? config.seatedPosition : getFocusedPosition(size.width / size.height)));
    if (state.phase === "FOCUSED") {
      camera.position.copy(targetPosition.current);
      camera.quaternion.copy(neutral.current);
      return;
    }
    const motion = travel.current;
    if (!motion || motion.revision !== state.revision || motion.completed) return;
    motion.elapsed += delta;
    const duration = state.phase === "APPROACH" ? config.transition.approachSeconds : config.transition.retreatSeconds;
    const progress = transitionProgress(motion.elapsed, duration, reducedMotion);
    const eased = smoothTransition(progress);
    camera.position.lerpVectors(motion.position, targetPosition.current, eased);
    camera.quaternion.slerpQuaternions(motion.rotation, state.phase === "RETREAT" ? seated.current : neutral.current, eased);
    if (progress === 1) {
      motion.completed = true;
      onArrived(motion.revision);
    }
  });
  return null;
}
