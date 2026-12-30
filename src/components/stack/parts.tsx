"use client";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { StackLayers } from "../../constants";
import { boardTextures, etched, glowTexture, screenTexture, seeded } from "./textures";

export const SIDE = 3.7;
const THICK = 0.09;
const TOP = THICK + 0.012;

/** Shared by every shader in the scene, advanced once per frame. */
export const clockUniform = { value: 0 };

type Rect = [x: number, z: number, w: number, d: number];

const slab = (side: number, thick: number, radius = 0.2) => {
  const h = side / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-h + radius, -h);
  shape.lineTo(h - radius, -h);
  shape.absarc(h - radius, -h + radius, radius, -Math.PI / 2, 0, false);
  shape.lineTo(h, h - radius);
  shape.absarc(h - radius, h - radius, radius, 0, Math.PI / 2, false);
  shape.lineTo(-h + radius, h);
  shape.absarc(-h + radius, h - radius, radius, Math.PI / 2, Math.PI, false);
  shape.lineTo(-h, -h + radius);
  shape.absarc(-h + radius, -h + radius, radius, Math.PI, Math.PI * 1.5, false);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: thick, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2, curveSegments: 10,
  });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
};

const Slab = ({ thick = THICK, radius, children }: { thick?: number; radius?: number; children: React.ReactNode }) => {
  const geometry = useMemo(() => slab(SIDE, thick, radius), [thick, radius]);
  return <mesh geometry={geometry} castShadow receiveShadow>{children}</mesh>;
};

export const Copper = ({ rough = 0.24 }) => <meshStandardMaterial color="#f29a68" metalness={0.9} roughness={rough} />;
const Steel = ({ rough = 0.2 }) => <meshStandardMaterial color="#cfdcd7" metalness={1} roughness={rough} />;

const UNIT = new THREE.BoxGeometry(1, 1, 1);

/** Many small boxes in one draw call. */
const Boxes = ({ items, children }: { items: [number, number, number, number, number, number][]; children: React.ReactNode }) => {
  const mesh = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    items.forEach(([x, y, z, w, h, d], i) => mesh.current.setMatrixAt(i, m.makeScale(w, h, d).setPosition(x, y + h / 2, z)));
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.computeBoundingSphere();
  }, [items]);
  return (
    <instancedMesh ref={mesh} args={[UNIT, undefined, items.length]} receiveShadow raycast={() => null}>
      {children}
    </instancedMesh>
  );
};

/** Capacitors and resistors, scattered on a grid and kept clear of the big parts. */
const SmallParts = ({ seed, clear }: { seed: number; clear: Rect[] }) => {
  const { bodies, dark, ends } = useMemo(() => {
    const next = seeded(seed);
    const bodies = [], dark = [], ends = [];
    for (let gx = -1.5; gx <= 1.5; gx += 0.15) {
      for (let gz = -1.5; gz <= 1.4; gz += 0.15) {
        if (next() > 0.55 || clear.some(([x, z, w, d]) => Math.abs(gx - x) < w / 2 + 0.12 && Math.abs(gz - z) < d / 2 + 0.12)) continue;
        const along = next() > 0.5;
        const [long, short, tall] = next() > 0.8 ? [0.11, 0.075, 0.075] : [0.075, 0.042, 0.035];
        (next() > 0.5 ? bodies : dark).push([gx, 0, gz, along ? long : short, tall, along ? short : long]);
        for (const s of [-1, 1]) {
          const off = (s * long) / 2;
          ends.push([gx + (along ? off : 0), 0, gz + (along ? 0 : off), along ? 0.02 : short + 0.004, tall + 0.003, along ? short + 0.004 : 0.02]);
        }
      }
    }
    return { bodies, dark, ends };
  }, [seed, clear]);
  return (
    <>
      <Boxes items={bodies}><meshStandardMaterial color="#b48a62" roughness={0.5} /></Boxes>
      <Boxes items={dark}><meshStandardMaterial color="#151a19" roughness={0.35} /></Boxes>
      <Boxes items={ends}><Steel rough={0.3} /></Boxes>
    </>
  );
};

