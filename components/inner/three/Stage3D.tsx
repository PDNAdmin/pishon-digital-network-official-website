"use client";
/**
 * Shared three.js stage for the inner pages' single 3D object (one per page).
 * Same rules as the homepage scenes:
 *  - three.js is imported only after the browser is idle (never blocks the page)
 *  - renders only while on screen and the tab is visible
 *  - prefers-reduced-motion: one still frame, no loop
 *  - no WebGL: renders nothing (the page never depends on it)
 * Each scene supplies `build(ctx)` and returns per-frame + click handlers.
 * `apiRef` lets the page poke the scene (e.g. the 404 compass pointing at a button).
 */
import { useEffect, useRef, type MutableRefObject } from "react";
import { prefersReducedMotion } from "@/components/motion/gsap";

type THREEType = typeof import("three");

export type Pointer = {
  /** -1..1 across the stage (can go past ±1 when the pointer is outside it) */
  x: number;
  y: number;
  /** pointer is over the stage */
  inside: boolean;
  /** pointer position in page px (for scenes that aim at elements) */
  px: number;
  py: number;
};

export type SceneCtx = {
  THREE: THREEType;
  scene: import("three").Scene;
  camera: import("three").PerspectiveCamera;
  renderer: import("three").WebGLRenderer;
  host: HTMLDivElement;
  mobile: boolean;
  reduce: boolean;
};

export type SceneApi = {
  frame: (t: number, dt: number, p: Pointer) => void;
  click?: (p: Pointer) => void;
  resize?: (w: number, h: number) => void;
  /** anything the page wants to call, e.g. aim(x, y) */
  poke?: (...args: unknown[]) => void;
  dispose: () => void;
};

export default function Stage3D({
  build,
  className = "",
  apiRef,
  fov = 30,
  distance = 10,
  interactive = true,
}: {
  build: (ctx: SceneCtx) => SceneApi;
  className?: string;
  apiRef?: MutableRefObject<SceneApi | null>;
  fov?: number;
  distance?: number;
  interactive?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const buildRef = useRef(build);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;
      const mobile = window.matchMedia("(max-width: 1023px)").matches;
      const reduce = prefersReducedMotion();

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      const canvas = renderer.domElement;
      canvas.style.cssText = "display:block;width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.22,1,.36,1)";
      canvas.setAttribute("aria-hidden", "true");
      el.appendChild(canvas);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 100);
      camera.position.set(0, 0, distance);
      const key = new THREE.DirectionalLight(0xffffff, 1.8);
      key.position.set(4, 7, 9);
      const fill = new THREE.DirectionalLight(0xfff1c4, 0.7);
      fill.position.set(-6, -3, 5);
      scene.add(key, fill);

      const api = buildRef.current({ THREE, scene, camera, renderer, host: el, mobile, reduce });
      if (apiRef) apiRef.current = api;

      // size
      const resize = () => {
        const w = el.clientWidth || 1, h = el.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        api.resize?.(w, h);
        if (reduce) draw(0);
      };
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // pointer (window-wide, so objects can look toward the cursor before it arrives)
      const p: Pointer = { x: 0, y: 0, inside: false, px: 0, py: 0 };
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        p.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        p.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
        p.inside = Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1;
        p.px = e.clientX;
        p.py = e.clientY;
      };
      const onDown = (e: PointerEvent) => {
        onMove(e);
        api.click?.(p);
        if (reduce) draw(0.016);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      if (interactive) el.addEventListener("pointerdown", onDown);

      // loop
      const clock = new THREE.Timer();
      let t = 0, raf = 0, running = false, shown = false;
      function draw(dt: number) {
        t += dt;
        api.frame(t, dt, p);
        renderer.render(scene, camera);
        if (!shown) {
          shown = true;
          canvas.style.opacity = "1";
        }
      }
      const loop = () => {
        draw(Math.min((clock.update(), clock.getDelta()), 0.05));
        if (running) raf = requestAnimationFrame(loop);
      };
      const play = () => {
        if (running || reduce) return;
        running = true;
        (clock.update(), clock.getDelta());
        raf = requestAnimationFrame(loop);
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };
      resize();
      if (reduce) draw(0);

      let onScreen = false;
      const io = new IntersectionObserver(
        ([entry]) => {
          onScreen = entry.isIntersecting;
          if (onScreen && !document.hidden) play();
          else stop();
        },
        { rootMargin: "150px 0px" },
      );
      io.observe(el);
      const onVis = () => (document.hidden || !onScreen ? stop() : play());
      document.addEventListener("visibilitychange", onVis);

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerdown", onDown);
        if (apiRef) apiRef.current = null;
        api.dispose();
        scene.traverse((o) => {
          const m = o as import("three").Mesh;
          m.geometry?.dispose?.();
          const mat = m.material as import("three").Material | import("three").Material[] | undefined;
          (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
        });
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        canvas.remove();
      };
    };

    const kick = () => {
      if (!disposed) start();
    };
    const idle = "requestIdleCallback" in window;
    const id = idle ? window.requestIdleCallback(kick, { timeout: 2000 }) : window.setTimeout(kick, 400);
    return () => {
      disposed = true;
      if (idle) window.cancelIdleCallback(id as number);
      else window.clearTimeout(id as number);
      cleanup();
    };
  }, [apiRef, distance, fov, interactive]);

  return <div ref={host} className={`${interactive ? "cursor-pointer touch-manipulation" : "pointer-events-none"} ${className}`} aria-hidden />;
}

/** Shared glossy materials so every page's object feels like part of one family. */
export function materials(THREE: THREEType) {
  return {
    onyx: new THREE.MeshPhysicalMaterial({ color: 0x0f0f10, metalness: 0.2, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 }),
    gold: new THREE.MeshPhysicalMaterial({ color: 0xf0c22e, metalness: 0.65, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.1 }),
    paper: new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
  };
}

/** Critically-damped-ish follow: move `cur` toward `to` at `rate` per second. */
export const ease = (cur: number, to: number, rate: number, dt: number) => cur + (to - cur) * (1 - Math.exp(-rate * dt));
