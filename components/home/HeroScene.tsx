"use client";
/**
 * Hero background (three.js): a rendered "night inbox".
 * - centrepiece: a glossy gold chat bubble with three typing dots, floating right of the headline
 * - around it, a slow field of polished chat bubbles in depth (mostly onyx, some gold, a few
 *   coral / green / periwinkle), drifting upward like messages arriving
 * - studio reflections from RoomEnvironment (no image downloads), fog into onyx
 *
 * Performance: three.js is imported after first paint; renders only while the hero is on screen
 * and the tab is visible; fewer bubbles + lower pixel ratio on phones; one still frame for
 * reduced motion; nothing (plain onyx) if WebGL is unavailable. The canvas fades in on its first frame.
 */
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/motion/gsap";

const ONYX = 0x0f0f10;
const GOLD = 0xf0c22e;
const ACCENTS = [0xff6a3d, 0x2ee88a, 0x6f8bff];

export default function HeroScene({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const reduce = prefersReducedMotion();

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: !mobile, alpha: false, powerPreference: "high-performance" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.25 : 1.6));
      renderer.setClearColor(ONYX, 1);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      const canvas = renderer.domElement;
      canvas.style.cssText = "display:block;width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.22,1,.36,1)";
      canvas.setAttribute("aria-hidden", "true");
      el.appendChild(canvas);

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(ONYX, 9, 26);
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
      camera.position.set(0, 0, 14);

      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(5, 6, 8);
      scene.add(key);
      const rim = new THREE.DirectionalLight(GOLD, 1.2);
      rim.position.set(-6, -2, -4);
      scene.add(rim);

      // ---- chat bubble geometry: rounded rectangle with a tail, extruded and bevelled ----
      const bubbleShape = (w: number, h: number, r: number) => {
        const s = new THREE.Shape();
        const x0 = -w / 2, y0 = -h / 2;
        s.moveTo(x0 + r, y0);
        s.lineTo(x0 + w - r, y0);
        s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
        s.lineTo(x0 + w, y0 + h - r);
        s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h);
        s.lineTo(x0 + r, y0 + h);
        s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r);
        s.lineTo(x0, y0 + r * 0.6);
        s.lineTo(x0 - r * 0.35, y0 - r * 0.75); // the tail
        s.quadraticCurveTo(x0 + r * 0.2, y0 - r * 0.1, x0 + r, y0);
        return s;
      };
      const bubbleGeo = (w: number, h: number, r: number, depth: number, segs: number) => {
        const g = new THREE.ExtrudeGeometry(bubbleShape(w, h, r), {
          depth,
          bevelEnabled: true,
          bevelThickness: depth * 0.45,
          bevelSize: r * 0.28,
          bevelSegments: segs,
          curveSegments: segs * 3,
        });
        g.center();
        return g;
      };

      // ---- centrepiece: big gold bubble + typing dots ----
      const hero = new THREE.Group();
      const heroMat = new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.2 });
      const heroGeo = bubbleGeo(3.4, 2.3, 0.85, 0.5, 6);
      hero.add(new THREE.Mesh(heroGeo, heroMat));
      const dotMat = new THREE.MeshPhysicalMaterial({ color: ONYX, metalness: 0.2, roughness: 0.15, clearcoat: 1 });
      const dotGeo = new THREE.SphereGeometry(0.22, 32, 24);
      const dots = [-0.75, 0, 0.75].map((x) => {
        const d = new THREE.Mesh(dotGeo, dotMat);
        d.position.set(x, 0.05, 0.42);
        hero.add(d);
        return d;
      });
      // desktop: pinned to the right edge (set in resize) and high, clear of the headline
      const heroBase = mobile ? new THREE.Vector3(1.1, -3.2, 0) : new THREE.Vector3(4.6, 0.3, 0);
      hero.position.copy(heroBase);
      hero.scale.setScalar(mobile ? 0.72 : 0.78);
      hero.rotation.set(-0.12, -0.42, 0.06);
      scene.add(hero);

      // ---- the field: instanced small bubbles in three materials ----
      const smallGeo = bubbleGeo(1.5, 1, 0.38, 0.26, 3);
      const onyxMat = new THREE.MeshPhysicalMaterial({ color: 0x1b1b1e, metalness: 0.1, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 });
      const goldMat = new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.3 });
      const accentMat = new THREE.MeshPhysicalMaterial({ metalness: 0.05, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15 });
      const total = mobile ? 26 : 64;
      const counts = { onyx: Math.round(total * 0.72), gold: Math.round(total * 0.16) };
      const accentCount = total - counts.onyx - counts.gold;
      const meshes = [
        new THREE.InstancedMesh(smallGeo, onyxMat, counts.onyx),
        new THREE.InstancedMesh(smallGeo, goldMat, counts.gold),
        new THREE.InstancedMesh(smallGeo, accentMat, accentCount),
      ];
      // seeded random so the layout is the same on every visit
      let seed = 11;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      type P = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number; v: number; spin: number };
      const field: { mesh: import("three").InstancedMesh; i: number; p: P }[] = [];
      const H = 9; // vertical wrap range
      meshes.forEach((mesh, m) => {
        for (let i = 0; i < mesh.count; i++) {
          // weight the field to the right so the headline (left) sits on calm dark space
          const side = rnd() < (mobile ? 0.5 : 0.78) ? 1 : -1;
          let x = side > 0 ? 0.5 + rnd() * (mobile ? 3.5 : 8.5) : -(1.5 + rnd() * 8);
          const z = -2 - rnd() * 14;
          // coloured bubbles never sit behind the words: keep them in the right ~22% of the frame
          // (placed by screen position at their depth; 0.43 ≈ tan(15°) × 16:10 aspect)
          if (!mobile && m > 0) x = (0.56 + rnd() * 0.42) * 0.43 * (14 - z);
          const p: P = {
            x,
            y: (rnd() - 0.5) * H * 2,
            z,
            rx: (rnd() - 0.5) * 0.9, ry: (rnd() - 0.5) * 1.6, rz: (rnd() - 0.5) * 0.6,
            s: 0.45 + rnd() * 0.7,
            v: 0.18 + rnd() * 0.32,
            spin: (rnd() - 0.5) * 0.25,
          };
          field.push({ mesh, i, p });
          if (m === 2) mesh.setColorAt(i, new THREE.Color(ACCENTS[i % ACCENTS.length]));
        }
        if (m === 2 && mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        scene.add(mesh);
      });

      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), pos = new THREE.Vector3(), scl = new THREE.Vector3();
      const placeField = (t: number) => {
        for (const { mesh, i, p } of field) {
          let y = p.y + t * p.v;
          y = ((((y + H) % (H * 2)) + H * 2) % (H * 2)) - H; // wrap: messages keep arriving from below
          pos.set(p.x, y, p.z);
          e.set(p.rx + Math.sin(t * 0.3 + p.x) * 0.15, p.ry + t * p.spin, p.rz);
          q.setFromEuler(e);
          scl.setScalar(p.s);
          m4.compose(pos, q, scl);
          mesh.setMatrixAt(i, m4);
        }
        meshes.forEach((m) => (m.instanceMatrix.needsUpdate = true));
      };

      // ---- size, pointer, scroll ----
      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (!mobile) {
          const halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
          heroBase.x = halfW - 0.85; // bleeds just off the right edge on any width
          hero.position.x = heroBase.x;
        }
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointer = (ev: PointerEvent) => {
        pointer.tx = ev.clientX / window.innerWidth - 0.5;
        pointer.ty = ev.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });
      let scrollK = 0;
      const onScroll = () => { scrollK = Math.min(1, window.scrollY / Math.max(1, el.clientHeight)); };
      window.addEventListener("scroll", onScroll, { passive: true });

      // ---- loop ----
      const clock = new THREE.Clock();
      let raf = 0, running = false, shown = false;
      const frame = () => {
        const t = clock.getElapsedTime();
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        camera.position.x = pointer.x * 1.2;
        camera.position.y = -pointer.y * 0.8 - scrollK * 2.5;
        camera.lookAt(0, -scrollK * 2.5, 0);

        hero.position.y = heroBase.y + Math.sin(t * 0.8) * 0.18;
        hero.rotation.y = -0.42 + Math.sin(t * 0.35) * 0.12 + pointer.x * 0.5;
        hero.rotation.x = -0.12 + pointer.y * 0.35;
        dots.forEach((d, i) => {
          const k = Math.max(0, Math.sin(t * 4.2 - i * 0.8));
          d.position.z = 0.42 + k * 0.12;
          d.scale.setScalar(1 + k * 0.22);
        });
        placeField(t);
        renderer.render(scene, camera);
        if (!shown) { shown = true; canvas.style.opacity = "1"; }
        if (running) raf = requestAnimationFrame(frame);
      };
      const play = () => {
        if (running || reduce) return;
        running = true;
        raf = requestAnimationFrame(frame);
      };
      const stop = () => { running = false; cancelAnimationFrame(raf); };

      if (reduce) frame(); // one still frame
      let onScreen = true;
      const io = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen && !document.hidden) play(); else stop();
      });
      io.observe(el);
      const onVis = () => (document.hidden || !onScreen ? stop() : play());
      document.addEventListener("visibilitychange", onVis);

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
        [heroGeo, dotGeo, smallGeo].forEach((g) => g.dispose());
        [heroMat, dotMat, onyxMat, goldMat, accentMat].forEach((m) => m.dispose());
        meshes.forEach((m) => m.dispose());
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        canvas.remove();
      };
    };

    // wait for first paint + idle so the headline is never delayed by three.js
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const kick = () => { if (!disposed) start(); };
    const id = w.requestIdleCallback ? w.requestIdleCallback(kick, { timeout: 1200 }) : window.setTimeout(kick, 300);

    return () => {
      disposed = true;
      if (!w.requestIdleCallback) window.clearTimeout(id);
      cleanup();
    };
  }, []);

  return <div ref={host} className={className} aria-hidden />;
}
