"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export interface Day {
  date: string;
  count: number;
  level: number;
}

const COLOURS = ["#12463b", "#2f8571", "#7de2cb", "#f5bd92", "#f08c4c"].map((c) => new THREE.Color(c));
const STEP = 0.25;

const Bars = ({ days, onHover }: { days: Day[]; onHover: (day: Day | null) => void }) => {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  const grow = useRef(0);
  const { size, camera } = useThree();
  const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  const cells = useMemo(() => {
    const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
    const weeks = Math.ceil((days.length + lead) / 7);
    const peak = Math.max(1, ...days.map((d) => d.count));
    return days.map((day, i) => ({
      x: (Math.floor((i + lead) / 7) - (weeks - 1) / 2) * STEP,
      z: (((i + lead) % 7) - 3) * STEP,
      height: 0.06 + Math.sqrt(day.count / peak) * 1.7,
    }));
  }, [days]);

  useEffect(() => {
    grow.current = 0;
    days.forEach((day, i) => mesh.current.setColorAt(i, COLOURS[day.level] ?? COLOURS[0]));
    mesh.current.instanceColor.needsUpdate = true;
  }, [days]);

  useEffect(() => {
    // Pull back on narrow screens so the whole year stays in frame.
    const distance = Math.max(9.5, 32 / (size.width / size.height));
    camera.position.set(0, distance * 0.55, distance * 0.84);
    camera.lookAt(0, 0.3, 0);
    camera.updateProjectionMatrix();
  }, [size, camera]);

  const matrix = useMemo(() => new THREE.Matrix4(), []);
  useFrame(({ pointer }, delta) => {
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, still ? -0.2 : -0.2 + pointer.x * 0.25, 4, delta);
    if (grow.current >= 1) return;
    grow.current = still ? 1 : Math.min(1, grow.current + Math.min(delta, 0.1) / 1.4);
    cells.forEach(({ x, z, height }, i) => {
      const local = THREE.MathUtils.clamp(grow.current * 2 - i / cells.length, 0, 1);
      const h = 0.04 + (height - 0.04) * (1 - Math.pow(1 - local, 3));
      matrix.makeScale(1, h, 1).setPosition(x, h / 2, z);
      mesh.current.setMatrixAt(i, matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.computeBoundingSphere();
  });

  return (
    <group ref={group} rotation-y={-0.2}>
      <instancedMesh
        ref={mesh}
        args={[undefined, undefined, days.length]}
        castShadow
        receiveShadow
        onPointerMove={(e) => {
          e.stopPropagation();
          onHover(days[e.instanceId] ?? null);
        }}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[0.2, 1, 0.2]} />
        <meshStandardMaterial roughness={0.3} metalness={0.15} />
      </instancedMesh>
      <mesh position-y={-0.09} receiveShadow>
        <boxGeometry args={[14, 0.16, 2.2]} />
        <meshStandardMaterial color="#0a2e27" roughness={0.6} />
      </mesh>
    </group>
  );
};

const Skyline = ({ days, running, onHover }: { days: Day[]; running: boolean; onHover: (day: Day | null) => void }) => (
  <Canvas shadows dpr={[1, 1.75]} frameloop={running ? "always" : "never"} camera={{ fov: 30 }} style={{ touchAction: "pan-y" }}>
    <ambientLight intensity={1.1} />
    <directionalLight
      position={[-5, 7, 5]}
      intensity={2.6}
      castShadow
      shadow-mapSize={[1024, 1024]}
      shadow-camera-left={-8}
      shadow-camera-right={8}
      shadow-camera-top={4}
      shadow-camera-bottom={-4}
      shadow-normalBias={0.02}
    />
    <Bars key={days.length} days={days} onHover={onHover} />
  </Canvas>
);

export default Skyline;