const Chip = ({ at: [x, z, w, d], label, tall = 0.13, metal = false }: { at: Rect; label: string; tall?: number; metal?: boolean }) => {
  const face = useMemo(
    () => (metal ? etched(label, w, d, "#aebbb6", "#34413d") : etched(label, w, d)),
    [label, w, d, metal]
  );
  useEffect(() => () => face.dispose(), [face]);
  const pins = useMemo(() => {
    const list: [number, number, number, number, number, number][] = [];
    for (let p = -w / 2 + 0.06; p < w / 2 - 0.03; p += 0.06) for (const s of [-1, 1]) list.push([x + p, 0, z + s * (d / 2 + 0.03), 0.026, 0.035, 0.08]);
    for (let p = -d / 2 + 0.06; p < d / 2 - 0.03; p += 0.06) for (const s of [-1, 1]) list.push([x + s * (w / 2 + 0.03), 0, z + p, 0.08, 0.035, 0.026]);
    return list;
  }, [x, z, w, d]);
  return (
    <>
      <RoundedBox args={[w, tall, d]} radius={0.018} smoothness={2} position={[x, tall / 2 + 0.015, z]} castShadow receiveShadow>
        {metal ? <Steel rough={0.32} /> : <meshStandardMaterial color="#0c1110" roughness={0.42} metalness={0.2} />}
      </RoundedBox>
      <mesh rotation-x={-Math.PI / 2} position={[x, tall + 0.0165, z]} receiveShadow>
        <planeGeometry args={[w - 0.05, d - 0.05]} />
        <meshStandardMaterial map={face} roughness={metal ? 0.3 : 0.45} metalness={metal ? 0.85 : 0.2} />
      </mesh>
      <Boxes items={pins}><Steel /></Boxes>
    </>
  );
};

