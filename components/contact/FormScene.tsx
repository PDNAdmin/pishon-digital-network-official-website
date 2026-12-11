"use client";
/**
 * The one 3D element on the form page: the hero's glossy gold chat bubble with three typing
 * dots, on its own (no field of bubbles: nothing competes with the form).
 * - floats slowly and leans toward the pointer
 * - while the visitor types, the dots "type" back (window event "pdn:typing")
 * - when the inquiry is sent, the bubble does one full turn (window event "pdn:sent")
 * Same rules as the old live hero scene: loads after idle, renders only while visible, one still frame for
 * reduced motion, nothing if WebGL is unavailable.
 */
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/motion/gsap";

const ONYX = 0x0f0f10;
const GOLD = 0xf0c22e;
export const TYPING_EVENT = "pdn:typing";
export const SENT_EVENT = "pdn:sent";

export default function FormScene({ className = "" }: { className?: string }) {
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
      const reduce = prefersReducedMotion();

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      const canvas = renderer.domElement;
      canvas.style.cssText = "display:block;width:100%;height:100%;opacity:0;transition:opacity 1.2s cubic-bezier(.22,1,.36,1)";
      canvas.setAttribute("aria-hidden", "true");
      el.appendChild(canvas);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
      camera.position.set(0, 0, 10);
      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(5, 6, 8);
      scene.add(key);
      const rim = new THREE.DirectionalLight(GOLD, 1.2);
      rim.position.set(-6, -2, -4);
      scene.add(rim);

      // same bubble as the hero
      const s = new THREE.Shape();
      const w = 3.4, h = 2.3, r = 0.85, x0 = -w / 2, y0 = -h / 2;
      s.moveTo(x0 + r, y0);
      s.lineTo(x0 + w - r, y0);
      s.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + r);
      s.lineTo(x0 + w, y0 + h - r);
      s.quadraticCurveTo(x0 + w, y0 + h, x0 + w - r, y0 + h);
      s.lineTo(x0 + r, y0 + h);
      s.quadraticCurveTo(x0, y0 + h, x0, y0 + h - r);
      s.lineTo(x0, y0 + r * 0.6);
      s.lineTo(x0 - r * 0.35, y0 - r * 0.75);
      s.quadraticCurveTo(x0 + r * 0.2, y0 - r * 0.1, x0 + r, y0);
      const geo = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.24, bevelSegments: 8, curveSegments: 24 });
      geo.center();
      const mat = new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.2 });
      const bubble = new THREE.Group();
      bubble.add(new THREE.Mesh(geo, mat));
      const dotGeo = new THREE.SphereGeometry(0.22, 32, 24);
      const dotMat = new THREE.MeshPhysicalMaterial({ color: ONYX, metalness: 0.2, roughness: 0.15, clearcoat: 1 });
      const dots = [-0.75, 0, 0.75].map((x) => {
        const d = new THREE.Mesh(dotGeo, dotMat);
        d.position.set(x, 0.05, 0.42);
        bubble.add(d);
        return d;
      });
      bubble.rotation.set(-0.12, -0.42, 0.06);
      scene.add(bubble);

      const resize = () => {
        const cw = el.clientWidth, ch = el.clientHeight;
        if (!cw || !ch) return;
        renderer.setSize(cw, ch, false);
        camera.aspect = cw / ch;
        camera.updateProjectionMatrix();
        // fit the bubble (≈4.2 units wide with its tilt) into the frame at any aspect
        const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        const fit = Math.min((halfH * 2 * camera.aspect) / 4.6, (halfH * 2) / 3.4);
        bubble.scale.setScalar(Math.min(1.25, fit));
        renderer.render(scene, camera); // resizing clears the canvas: redraw now (matters when the loop is paused)
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onPointer = (e: PointerEvent) => {
        pointer.tx = e.clientX / window.innerWidth - 0.5;
        pointer.ty = e.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      let typing = 0, spin = 0, spinV = 0;
      const onTyping = () => { typing = 1; if (!running) play(); };
      const onSent = () => { spinV = 1; if (!running) play(); };
      window.addEventListener(TYPING_EVENT, onTyping);
      window.addEventListener(SENT_EVENT, onSent);

      const clock = new THREE.Timer();
      let raf = 0, running = false, shown = false, phase = 0;
      const frame = () => {
        const dt = Math.min((clock.update(), clock.getDelta()), 0.05);
        const t = clock.getElapsed();
        typing = Math.max(0, typing - dt * 0.9);
        phase += dt * (1.6 + typing * 4.5);
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;

        // one full, eased turn when sent
        if (spinV > 0) { spin += dt * 1.1; if (spin >= 1) { spin = 0; spinV = 0; } }
        const turn = spinV > 0 ? (1 - Math.pow(1 - spin, 3)) * Math.PI * 2 : 0;

        bubble.position.y = Math.sin(t * 0.8) * 0.12;
        bubble.rotation.y = -0.42 + Math.sin(t * 0.35) * 0.1 + pointer.x * 0.5 + turn;
        bubble.rotation.x = -0.12 + pointer.y * 0.3;
        dots.forEach((d, i) => {
          const k = Math.max(0, Math.sin(phase * 2.6 - i * 0.8)) * (0.45 + typing * 0.55);
          d.position.z = 0.42 + k * 0.16;
          d.scale.setScalar(1 + k * 0.3);
        });
        renderer.render(scene, camera);
        if (!shown) { shown = true; canvas.style.opacity = "1"; }
        if (running) raf = requestAnimationFrame(frame);
      };
      const play = () => {
        if (running || reduce || !onScreen || document.hidden) return;
        running = true;
        (clock.update(), clock.getDelta());
        raf = requestAnimationFrame(frame);
      };
      const stop = () => { running = false; cancelAnimationFrame(raf); };

      let onScreen = true;
      if (reduce) frame();
      const io = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; if (onScreen) play(); else stop(); });
      io.observe(el);
      const onVis = () => (document.hidden ? stop() : play());
      document.addEventListener("visibilitychange", onVis);

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener(TYPING_EVENT, onTyping);
        window.removeEventListener(SENT_EVENT, onSent);
        [geo, dotGeo].forEach((g) => g.dispose());
        [mat, dotMat].forEach((m) => m.dispose());
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        canvas.remove();
      };
    };

    const kick = () => { if (!disposed) start(); };
    const idle = "requestIdleCallback" in window;
    const id = idle ? window.requestIdleCallback(kick, { timeout: 1200 }) : window.setTimeout(kick, 300);
    return () => {
      disposed = true;
      if (idle) window.cancelIdleCallback(id); else window.clearTimeout(id);
      cleanup();
    };
  }, []);

  return <div ref={host} className={className} aria-hidden />;
}
