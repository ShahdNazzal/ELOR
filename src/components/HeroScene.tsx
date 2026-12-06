"use client";

/**
 * ELOR hero — a small, intentional 3D composition:
 * a floating invitation card + a website mockup + an orbiting violet ring.
 * Textures are painted on <canvas> (so the Arabic is real text, shaped by the browser).
 * Light on resources: no env-map download, no shadow maps, ~10 meshes.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const COLORS = {
  ivory: "#F3EFE7",
  ivoryDeep: "#E9E2D3",
  ink: "#292820",
  inkSoft: "#3A392E",
  violet: "#6B61A6",
  violetDeep: "#51488A",
  violetSoft: "#B7AFDC",
  violetMist: "#DCD7EE",
};

/* ───────────────────────── canvas-painted textures ───────────────────────── */

function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  return [c, c.getContext("2d")!] as const;
}

function toTexture(c: HTMLCanvasElement, renderer?: THREE.WebGLRenderer) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 4;
  t.needsUpdate = true;
  return t;
}

function archPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  const r = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

function paintInvitation() {
  const W = 1024, H = 1452;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = COLORS.ivory; ctx.fillRect(0, 0, W, H);
  // soft paper vignette
  const g = ctx.createRadialGradient(W / 2, H * 0.4, 100, W / 2, H / 2, H * 0.8);
  g.addColorStop(0, "rgba(255,255,255,0.35)"); g.addColorStop(1, "rgba(120,100,70,0.10)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // double frame
  ctx.strokeStyle = COLORS.ink; ctx.lineWidth = 3; ctx.strokeRect(48, 48, W - 96, H - 96);
  ctx.strokeStyle = COLORS.violet; ctx.lineWidth = 1.5; ctx.strokeRect(68, 68, W - 136, H - 136);

  // arch window with violet gradient
  const aw = 360, ah = 470, ax = (W - aw) / 2, ay = 140;
  archPath(ctx, ax, ay, aw, ah);
  const ag = ctx.createLinearGradient(ax, ay, ax + aw, ay + ah);
  ag.addColorStop(0, "#8F86C6"); ag.addColorStop(0.55, COLORS.violet); ag.addColorStop(1, COLORS.violetDeep);
  ctx.fillStyle = ag; ctx.fill();
  // inner arch line
  archPath(ctx, ax + 22, ay + 22, aw - 44, ah - 44);
  ctx.strokeStyle = "rgba(243,239,231,0.55)"; ctx.lineWidth = 2; ctx.stroke();
  // sun / moon disc
  ctx.beginPath(); ctx.arc(W / 2, ay + 250, 62, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(243,239,231,0.92)"; ctx.fill();
  // monogram
  ctx.fillStyle = COLORS.violetDeep; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.font = 'italic 500 84px "Cormorant Garamond", serif';
  ctx.fillText("E", W / 2, ay + 254);

  // texts
  ctx.fillStyle = COLORS.ink; ctx.textBaseline = "alphabetic";
  ctx.font = 'italic 500 88px "Cormorant Garamond", serif';
  ctx.fillText("You’re invited", W / 2, 745);
  ctx.direction = "rtl";
  ctx.font = '600 104px "Noto Naskh Arabic", serif';
  ctx.fillText("يسعدنا حضوركم", W / 2, 880);

  // ornament line
  ctx.direction = "ltr";
  ctx.strokeStyle = COLORS.ink; ctx.globalAlpha = 0.5; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(300, 960); ctx.lineTo(480, 960); ctx.moveTo(544, 960); ctx.lineTo(724, 960); ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.save(); ctx.translate(W / 2, 960); ctx.rotate(Math.PI / 4);
  ctx.fillStyle = COLORS.violet; ctx.fillRect(-9, -9, 18, 18); ctx.restore();

  ctx.fillStyle = COLORS.inkSoft;
  ctx.direction = "rtl";
  ctx.font = '400 40px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText("التاريخ  ·  المكان  ·  الوقت", W / 2, 1050);
  ctx.direction = "ltr";
  ctx.font = '500 30px "Cormorant Garamond", serif';
  (ctx as unknown as { letterSpacing: string }).letterSpacing = "12px";
  ctx.fillStyle = COLORS.violetDeep;
  ctx.fillText("ELOR", W / 2 + 6, 1210);
  return c;
}

function paintWebsite() {
  const W = 1600, H = 1008;
  const [c, ctx] = makeCanvas(W, H);
  ctx.fillStyle = COLORS.ivory; ctx.fillRect(0, 0, W, H);

  // browser chrome
  ctx.fillStyle = COLORS.ivoryDeep; ctx.fillRect(0, 0, W, 84);
  ["#C9BFA9", "#C9BFA9", "#C9BFA9"].forEach((col, i) => {
    ctx.beginPath(); ctx.arc(52 + i * 36, 42, 11, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
  });
  ctx.fillStyle = COLORS.ivory;
  ctx.beginPath(); ctx.roundRect(W / 2 - 280, 20, 560, 44, 22); ctx.fill();
  ctx.fillStyle = COLORS.inkSoft; ctx.font = '500 24px "IBM Plex Sans Arabic", sans-serif';
  ctx.textAlign = "center"; ctx.direction = "ltr"; ctx.fillText("yourname.com", W / 2, 50);

  // nav row
  ctx.textAlign = "right"; ctx.direction = "rtl";
  ctx.font = '400 26px "IBM Plex Sans Arabic", sans-serif'; ctx.fillStyle = COLORS.inkSoft;
  ["أعمالي", "عني", "تواصل"].forEach((t, i) => ctx.fillText(t, W - 90 - i * 120, 160));
  ctx.textAlign = "left"; ctx.direction = "ltr";
  ctx.font = 'italic 500 40px "Cormorant Garamond", serif'; ctx.fillStyle = COLORS.ink;
  ctx.fillText("Portfolio", 90, 166);

  // hero text (right)
  ctx.textAlign = "right"; ctx.direction = "rtl"; ctx.fillStyle = COLORS.ink;
  ctx.font = '700 118px "Noto Naskh Arabic", serif';
  ctx.fillText("أسمك هنا", W - 90, 400);
  ctx.fillStyle = COLORS.violetDeep; ctx.font = '600 74px "Noto Naskh Arabic", serif';
  ctx.fillText("أعمال تحكي عنك", W - 90, 510);
  ctx.fillStyle = COLORS.inkSoft; ctx.font = '400 30px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText("مشاريع، مهارات، وإنجازات في مكان واحد.", W - 90, 578);
  // button
  ctx.fillStyle = COLORS.ink; ctx.beginPath(); ctx.roundRect(W - 90 - 250, 622, 250, 70, 35); ctx.fill();
  ctx.fillStyle = COLORS.ivory; ctx.textAlign = "center"; ctx.font = '500 28px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText("شاهد الأعمال", W - 90 - 125, 666);

  // arch image (left)
  const ax = 140, ay = 210, aw = 420, ah = 520;
  archPath(ctx, ax, ay, aw, ah);
  const g = ctx.createLinearGradient(ax, ay, ax + aw, ay + ah);
  g.addColorStop(0, "#A59CD3"); g.addColorStop(1, COLORS.violetDeep); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); ctx.arc(ax + aw / 2, ay + 290, 74, 0, Math.PI * 2); ctx.fillStyle = "rgba(243,239,231,.9)"; ctx.fill();

  // thumbnails row
  const tw = 300, th = 150, ty = 800;
  [COLORS.ink, COLORS.violetSoft, COLORS.ivoryDeep, COLORS.violet].forEach((col, i) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(90 + i * (tw + 28) + 20, ty, tw, th, 6); ctx.fill();
  });
  return c;
}

function paintShadow() {
  const [c, ctx] = makeCanvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, "rgba(41,40,32,0.38)"); g.addColorStop(0.5, "rgba(41,40,32,0.12)"); g.addColorStop(1, "rgba(41,40,32,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  return c;
}

/* ───────────────────────── geometry helpers ───────────────────────── */

function roundedPlate(w: number, h: number, r: number, depth: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const bevel = Math.min(0.012, depth / 3);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 14,
  });
  geo.translate(0, 0, -depth / 2);
  // normalise UVs on the cap faces so a canvas texture maps edge-to-edge
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
  }
  uv.needsUpdate = true;
  return geo;
}