/** Circuit board whose copper traces carry pulses of light outward from the centre. */
const Board = ({ index, clear, power, children }: { index: number; clear: Rect[]; power: { value: number }; children: React.ReactNode }) => {
  const { map, mask } = useMemo(() => boardTextures(StackLayers[index].name, 5003 + index * 1471), [index]);
  useEffect(() => () => { map.dispose(); mask.dispose(); }, [map, mask]);

  const wire = useMemo(
    () => (shader: { uniforms: Record<string, unknown>; fragmentShader: string }) => {
      shader.uniforms.uTime = clockUniform;
      shader.uniforms.uPower = power;
      shader.fragmentShader = `uniform float uTime;\nuniform float uPower;\n${shader.fragmentShader}`.replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        vec2 fromCentre = abs(vRoughnessMapUv - 0.5) * 2.0;
        float travel = fract(max(fromCentre.x, fromCentre.y) * 1.25 - uTime * 0.22);
        float pulse = smoothstep(0.55, 0.97, travel) * (1.0 - smoothstep(0.97, 1.0, travel));
        float live = texture2D(roughnessMap, vRoughnessMapUv).r;
        totalEmissiveRadiance += live * mix(vec3(0.95, 0.42, 0.16), vec3(0.35, 1.0, 0.82), pulse) * (0.05 + pulse * 1.9) * uPower;`
      );
    },
    [power]
  );

  return (
    <>
      <Slab><meshStandardMaterial color="#0b3a30" roughness={0.35} /></Slab>
      <mesh rotation-x={-Math.PI / 2} position-y={TOP + 0.002} receiveShadow>
        <planeGeometry args={[SIDE - 0.1, SIDE - 0.1]} />
        <meshPhysicalMaterial map={map} roughnessMap={mask} metalnessMap={mask} metalness={1} roughness={1} clearcoat={0.35} clearcoatRoughness={0.25} envMapIntensity={0.65} onBeforeCompile={wire} />
      </mesh>
      <group position-y={TOP + 0.003}>
        <SmallParts seed={911 + index * 77} clear={clear} />
        {children}
      </group>
    </>
  );
};

type LayerProps = { power: { value: number } };

const Interface = () => {
  const screen = useMemo(() => screenTexture(), []);
  useEffect(() => () => screen.dispose(), [screen]);
  return (
    <>
      <Slab thick={0.12}><meshStandardMaterial color="#26322f" metalness={0.9} roughness={0.25} /></Slab>
      <mesh rotation-x={-Math.PI / 2} position-y={0.136}>
        <planeGeometry args={[SIDE - 0.2, SIDE - 0.2]} />
        <meshPhysicalMaterial color="#000000" emissive="#ffffff" emissiveMap={screen} emissiveIntensity={1.15} roughness={0.2} envMapIntensity={0.35} />
      </mesh>
    </>
  );
};

const SERVICES: [Rect, string][] = [
  [[0, 0, 1.15, 1.15], "Node.js"], [[-1.15, -1.1, 0.62, 0.62], "REST"], [[0, -1.2, 0.85, 0.42], "Webhooks"], [[1.15, -1.1, 0.62, 0.62], "Payments"],
  [[-1.22, 0.05, 0.48, 0.9], "Queue"], [[1.22, 0.05, 0.48, 0.9], "Auth"], [[0.1, 1.2, 0.85, 0.42], "WebSocket"], [[1.15, 1.15, 0.62, 0.5], "ERP"],
];
const LABEL: Rect = [-1.15, 1.5, 1.3, 0.4];
const servicesClear = [...SERVICES.map(([r]) => r), LABEL];
const Services = ({ power }: LayerProps) => (
  <Board index={1} power={power} clear={servicesClear}>
    {SERVICES.map(([at, label], i) => <Chip key={label} at={at} label={label} metal={i === 0} tall={i === 0 ? 0.2 : 0.12} />)}
  </Board>
);

const MEMORY: Rect[] = [[-1.2, -0.42, 0.34, 0.7], [-1.2, 0.42, 0.34, 0.7], [1.2, -0.42, 0.34, 0.7], [1.2, 0.42, 0.34, 0.7]];
const intelligenceClear: Rect[] = [[0, 0, 1.9, 1.9], ...MEMORY, [-0.6, -1.35, 0.8, 0.34], [0.6, -1.35, 0.8, 0.34], [0.7, 1.35, 0.8, 0.34], LABEL];
const Intelligence = ({ power }: LayerProps) => {
  const face = useMemo(() => etched("LLM", 1, 1, "#b4c0bb", "#2c3835"), []);
  return (
    <Board index={2} power={power} clear={intelligenceClear}>
      <RoundedBox args={[1.8, 0.09, 1.8]} radius={0.02} position-y={0.045} castShadow receiveShadow>
        <meshStandardMaterial color="#0d2a24" roughness={0.3} />
      </RoundedBox>
      {/* Light escaping from under the heat spreader. */}
      <mesh position-y={0.105}>
        <boxGeometry args={[1.37, 0.035, 1.37]} />
        <meshBasicMaterial color="#8dffe5" toneMapped={false} />
      </mesh>
      <RoundedBox args={[1.32, 0.13, 1.32]} radius={0.04} smoothness={3} position-y={0.185} castShadow receiveShadow>
        <Steel rough={0.26} />
      </RoundedBox>
      <mesh rotation-x={-Math.PI / 2} position-y={0.2515} receiveShadow>
        <planeGeometry args={[1.18, 1.18]} />
        <meshStandardMaterial map={face} metalness={0.85} roughness={0.28} />
      </mesh>
      {MEMORY.map((at, i) => <Chip key={i} at={at} label="Vector" tall={0.1} />)}
      <Chip at={[-0.6, -1.35, 0.8, 0.34]} label="RAG" tall={0.09} />
      <Chip at={[0.6, -1.35, 0.8, 0.34]} label="Agents" tall={0.09} />
      <Chip at={[0.7, 1.35, 0.8, 0.34]} label="Whisper" tall={0.09} />
    </Board>
  );
};

const PLATTERS: [number, number][] = [[-0.82, -0.75], [0.82, 0.72]];
const dataClear: Rect[] = [[-0.82, -0.75, 1.4, 1.4], [0.82, 0.72, 1.4, 1.4], [0.85, -0.85, 1.05, 0.95], [-0.85, 0.35, 0.95, 0.5], [-0.85, 0.98, 0.95, 0.42], LABEL];
const Data = ({ power }: LayerProps) => (
  <Board index={3} power={power} clear={dataClear}>
    {PLATTERS.map(([x, z]) => (
      <group key={x} position={[x, 0, z]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position-y={0.07 + i * 0.11} castShadow receiveShadow>
            <cylinderGeometry args={[0.68, 0.68, 0.028, 72]} />
            <Steel rough={0.16} />
          </mesh>
        ))}
        <mesh position-y={0.17} castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.34, 40]} />
          <Copper />
        </mesh>
      </group>
    ))}
    <Chip at={[0.85, -0.85, 1.05, 0.95]} label="PostgreSQL" tall={0.15} />
    <Chip at={[-0.85, 0.35, 0.95, 0.5]} label="MongoDB" />
    <Chip at={[-0.85, 0.98, 0.95, 0.42]} label="Redis" />
  </Board>
);

const cloudClear: Rect[] = [[0, -0.92, 3.1, 0.95], [0, 0.28, 3.1, 0.95], [0.05, 1.28, 0.75, 0.42], [1.1, 1.28, 0.75, 0.42], LABEL];
const Cloud = ({ power }: LayerProps) => {
  const { blades, lights } = useMemo(() => {
    const blades = [], lights = [];
    for (const z of [-0.92, 0.28]) {
      for (let i = 0; i < 17; i++) {
        const x = -1.44 + i * 0.18;
        blades.push([x, 0, z, 0.12, 0.52, 0.84]);
        for (let k = 0; k < 5; k++) lights.push([x, 0.1 + k * 0.08, z + 0.423, 0.05, 0.03, 0.01]);
      }
    }
    return { blades, lights };
  }, []);
  const material = useRef<THREE.MeshBasicMaterial>(null);
  // Each status light blinks on its own schedule.
  const blink = useMemo(
    () => (shader: { uniforms: Record<string, unknown>; vertexShader: string; fragmentShader: string }) => {
      shader.uniforms.uTime = clockUniform;
      shader.vertexShader = `varying float vSeed;\n${shader.vertexShader}`.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvSeed = fract(sin(dot(instanceMatrix[3].xyz, vec3(12.98, 78.23, 37.7))) * 43758.5);"
      );
      shader.fragmentShader = `uniform float uTime;\nvarying float vSeed;\n${shader.fragmentShader}`.replace(
        "#include <color_fragment>",
        "#include <color_fragment>\ndiffuseColor.rgb = (vSeed > 0.86 ? vec3(1.0, 0.5, 0.18) : vec3(0.3, 1.0, 0.8)) * (0.25 + step(0.35, fract(vSeed * 7.0 + uTime * (0.2 + vSeed * 0.7))));"
      );
    },
    []
  );
  return (
    <Board index={4} power={power} clear={cloudClear}>
      <Boxes items={blades as never}><meshStandardMaterial color="#43524e" metalness={0.8} roughness={0.36} /></Boxes>
      <Boxes items={lights as never}><meshBasicMaterial ref={material} toneMapped={false} onBeforeCompile={blink} /></Boxes>
      <Chip at={[0.05, 1.28, 0.75, 0.42]} label="AWS" />
      <Chip at={[1.1, 1.28, 0.75, 0.42]} label="Docker" />
    </Board>
  );
};

const Foundations = () => {
  const fins = useMemo(
    () => Array.from({ length: 25 }, (_, i): [number, number, number, number, number, number] => [-1.62 + i * 0.135, -0.5, 0, 0.045, 0.5, 3.4]),
    []
  );
  return (
    <>
      <Slab thick={0.16}><Copper rough={0.3} /></Slab>
      <Boxes items={fins}><Copper rough={0.3} /></Boxes>
      <group position-y={0.17}>
        {([[-0.85, -0.8, "Architecture"], [0.85, -0.8, "Security"], [-0.85, 0.8, "Algorithms"], [0.85, 0.8, "Embedded"]] as const).map(([x, z, label]) => (
          <Chip key={label} at={[x, z, 1.35, 1.2]} label={label} tall={0.08} />
        ))}
        {[-1.62, 1.62].flatMap((x) => [-1.62, 1.62].map((z) => (
          <mesh key={`${x}${z}`} position={[x, 0.03, z]} castShadow>
            <cylinderGeometry args={[0.09, 0.09, 0.07, 6]} />
            <Steel />
          </mesh>
        )))}
      </group>
    </>
  );
};

export const LAYERS: React.ComponentType<LayerProps>[] = [Interface, Services, Intelligence, Data, Cloud, Foundations];

/** Soft light that spills out between two layers. */
export const Spill = ({ colour, power }: { colour: string; power: { value: number } }) => {
  const glow = useMemo(() => glowTexture(), []);
  const material = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(() => {
    material.current.opacity = 0.1 + power.value * 0.16;
  });
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={-0.06} raycast={() => null}>
      <planeGeometry args={[6.4, 6.4]} />
      <meshBasicMaterial ref={material} map={glow} color={colour} transparent depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} toneMapped={false} />
    </mesh>
  );
};
