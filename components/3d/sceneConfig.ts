type Vector3Tuple = [number, number, number];
type Size2Tuple = [number, number];

// Scale the CRT and its DOM surface together, keeping the stand on the desk.
const monitorScale = 1.25;
const monitorPosition: Vector3Tuple = [0, 0.78 + 0.365 * monitorScale, -0.48];
const surfacePosition: Vector3Tuple = [0, monitorPosition[1], monitorPosition[2] + 0.205 * monitorScale];

// Current graybox measurements, in world units (angles in radians).
// Interaction prototype values; subjective framing/feel still need browser review.
export const sceneConfig = {
  camera: {
    seatedPosition: [0, 1.35, 0.86] as Vector3Tuple,
    // Preserve proportional screen distance as the CRT grows.
    focusPosition: [0, monitorPosition[1], surfacePosition[2] + 0.23 * monitorScale] as Vector3Tuple,
    seatedRotation: [-0.22, 0, 0] as Vector3Tuple,
    neutralRotation: [0, 0, 0] as Vector3Tuple,
    fov: 75,
    near: 0.1,
    far: 50,
    look: {
      yawLimit: 14 * Math.PI / 180,
      pitchUpLimit: 11 * Math.PI / 180,
      pitchDownLimit: 7 * Math.PI / 180,
      responseSpan: 0.72,
      damping: 9,
      deadZone: 0.06,
    },
    transition: { approachSeconds: 0.8, retreatSeconds: 0.8 },
    // Fit the physical bezel with a small border, including on narrow canvases.
    framingMargin: 1.1,
  },
  monitor: {
    scale: monitorScale,
    position: monitorPosition,
    bodySize: [0.45, 0.4, 0.4] as Vector3Tuple,
    // Offsets below are local to the monitor group, facing +Z.
    bezel: { z: 0.19, size: [0.4, 0.32, 0.01] as Vector3Tuple },
    screen: { z: 0.198, size: [0.36, 0.27] as Size2Tuple },
    glass: { z: 0.205, size: [0.355, 0.265] as Size2Tuple },
    // Html remains a world-space sibling aligned with the glass plane.
    surface: {
      position: surfacePosition,
      width: 1024,
      height: 768,
      // Drei transformed Html maps pixels to world units by distanceFactor/400.
      // Fit 768 CSS pixels into the 0.265-high glass at a safe camera distance.
      scale: 0.265 * monitorScale * 400 / 768,
      distanceFactor: 1,
    },
  },
};

export function getPointerLook(normalizedX: number, normalizedY: number) {
  const { look } = sceneConfig.camera;
  const clamp = (value: number) => Math.min(1, Math.max(-1, value));
  const responseX = clamp(normalizedX / look.responseSpan);
  const responseY = clamp(normalizedY / look.responseSpan);
  const applyDeadZone = (value: number) => Math.abs(value) < look.deadZone ? 0
    : (value - Math.sign(value) * look.deadZone) / (1 - look.deadZone);
  const x = applyDeadZone(responseX);
  const y = applyDeadZone(responseY);
  return {
    x: y === 0 ? 0 : -y * (y < 0 ? look.pitchUpLimit : look.pitchDownLimit),
    y: x === 0 ? 0 : -x * look.yawLimit,
  };
}

export function getFocusedPosition(aspect: number): Vector3Tuple {
  const { camera, monitor } = sceneConfig;
  const tanHalfFov = Math.tan(camera.fov * Math.PI / 360);
  const safeAspect = Number.isFinite(aspect) && aspect > 0 ? aspect : 1;
  const distance = Math.max(
    camera.focusPosition[2] - monitor.surface.position[2],
    monitor.bezel.size[1] * monitor.scale * camera.framingMargin / (2 * tanHalfFov),
    monitor.bezel.size[0] * monitor.scale * camera.framingMargin / (2 * tanHalfFov * safeAspect)
  );
  return [camera.focusPosition[0], camera.focusPosition[1], monitor.surface.position[2] + distance];
}
