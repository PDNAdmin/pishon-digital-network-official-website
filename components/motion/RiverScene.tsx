"use client";
import { useEffect, useRef, useState } from "react";
import { registerGsap, ScrollTrigger, prefersReducedMotion } from "./gsap";

/**
 * The Pishon river in 3D: a polished gold ribbon that winds and loops across a black stage,
 * like the river in the PDN mark. It flows on its own, leans towards the pointer and turns as
 * you scroll past. A bright "drop" travels along it.
 *
 * - three.js is loaded only when the stage comes near the viewport (keeps first load light)
 * - renders only while visible; one still frame for reduced motion
 * - falls back to a flat gold line if WebGL is unavailable
 */

// the river's path: runs left to right, loops once in the middle (the mark's loop)
const PATH: [number, number, number][] = [
  [-11, -0.6, 0],
  [-7.5, 0.7, 0.6],
  [-4, -0.7, -0.4],
  [-1.2, 0.3, 0.6],
  [0.8, 1.6, 0],
  [-0.2, 2.4, -0.8],
  [-1.3, 1.5, -0.2],
  [-0.2, 0.2, 0.7],
  [2.6, -0.9, 0.1],
  [6, 0.5, -0.6],
  [11, -0.4, 0],
];

// keep in sync with the vertex shader below
const wave = (x: number, t: number) => ({
  y: Math.sin(x * 0.55 + t * 0.9) * 0.22,
  z: Math.cos(x * 0.4 + t * 0.7) * 0.3,
});

export default function RiverScene({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setFailed(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.style.display = "block";
      renderer.domElement.setAttribute("aria-hidden", "true");
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0.6, 14);

      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(4, 6, 8);
      scene.add(key);

      // the ribbon
      const curve = new THREE.CatmullRomCurve3(PATH.map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, "catmullrom", 0.5);
      const geo = new THREE.TubeGeometry(curve, 600, 0.16, 32, false);
      const uniforms = { uTime: { value: 0 } };
      const gold = new THREE.MeshPhysicalMaterial({
        color: 0xd4af37,
        metalness: 1,
        roughness: 0.22,
        clearcoat: 0.6,
        clearcoatRoughness: 0.15,
      });
      gold.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = uniforms.uTime;
        shader.vertexShader = "uniform float uTime;\n" + shader.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
           transformed.y += sin(position.x * 0.55 + uTime * 0.9) * 0.22;
           transformed.z += cos(position.x * 0.4 + uTime * 0.7) * 0.3;`,
        );
      };
      const river = new THREE.Mesh(geo, gold);

      // the travelling drop + its glow
      const drop = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 32, 16),
        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffe9a8, emissiveIntensity: 2.4, roughness: 0.3 }),
      );
      const glow = new THREE.PointLight(0xffd76a, 6, 5, 1.6);
      drop.add(glow);

      const group = new THREE.Group();
      group.add(river, drop);
      group.rotation.x = 0.18;
      // the path spans y -0.9…2.4: centre it so the loop never leaves the frame
      const BASE_Y = -0.75;
      group.position.y = BASE_Y;
      scene.add(group);

      // sizing
      const resize = () => {
        const w = el.clientWidth;
        const h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        // keep the whole river in frame on narrow screens
        camera.position.z = w / h < 1.2 ? 26 : 17;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // pointer lean + scroll turn
      const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      registerGsap();
      let scroll = 0;
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => (scroll = self.progress),
      });

      const tmp = new THREE.Vector3();
      const clock = new THREE.Timer();
      const frame = () => {
        const t = (clock.update(), clock.getElapsed());
        uniforms.uTime.value = t;
        pointer.x += (pointer.tx - pointer.x) * 0.05;
        pointer.y += (pointer.ty - pointer.y) * 0.05;
        group.rotation.y = (scroll - 0.5) * 0.7 + pointer.x * 0.12;
        group.rotation.x = 0.18 + pointer.y * 0.08;
        group.position.y = BASE_Y + (0.5 - scroll) * 0.5;

        // drop rides the river (same wave as the shader)
        const u = (t * 0.06) % 1;
        curve.getPointAt(u, tmp);
        const w = wave(tmp.x, t);
        drop.position.set(tmp.x, tmp.y + w.y, tmp.z + w.z);

        renderer.render(scene, camera);
      };

      const reduce = prefersReducedMotion();
      let visible = false;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (reduce) frame();
        else renderer.setAnimationLoop(visible ? frame : null);
      });
      io.observe(el);

      cleanup = () => {
        io.disconnect();
        ro.disconnect();
        st.kill();
        window.removeEventListener("pointermove", onMove);
        renderer.setAnimationLoop(null);
        geo.dispose();
        gold.dispose();
        drop.geometry.dispose();
        (drop.material as import("three").Material).dispose();
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // load three.js only when the stage is about to be seen
    const lazy = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        lazy.disconnect();
        start().catch(() => setFailed(true));
      },
      { rootMargin: "600px 0px" },
    );
    lazy.observe(el);

    return () => {
      disposed = true;
      lazy.disconnect();
      cleanup();
    };
  }, []);

  return (
    <div ref={host} className={`relative ${className}`} aria-hidden>
      {failed && (
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path
            d="M0 140 C240 60 420 200 640 120 C760 76 800 20 720 30 C640 40 660 160 780 170 C1000 190 1200 90 1440 120"
            fill="none"
            stroke="var(--color-gold)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
