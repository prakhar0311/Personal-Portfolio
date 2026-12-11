"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

type Tile = { label: string; kind: "project" | "skill"; position: THREE.Vector3; quaternion: THREE.Quaternion };

const RADIUS = 1.3;
const TILE_W = 0.34;
const TILE_H = 0.42;

const projectLabels = projects.map((p) => p.title);
const skillLabels = Array.from(
  new Set(
    skillGroups
      .flatMap((g) => g.skills)
      .map((s) => s.replace(/\s*\(.*\)$/, ""))
      .filter((s) => s.length <= 14),
  ),
);

/** Evenly spread tiles over a sphere (Fibonacci lattice), each facing outward. */
function buildTiles(count: number): Tile[] {
  const tiles: Tile[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  const up = new THREE.Vector3(0, 1, 0);
  const m = new THREE.Matrix4();
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    const dir = new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r);
    const position = dir.clone().multiplyScalar(RADIUS);
    m.lookAt(position.clone().multiplyScalar(2), position, up);
    const quaternion = new THREE.Quaternion().setFromRotationMatrix(m);
    // Projects are spread through the lattice so each face of the sphere shows one.
    const isProject = i % Math.floor(count / projectLabels.length / 2) === 3;
    const label = isProject
      ? projectLabels[Math.floor(i / 3) % projectLabels.length]
      : skillLabels[i % skillLabels.length];
    tiles.push({ label, kind: isProject ? "project" : "skill", position, quaternion });
  }
  return tiles;
}

const darkPairs: [string, string][] = [
  ["#2e1065", "#6d28d9"],
  ["#0c4a6e", "#0891b2"],
  ["#312e81", "#4f46e5"],
  ["#4a044e", "#a21caf"],
  ["#111827", "#374151"],
];
const lightPairs: [string, string][] = [
  ["#ede9fe", "#c4b5fd"],
  ["#cffafe", "#67e8f9"],
  ["#e0e7ff", "#a5b4fc"],
  ["#fae8ff", "#f0abfc"],
  ["#f8fafc", "#e2e8f0"],
];

function drawTile(label: string, kind: Tile["kind"], index: number, dark: boolean, font: string) {
  const w = 256;
  const h = 316;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const pairs = dark ? darkPairs : lightPairs;
  const [c1, c2] = kind === "project" ? (dark ? ["#f5f3ff", "#c4b5fd"] : ["#1e1b4b", "#6d28d9"]) : pairs[index % pairs.length];

  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(6, 6, w - 12, h - 12, 26);
  ctx.fill();

  // Soft highlight
  const hl = ctx.createRadialGradient(w * 0.25, h * 0.15, 0, w * 0.25, h * 0.15, w * 0.9);
  hl.addColorStop(0, "rgba(255,255,255,0.35)");
  hl.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = hl;
  ctx.fill();

  const ink = kind === "project" ? (dark ? "#1e1b4b" : "#f5f3ff") : dark ? "#f8fafc" : "#1e1b4b";
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.6;
  ctx.font = `500 20px ${font}`;
  ctx.textBaseline = "top";
  ctx.fillText(kind === "project" ? "PROJECT" : String(index + 1).padStart(2, "0"), 24, 24);
  ctx.globalAlpha = 1;

  // Label, wrapped onto up to two lines
  const size = kind === "project" ? 40 : 36;
  ctx.font = `600 ${size}px ${font}`;
  ctx.textBaseline = "alphabetic";
  const words = label.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > w - 48 && line) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  lines.push(line);
  lines.slice(-2).forEach((l, i, arr) => ctx.fillText(l, 24, h - 30 - (arr.length - 1 - i) * (size + 4)));

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function setCursor(state: "play" | null) {
  if (state) document.documentElement.dataset.cursor = state;
  else delete document.documentElement.dataset.cursor;
}

/**
 * A slowly spinning sphere of tiles naming the projects and technologies.
 * Drag to spin it; hover lifts a tile; clicking a project tile jumps to Projects.
 */
export function OrbitSphere({ dark, reducedMotion }: { dark: boolean; reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const velocity = useRef(new THREE.Vector2(0, 0.12));
  const dragging = useRef<{ x: number; y: number } | null>(null);
  const hovered = useRef<number | null>(null);
  const meshes = useRef<(THREE.Mesh | null)[]>([]);

  const tiles = useMemo(() => buildTiles(46), []);
  const geometry = useMemo(() => new THREE.PlaneGeometry(TILE_W, TILE_H), []);

  const textures = useMemo(() => {
    const font = getComputedStyle(document.body).fontFamily || "sans-serif";
    return tiles.map((t, i) => drawTile(t.label, t.kind, i, dark, font));
  }, [tiles, dark]);

  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  // Release a drag anywhere on the page.
  useEffect(() => {
    const up = () => {
      dragging.current = null;
    };
    const move = (e: PointerEvent) => {
      const d = dragging.current;
      if (!d) return;
      velocity.current.set((e.clientY - d.y) * 0.004, (e.clientX - d.x) * 0.006);
      dragging.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("pointerup", up);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    if (!reducedMotion) {
      g.rotation.y += velocity.current.y * delta * 6;
      g.rotation.x = THREE.MathUtils.clamp(g.rotation.x + velocity.current.x * delta * 6, -0.6, 0.6);
      // Ease back to a gentle idle spin.
      if (!dragging.current) {
        velocity.current.x *= Math.exp(-delta * 2);
        velocity.current.y = THREE.MathUtils.lerp(velocity.current.y, 0.02, 1 - Math.exp(-delta * 1.2));
      }
    }
    meshes.current.forEach((mesh, i) => {
      if (!mesh) return;
      const target = hovered.current === i ? 1.08 : 1;
      const s = THREE.MathUtils.lerp(mesh.scale.x, target, 1 - Math.exp(-delta * 12));
      mesh.scale.setScalar(s);
    });
  });

  function onDown(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    dragging.current = { x: e.clientX, y: e.clientY };
  }

  function onTileClick(e: ThreeEvent<MouseEvent>, tile: Tile) {
    e.stopPropagation();
    if (tile.kind === "project" && e.delta < 6) {
      document.getElementById("projects")?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  }

  return (
    <group ref={group} rotation={[0.25, 0, 0]} onPointerDown={onDown}>
      {/* Core that hides the tiles on the far side */}
      <mesh scale={RADIUS * 0.97}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial color={dark ? "#0b0a1f" : "#ece9f7"} roughness={0.6} metalness={0.2} />
      </mesh>

      {tiles.map((tile, i) => (
        <mesh
          key={i}
          ref={(m) => {
            meshes.current[i] = m;
          }}
          geometry={geometry}
          position={tile.position}
          quaternion={tile.quaternion}
          onClick={(e) => onTileClick(e, tile)}
          onPointerOver={(e) => {
            e.stopPropagation();
            hovered.current = i;
            setCursor("play");
          }}
          onPointerOut={() => {
            if (hovered.current === i) hovered.current = null;
            setCursor(null);
          }}
        >
          <meshStandardMaterial
            map={textures[i]}
            emissiveMap={textures[i]}
            emissive="#ffffff"
            emissiveIntensity={dark ? 0.35 : 0.15}
            roughness={0.35}
            metalness={0.1}
            transparent
            side={THREE.FrontSide}
          />
        </mesh>
      ))}
    </group>
  );
}
