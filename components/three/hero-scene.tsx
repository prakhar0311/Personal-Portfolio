"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  PerformanceMonitor,
  RoundedBox,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import { OrbitSphere } from "./orbit-sphere";

export type HeroSceneProps = {
  dark: boolean;
  reducedMotion: boolean;
  active: boolean;
};

type Palette = {
  glass: string;
  metal: string;
  metalness: number;
  accentA: string;
  accentB: string;
  sparkles: string;
  aurora: [string, string, string];
  auroraIntensity: number;
};

const palettes: Record<"dark" | "light", Palette> = {
  dark: {
    glass: "#c4b5fd",
    metal: "#d7dcef",
    metalness: 1,
    accentA: "#8b5cf6",
    accentB: "#22d3ee",
    sparkles: "#a5b4fc",
    aurora: ["#1e1b4b", "#6d28d9", "#0e7490"],
    auroraIntensity: 0.85,
  },
  light: {
    glass: "#ffffff",
    metal: "#e4e7f0",
    metalness: 0.35,
    accentA: "#7c3aed",
    accentB: "#06b6d4",
    sparkles: "#7c3aed",
    aurora: ["#ddd6fe", "#c4b5fd", "#a5f3fc"],
    auroraIntensity: 0.7,
  },
};

/* ------------------------------------------------------------------ */
/* Shared inputs                                                       */
/* ------------------------------------------------------------------ */

/** Normalised pointer position (-1..1) for the whole window. */
function usePointer() {
  const pointer = useRef(new THREE.Vector2());
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return pointer;
}

/** 0 at the top of the page, 1 once the hero has scrolled a full screen away. */
function heroProgress() {
  return Math.min(window.scrollY / window.innerHeight, 1);
}

/* ------------------------------------------------------------------ */
/* Aurora: a full-screen shader drawn behind the objects               */
/* ------------------------------------------------------------------ */

const auroraVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