/* ───────────────────────── scene pieces ───────────────────────── */

type Motion = { reduce: boolean };

function Floating({
  children, position, rotation = [0, 0, 0], phase = 0, amp = 0.08, speed = 0.7, reduce, depth = 0,
}: {
  children: React.ReactNode; position: [number, number, number]; rotation?: [number, number, number];
  phase?: number; amp?: number; speed?: number; depth?: number;
} & Motion) {
  const ref = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  useFrame((state) => {
    const g = ref.current; if (!g) return;
    const t = state.clock.elapsedTime;
    const fy = reduce ? 0 : Math.sin(t * speed + phase) * amp;
    // pointer parallax — deeper items move more
    const tx = position[0] + (reduce ? 0 : -pointer.current.x * depth * 0.35);
    const ty = position[1] + fy + (reduce ? 0 : -pointer.current.y * depth * 0.2);
    g.position.x += (tx - g.position.x) * 0.06;
    g.position.y += (ty - g.position.y) * 0.06;
    g.position.z = position[2];
    const wob = reduce ? 0 : Math.sin(t * speed * 0.8 + phase) * 0.035;
    g.rotation.x = rotation[0] + wob + (reduce ? 0 : pointer.current.y * 0.12);
    g.rotation.y = rotation[1] + (reduce ? 0 : pointer.current.x * 0.22) + wob;
    g.rotation.z = rotation[2] - wob * 0.6;
  });
  return <group ref={ref} position={position}>{children}</group>;
}

