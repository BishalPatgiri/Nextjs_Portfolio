"use client";
import { MutableRefObject, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { useTheme } from "next-themes";
import * as THREE from "three";
import { StackLayers } from "../../constants";
import { LAYERS, SIDE, Spill, clockUniform } from "./parts";

export interface StackState {
  /** Index of the layer the camera is on, or -1 for the whole stack. */
  active: number;
  /** 0 is assembled, 1 is fully apart. */
  open: number;
  /** 0 keeps the stack centred, 1 moves it into the right half of the screen. */
  aside: number;
}

// Room each layer's parts need below the layer above it.
const CLOSED = [0, 0.4, 0.42, 0.5, 0.68, 0.32];

const beam = {
  vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `uniform float uTime; uniform float uShift; uniform float uOpen; varying vec2 vUv;
    void main(){
      float p = fract(vUv.y * 2.0 - uTime * 0.28 + uShift);
      float head = smoothstep(0.72, 0.98, p) * (1.0 - smoothstep(0.98, 1.0, p));
      gl_FragColor = vec4(mix(vec3(0.95, 0.55, 0.3), vec3(0.55, 1.0, 0.88), head), (0.14 + head) * uOpen);
    }`,
};

/** Vertical links that carry data between the layers. */
const Beams = ({ open }: { open: { value: number; height: number; base: number } }) => {
  const group = useRef<THREE.Group>(null);
  const beams = useMemo(
    () =>
      [[-1.72, -0.9], [-1.72, 0.2], [1.72, -0.5], [1.72, 0.7], [-0.6, 1.72], [0.6, 1.72], [0.1, -1.72], [1.1, -1.72]].map(([x, z], i) => ({
        x, z, uniforms: { uTime: clockUniform, uShift: { value: i * 0.37 }, uOpen: open },
      })),
    [open]
  );
  useFrame(() => {
    group.current.scale.y = Math.max(0.001, open.height);
    group.current.position.y = open.base;
  });
  return (
    <group ref={group}>
      {beams.map(({ x, z, uniforms }) => (
        <mesh key={`${x}${z}`} position={[x, 0.5, z]} raycast={() => null}>
          <cylinderGeometry args={[0.011, 0.011, 1, 6, 1, true]} />
          <shaderMaterial {...beam} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </group>
  );
};

const Stack = ({ state, onPick }: { state: MutableRefObject<StackState>; onPick: (index: number) => void }) => {
  const group = useRef<THREE.Group>(null);
  const layers = useRef<THREE.Group[]>([]);
  const spin = useRef(0);
  const look = useMemo(() => ({ y: 0.2, distance: 17, pitch: 0.05, aside: 0, turn: -2.2 }), []);
  const powers = useMemo(() => LAYERS.map(() => ({ value: 0 })), []);
  const beams = useMemo(() => ({ value: 0, height: 1, base: 0 }), []);
  const { size, gl } = useThree();
  const still = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  // Drag sideways to turn the stack. Vertical drags still scroll the page.
  useEffect(() => {
    const el = gl.domElement;
    el.style.touchAction = "pan-y";
    let from: number | null = null;
    const down = (e: PointerEvent) => (from = e.clientX);
    const move = (e: PointerEvent) => {
      if (from === null) return;
      spin.current += (e.clientX - from) * 0.008;
      from = e.clientX;
    };
    const up = () => (from = null);
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [gl]);

  useFrame(({ clock, pointer, camera }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1);
    const { active, open, aside } = state.current;
    const close = active >= 0;
    const aspect = size.width / size.height;
    const wide = size.width >= 1024;
    const ease = (from: number, to: number, speed = 3) => (still ? to : THREE.MathUtils.damp(from, to, speed, delta));
    if (!still) clockUniform.value += delta;

    const heights: number[] = [];
    let y = 0;
    for (let i = LAYERS.length - 1; i >= 0; i--) {
      heights[i] = y;
      // The layer above the one in view lifts well clear of the camera.
      if (i > 0) y += CLOSED[i] + open * 0.5 + (i === active ? 2.9 : 0);
    }
    const middle = (y - 0.25) / 2;

    layers.current.forEach((layer, i) => {
      const bob = still ? 0 : Math.sin(clock.elapsedTime * 0.7 + i * 0.8) * 0.03 * open;
      layer.position.y = ease(layer.position.y, heights[i] + bob);
      powers[i].value = ease(powers[i].value, close ? (i === active ? 1.15 : 0.25) : 0.75);
    });
    beams.base = layers.current[5].position.y;
    beams.height = layers.current[0].position.y - beams.base;
    beams.value = ease(beams.value, close ? 0.7 : open);

    // The camera orbits a point on the stack; everything below is eased, so scrolling feels like a dolly shot.
    look.y = ease(look.y, close ? heights[active] : middle);
    look.pitch = ease(look.pitch, close ? 0.68 : 0.4);
    const whole = Math.max(15.4, wide ? 23 / aspect : 13 / Math.min(1, aspect / 0.95));
    look.distance = ease(look.distance, close ? (wide ? 9.6 : Math.max(10.5, 11 / aspect)) : whole, 2.4);
    look.aside = ease(look.aside, wide ? aside : 0);
    if (!still) spin.current = THREE.MathUtils.damp(spin.current, 0, 0.3, delta);
    const drift = still ? 0 : Math.sin(clock.elapsedTime * 0.2) * 0.12;
    look.turn = ease(look.turn, (close ? -0.55 - (active % 2) * 0.3 : -0.78) + drift + spin.current + (still ? 0 : pointer.x * 0.12));
    group.current.rotation.y = look.turn;

    const tilt = look.pitch - (still ? 0 : pointer.y * 0.04);
    camera.position.set(0, look.y + Math.sin(tilt) * look.distance, Math.cos(tilt) * look.distance);
    camera.lookAt(0, look.y, 0);
    // Shift the picture rather than the object, so perspective stays natural.
    (camera as THREE.PerspectiveCamera).setViewOffset(
      size.width, size.height, -look.aside * size.width * 0.225, wide ? 0 : -size.height * 0.07, size.width, size.height
    );
  });

  return (
    <group ref={group}>
      {LAYERS.map((Layer, i) => (
        <group
          key={StackLayers[i].id}
          ref={(el) => {
            if (el) layers.current[i] = el;
          }}
          onClick={(e) => {
            e.stopPropagation();
            if (e.delta < 6) onPick(i);
          }}
          onPointerOver={() => (gl.domElement.style.cursor = "pointer")}
          onPointerOut={() => (gl.domElement.style.cursor = "")}
        >
          <Layer power={powers[i]} />
          {i < 5 && <Spill colour={i % 2 ? "#ff9a5c" : "#4fe0c2"} power={powers[i]} />}
        </group>
      ))}
      <Beams open={beams} />
    </group>
  );
};

/** Dust in the light. */
const Dust = () => {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => Float32Array.from({ length: 420 }, (_, i) => (Math.random() - 0.5) * [15, 9, 9][i % 3]), []);
  useFrame(() => {
    points.current.rotation.y = clockUniform.value * 0.015;
  });
  return (
    <points ref={points} position-y={2} raycast={() => null}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} color="#a9f5e3" transparent opacity={0.5} depthWrite={false} />
    </points>
  );
};

const StackScene = ({ state, running, onPick }: { state: MutableRefObject<StackState>; running: boolean; onPick: (index: number) => void }) => {
  const dark = useTheme().resolvedTheme !== "light";
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      shadows
      dpr={[1, dpr]}
      frameloop={running ? "always" : "never"}
      camera={{ position: [0, 6, 16], fov: 28, near: 0.5, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      {/* Slower machines drop resolution before they drop frames. */}
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <directionalLight
        position={[4.5, 12, 3]}
        intensity={dark ? 2.4 : 3.2}
        color="#fff1e2"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-SIDE}
        shadow-camera-right={SIDE}
        shadow-camera-top={SIDE + 2}
        shadow-camera-bottom={-SIDE - 2}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <pointLight position={[-6, 3, -4]} intensity={dark ? 90 : 40} color="#54f0cf" />
      <pointLight position={[6, 1, 3]} intensity={dark ? 45 : 20} color="#ff9c60" />
      {/* Studio strip lights, built in the scene so nothing is downloaded. They give the metal its edges. */}
      <Environment resolution={256} frames={1} key={String(dark)}>
        <color attach="background" args={[dark ? "#1b3a32" : "#b9c8c2"]} />
        <Lightformer intensity={0.85} position={[0, 7, -7]} target={[0, 0, 0]} scale={[13, 5, 1]} />
        <Lightformer intensity={4} position={[-2, 9, -1]} target={[0, 0, 0]} scale={[8, 1.2, 1]} />
        <Lightformer intensity={3} position={[0, 6, 4]} rotation-x={Math.PI / 2} scale={[7, 0.6, 1]} />
        <Lightformer intensity={5} position={[-7, 2, 0]} rotation-y={Math.PI / 2} scale={[6, 1, 1]} color="#9ff5e0" />
        <Lightformer intensity={5} position={[7, 2, 2]} rotation-y={-Math.PI / 2} scale={[6, 1.2, 1]} color="#ffbf92" />
        <Lightformer intensity={2.5} position={[0, 1.5, 9]} rotation-y={Math.PI} scale={[9, 1.6, 1]} />
      </Environment>
      <Stack state={state} onPick={onPick} />
      {dark && <Dust />}
    </Canvas>
  );
};

export default StackScene;
