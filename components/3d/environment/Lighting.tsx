"use client";

export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.35} color="#E6EFEB" />
      <directionalLight
        position={[0.5, 4, 1]}
        intensity={1.1}
        color="#EFF5F1"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.00025}
        shadow-normalBias={0.02}
      />
      <hemisphereLight args={["#EAF1EC", "#34483D", 0.65]} />
    </>
  );
}