function InvitationCard({ tex }: { tex: THREE.Texture }) {
  const geo = useMemo(() => roundedPlate(1.5, 2.12, 0.05, 0.03), []);
  const mats = useMemo(
    () => [
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.82, metalness: 0 }),
      new THREE.MeshStandardMaterial({ color: COLORS.ivoryDeep, roughness: 0.9 }),
    ],
    [tex],
  );
  return <mesh geometry={geo} material={mats} />;
}

function WebsiteMock({ tex }: { tex: THREE.Texture }) {
  const geo = useMemo(() => roundedPlate(2.7, 1.7, 0.07, 0.07), []);
  const mats = useMemo(
    () => [
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, metalness: 0.02 }),
      new THREE.MeshStandardMaterial({ color: COLORS.ink, roughness: 0.5, metalness: 0.2 }),
    ],
    [tex],
  );
  return <mesh geometry={geo} material={mats} />;
}

function VioletCard() {
  const geo = useMemo(() => roundedPlate(1.25, 1.75, 0.05, 0.03), []);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={COLORS.violet} roughness={0.55} metalness={0.15} />
    </mesh>
  );
}

function Ring({ reduce }: Motion) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => { if (ref.current && !reduce) ref.current.rotation.z += dt * 0.12; });
  return (
    <mesh ref={ref} rotation={[1.15, 0.25, 0]}>
      <torusGeometry args={[2.05, 0.011, 8, 160]} />
      <meshBasicMaterial color={COLORS.violetDeep} transparent opacity={0.55} />
    </mesh>
  );
}

function Orb({ position, r, color, reduce, phase }: { position: [number, number, number]; r: number; color: string; phase: number } & Motion) {
  return (
    <Floating position={position} reduce={reduce} phase={phase} amp={0.14} speed={0.9} depth={1.2}>
      <mesh>
        <sphereGeometry args={[r, 40, 40]} />
        <meshStandardMaterial color={color} roughness={0.28} metalness={0.25} />
      </mesh>
    </Floating>
  );
}

function Dust({ reduce }: Motion) {
  const ref = useRef<THREE.Points>(null);
  const geo = useMemo(() => {
    const n = 70, arr = new Float32Array(n * 3);
    let s = 11;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) {
      arr[i * 3] = (rnd() - 0.5) * 7;
      arr[i * 3 + 1] = (rnd() - 0.5) * 5;
      arr[i * 3 + 2] = (rnd() - 0.5) * 3 - 0.5;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(arr, 3));
    return g;
  }, []);
  useFrame((_, dt) => { if (ref.current && !reduce) ref.current.rotation.y += dt * 0.025; });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.035} color={COLORS.violetDeep} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** Rig: handles scroll-linked drift of the whole composition + responsive scale. */