const auroraFragment = /* glsl */ `
  uniform float uTime;
  uniform float uAspect;
  uniform float uIntensity;
  uniform vec2 uPointer;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 p = vUv - 0.5;
    p.x *= uAspect;
    float t = uTime * 0.045;

    // Domain-warped noise gives slow, silky aurora bands.
    vec2 q = vec2(fbm(p * 1.4 + t), fbm(p * 1.4 - t + 4.7));
    float n = fbm(p * 2.0 + q * 1.9 + uPointer * 0.12);

    vec3 col = mix(uA, uB, smoothstep(0.3, 0.75, n));
    col = mix(col, uC, smoothstep(0.5, 0.9, q.y) * 0.75);

    float bands = smoothstep(0.32, 0.82, n);
    float vignette = smoothstep(1.15, 0.15, length(p * vec2(0.75, 1.15)));
    float alpha = bands * vignette * uIntensity;

    // Fine film grain keeps the gradient from banding.
    alpha += (hash(vUv * 1024.0 + fract(uTime)) - 0.5) * 0.025;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

function Aurora({
  palette,
  pointer,
  reducedMotion,
}: {
  palette: Palette;
  pointer: RefObject<THREE.Vector2>;
  reducedMotion: boolean;
}) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const smoothPointer = useRef(new THREE.Vector2());
  const uniforms = useMemo(
    () => ({
      uTime: { value: 12 },
      uAspect: { value: 1 },
      uIntensity: { value: 1 },
      uPointer: { value: new THREE.Vector2() },
      uA: { value: new THREE.Color() },
      uB: { value: new THREE.Color() },
      uC: { value: new THREE.Color() },
    }),
    [],
  );

  useEffect(() => {
    uniforms.uA.value.set(palette.aurora[0]);
    uniforms.uB.value.set(palette.aurora[1]);
    uniforms.uC.value.set(palette.aurora[2]);
  }, [palette, uniforms]);

  useFrame((state, delta) => {
    const m = material.current;
    if (!m) return;
    if (!reducedMotion) {
      m.uniforms.uTime.value += delta;
      smoothPointer.current.lerp(pointer.current, 1 - Math.exp(-delta * 1.5));
      m.uniforms.uPointer.value.copy(smoothPointer.current);
    }
    m.uniforms.uAspect.value = state.size.width / state.size.height;
    m.uniforms.uIntensity.value = palette.auroraIntensity * (1 - heroProgress() * 0.6);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={auroraVertex}
        fragmentShader={auroraFragment}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Camera rig: pointer parallax + scroll-linked dolly                  */
/* ------------------------------------------------------------------ */

function Rig({
  pointer,
  reducedMotion,
  children,
}: {
  pointer: RefObject<THREE.Vector2>;
  reducedMotion: boolean;
  children: ReactNode;
}) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  // On wide screens the headline sits on the left, so the scene shifts right.
  const { size, viewport } = useThree();
  const offsetX = size.width >= 1024 ? viewport.width * 0.3 : 0;

  useFrame((state, delta) => {
    const g = inner.current;
    const o = outer.current;
    if (!g || !o) return;
    const k = 1 - Math.exp(-delta * 2.2);

    // Scroll: the scene drifts up, turns and the camera pushes in as the hero leaves.
    const s = heroProgress();
    o.position.y = THREE.MathUtils.lerp(o.position.y, s * 1.6, k * 2);
    o.rotation.z = THREE.MathUtils.lerp(o.rotation.z, s * 0.25, k * 2);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 6.2 - s * 1.4, k * 2);

    if (reducedMotion) return;
    const p = pointer.current;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, p.x * 0.35, k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -p.y * 0.22, k);
    g.position.x = THREE.MathUtils.lerp(g.position.x, p.x * 0.25, k);
    g.position.y = THREE.MathUtils.lerp(g.position.y, p.y * 0.15, k);
  });

  return (
    <group position-x={offsetX}>
      <group ref={outer}>
        <group ref={inner}>{children}</group>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Toys: objects that respond to hover and clicks                      */
/* ------------------------------------------------------------------ */

function setCursor(state: "play" | null) {
  if (state) document.documentElement.dataset.cursor = state;
  else delete document.documentElement.dataset.cursor;
}

/** Wraps an object so it swells on hover and spins + hops when clicked. */
function Toy({ children, reducedMotion }: { children: ReactNode; reducedMotion: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const hovered = useRef(false);
  const spin = useRef(new THREE.Vector3());
  const hop = useRef(0);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const target = hovered.current ? 1.18 : 1;
    const s = THREE.MathUtils.lerp(g.scale.x, target, 1 - Math.exp(-delta * 10));
    g.scale.setScalar(s);
    g.rotation.x += spin.current.x * delta;
    g.rotation.y += spin.current.y * delta;
    spin.current.multiplyScalar(Math.exp(-delta * 1.8));
    hop.current *= Math.exp(-delta * 4);
    g.position.y = Math.sin(hop.current * Math.PI) * 0.35 * hop.current;
  });

  function onClick(e: ThreeEvent<MouseEvent>) {
    e.stopPropagation();
    if (reducedMotion) return;
    spin.current.set((Math.random() - 0.5) * 14, 10 + Math.random() * 8, 0);
    hop.current = 1;
  }

  return (
    <group
      ref={ref}
      onClick={onClick}
      onPointerOver={(e) => {
        e.stopPropagation();
        hovered.current = true;
        setCursor("play");
      }}
      onPointerOut={() => {
        hovered.current = false;
        setCursor(null);
      }}
    >
      {children}
    </group>
  );
}

function Ring({ palette, reducedMotion }: { palette: Palette; reducedMotion: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.z += delta * 0.08;
  });
  return (
    <mesh ref={ref} rotation={[1.2, 0.25, 0]} scale={2.1} raycast={() => null}>
      <torusGeometry args={[1, 0.012, 16, 200]} />
      <meshStandardMaterial color={palette.accentB} emissive={palette.accentB} emissiveIntensity={0.9} toneMapped={false} />
    </mesh>
  );
}

function Shapes({ palette, reducedMotion }: { palette: Palette; reducedMotion: boolean }) {
  const speed = reducedMotion ? 0 : 1.6;
  const glassMat = useMemo(
    () => ({
      color: palette.glass,
      roughness: 0.05,
      metalness: 0,
      transmission: 1,
      thickness: 0.8,
      ior: 1.45,
      clearcoat: 1,
      attenuationColor: palette.accentA,
      attenuationDistance: 1.4,
    }),
    [palette],
  );

  return (
    <>
      <Float speed={speed} rotationIntensity={1.2} floatIntensity={1.4} position={[1.75, 1.15, -0.4]}>
        <Toy reducedMotion={reducedMotion}>
          <mesh scale={0.32}>
            <torusKnotGeometry args={[1, 0.32, 160, 24]} />
            <meshPhysicalMaterial {...glassMat} />
          </mesh>
        </Toy>
      </Float>

      <Float speed={speed * 0.9} rotationIntensity={1.6} floatIntensity={1.2} position={[-1.7, -1.25, 0.2]}>
        <Toy reducedMotion={reducedMotion}>
          <RoundedBox args={[0.7, 0.7, 0.7]} radius={0.14} smoothness={4} rotation={[0.5, 0.6, 0]}>
            <meshPhysicalMaterial color={palette.metal} metalness={palette.metalness} roughness={0.18} clearcoat={1} />
          </RoundedBox>
        </Toy>
      </Float>

      <Float speed={speed * 1.2} rotationIntensity={2} floatIntensity={1.6} position={[-1.55, 1.45, -1]}>
        <Toy reducedMotion={reducedMotion}>
          <mesh scale={0.36}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={palette.accentA} wireframe emissive={palette.accentA} emissiveIntensity={0.6} />
          </mesh>
        </Toy>
      </Float>

      <Float speed={speed * 1.1} rotationIntensity={0.6} floatIntensity={2} position={[1.65, -1.3, 0.6]}>
        <Toy reducedMotion={reducedMotion}>
          <mesh scale={0.22}>
            <sphereGeometry args={[1, 48, 48]} />
            <meshPhysicalMaterial color={palette.accentB} emissive={palette.accentB} emissiveIntensity={0.5} roughness={0.2} clearcoat={1} />
          </mesh>
        </Toy>
      </Float>

      <Float speed={speed * 0.8} rotationIntensity={1} floatIntensity={1} position={[0.9, 2.05, -1.6]}>
        <mesh scale={0.14}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshPhysicalMaterial color={palette.accentA} emissive={palette.accentA} emissiveIntensity={0.7} />
        </mesh>
      </Float>

      <Float speed={speed} rotationIntensity={1.4} floatIntensity={1.3} position={[-0.6, -1.9, -0.8]}>
        <Toy reducedMotion={reducedMotion}>
          <mesh rotation={[0.8, 0.2, 0.4]} scale={0.34}>
            <torusGeometry args={[1, 0.38, 32, 64]} />
            <meshPhysicalMaterial color={palette.metal} metalness={palette.metalness} roughness={0.25} clearcoat={1} />
          </mesh>
        </Toy>
      </Float>
    </>
  );
}

function Lights({ palette, dark }: { palette: Palette; dark: boolean }) {
  return (
    <>
      <ambientLight intensity={dark ? 0.25 : 0.7} />
      <directionalLight position={[4, 5, 3]} intensity={dark ? 1.2 : 1.6} />
      <pointLight position={[-4, -2, 2]} intensity={dark ? 18 : 8} color={palette.accentA} />
      <pointLight position={[4, -1, 3]} intensity={dark ? 14 : 6} color={palette.accentB} />
      {/* Local studio environment — no network request for an HDR file. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={dark ? 2 : 3} position={[0, 5, -6]} scale={[12, 3, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={dark ? 3 : 2} position={[-6, 0, 0]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} color={palette.accentA} />
        <Lightformer form="rect" intensity={dark ? 3 : 2} position={[6, 0, 0]} rotation-y={-Math.PI / 2} scale={[8, 2, 1]} color={palette.accentB} />
        <Lightformer form="ring" intensity={1.5} position={[0, 0, 6]} scale={4} color="#ffffff" />
      </Environment>
    </>
  );
}

export default function HeroScene({ dark, reducedMotion, active }: HeroSceneProps) {
  const pointer = usePointer();
  const [dpr, setDpr] = useState(1.5);
  const palette = palettes[dark ? "dark" : "light"];

  useEffect(() => () => setCursor(null), []);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? (reducedMotion ? "demand" : "always") : "never"}
      aria-hidden
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(Math.min(window.devicePixelRatio, 1.75))} />
      <Aurora palette={palette} pointer={pointer} reducedMotion={reducedMotion} />
      <Lights palette={palette} dark={dark} />
      <Rig pointer={pointer} reducedMotion={reducedMotion}>
        <OrbitSphere dark={dark} reducedMotion={reducedMotion} />
        <Ring palette={palette} reducedMotion={reducedMotion} />
        <Shapes palette={palette} reducedMotion={reducedMotion} />
        <Sparkles count={60} scale={[8, 5, 4]} size={2} speed={reducedMotion ? 0 : 0.3} opacity={dark ? 0.7 : 0.45} color={palette.sparkles} />
      </Rig>
    </Canvas>
  );
}