function Rig({ children, reduce }: { children: React.ReactNode } & Motion) {
  const ref = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  useFrame(() => {
    const g = ref.current; if (!g) return;
    const p = reduce ? 0 : Math.min(1.4, window.scrollY / Math.max(1, window.innerHeight));
    const base = Math.min(1.3, Math.max(0.62, viewport.width / 5.3));
    g.scale.setScalar(base * (1 - p * 0.12));
    g.position.y += ((0.32 + p * 1.1) - g.position.y) * 0.08;
    g.rotation.y += ((-p * 0.55) - g.rotation.y) * 0.08;
  });
  return <group ref={ref}>{children}</group>;
}

function Content({ reduce, onReady }: Motion & { onReady: () => void }) {
  const { gl, invalidate } = useThree();
  const [tex, setTex] = useState<{ inv: THREE.Texture; web: THREE.Texture; shadow: THREE.Texture } | null>(null);

  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        await Promise.all([
          document.fonts.load('600 64px "Noto Naskh Arabic"', "يسعدنا حضوركم"),
          document.fonts.load('700 64px "Noto Naskh Arabic"', "أسمك هنا"),
          document.fonts.load('400 32px "IBM Plex Sans Arabic"', "التاريخ"),
          document.fonts.load('500 32px "IBM Plex Sans Arabic"', "شاهد"),
          document.fonts.load('italic 500 64px "Cormorant Garamond"', "You’re invited"),
          document.fonts.load('500 32px "Cormorant Garamond"', "ELOR"),
        ]);
      } catch { /* fall back to whatever is available */ }
      if (dead) return;
      setTex({
        inv: toTexture(paintInvitation(), gl),
        web: toTexture(paintWebsite(), gl),
        shadow: toTexture(paintShadow(), gl),
      });
      onReady();
      invalidate();
    })();
    return () => { dead = true; };
  }, [gl, invalidate, onReady]);

  if (!tex) return null;
  return (
    <Rig reduce={reduce}>
      <Dust reduce={reduce} />
      <Ring reduce={reduce} />
      {/* soft contact shadow for grounding */}
      <mesh position={[0, -2.15, -0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.4, 3.2]} />
        <meshBasicMaterial map={tex.shadow} transparent depthWrite={false} />
      </mesh>

      <Floating position={[0.55, 0.45, -0.85]} rotation={[0.04, -0.28, 0.07]} phase={1.4} amp={0.07} speed={0.55} depth={0.7} reduce={reduce}>
        <VioletCard />
      </Floating>
      <Floating position={[0.25, 0.15, -0.2]} rotation={[0.05, -0.34, 0.04]} phase={0.2} amp={0.06} speed={0.6} depth={1} reduce={reduce}>
        <WebsiteMock tex={tex.web} />
      </Floating>
      <Floating position={[-1.35, -0.45, 0.75]} rotation={[-0.05, 0.3, -0.1]} phase={2.4} amp={0.09} speed={0.75} depth={1.6} reduce={reduce}>
        <InvitationCard tex={tex.inv} />
      </Floating>

      <Orb position={[1.95, 1.25, 0.5]} r={0.16} color={COLORS.violet} reduce={reduce} phase={0.8} />
      <Orb position={[-2.1, 1.3, -0.3]} r={0.09} color={COLORS.ink} reduce={reduce} phase={2.1} />
      <Orb position={[1.7, -1.35, 0.9]} r={0.07} color={COLORS.violetSoft} reduce={reduce} phase={3.4} />
    </Rig>
  );
}

export default function HeroScene({ active, reduce, onReady }: { active: boolean; reduce: boolean; onReady: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={reduce ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.NoToneMapping;
      }}
      aria-hidden
    >
      <ambientLight intensity={2.2} color="#fff4e2" />
      <directionalLight position={[-3.5, 4, 5]} intensity={1.6} color="#fff1dc" />
      <pointLight position={[4, -1, 2.5]} intensity={14} color="#8f86d8" distance={12} />
      <pointLight position={[-4, 2, -2]} intensity={6} color="#b7afdc" distance={10} />
      <Content reduce={reduce} onReady={onReady} />
    </Canvas>
  );
}
