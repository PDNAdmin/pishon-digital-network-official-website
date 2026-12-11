"use client";
/**
 * Final CTA background (three.js), on gold: "the inbox that answers".
 * - centrepiece: a big glossy onyx chat bubble with three typing dots in the chosen accent
 * - around it, a tilted ring of polished chat bubbles (onyx, white, accent) orbiting in depth
 * - as the section scrolls in, the scattered bubbles fly in and assemble into the ring
 * - the pointer pushes bubbles aside (springy) and tilts the whole ring; a click/tap sends a burst
 * - choosing a chip ("website" / "assistant" / "keep me posted") spins the ring and recolours
 *   the accent bubbles + typing dots (periwinkle / green / coral)
 *
 * Sits top-right on desktop (clear of the headline) and in a reserved band above the words on
 * phones. Same rules as the old live hero scene: three.js loads after idle, renders only while on screen and
 * the tab is visible, one still frame for reduced motion, nothing if WebGL is unavailable.
 */
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/motion/gsap";

const ONYX = 0x0f0f10;
const TONES = [0x6f8bff, 0x2ee88a, 0xff6a3d]; // website, assistant, keep me posted

export default function CtaScene({ tone = 0, className = "" }: { tone?: number; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const toneRef = useRef(tone);
  const kickRef = useRef(0); // spin impulse, set when the choice changes

  useEffect(() => {
    if (toneRef.current !== tone) kickRef.current = 1;
    toneRef.current = tone;
  }, [tone]);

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

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
      camera.position.set(0, 0, 14);
      const key = new THREE.DirectionalLight(0xffffff, 1.8);
      key.position.set(4, 7, 9);
      scene.add(key);
      const fill = new THREE.DirectionalLight(0xfff1c4, 0.8);
      fill.position.set(-6, -3, 5);
      scene.add(fill);

      // ---- chat bubble geometry (same family as the hero) ----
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
        s.lineTo(x0 - r * 0.35, y0 - r * 0.75);
        s.quadraticCurveTo(x0 + r * 0.2, y0 - r * 0.1, x0 + r, y0);
        return s;
      };
      const bubbleGeo = (w: number, h: number, r: number, depth: number, segs: number) => {
        const g = new THREE.ExtrudeGeometry(bubbleShape(w, h, r), {
          depth, bevelEnabled: true, bevelThickness: depth * 0.45, bevelSize: r * 0.28, bevelSegments: segs, curveSegments: segs * 3,
        });
        g.center();
        return g;
      };

      // ---- centrepiece ----
      const core = new THREE.Group();
      const coreGeo = bubbleGeo(3.4, 2.3, 0.85, 0.5, 6);
      const coreMat = new THREE.MeshPhysicalMaterial({ color: ONYX, metalness: 0, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.2 });
      core.add(new THREE.Mesh(coreGeo, coreMat));
      const dotGeo = new THREE.SphereGeometry(0.22, 32, 24);
      const dotMat = new THREE.MeshPhysicalMaterial({ color: TONES[toneRef.current], metalness: 0.05, roughness: 0.25, clearcoat: 1, emissive: TONES[toneRef.current], emissiveIntensity: 0.15 });
      const dots = [-0.75, 0, 0.75].map((x) => {
        const d = new THREE.Mesh(dotGeo, dotMat);
        d.position.set(x, 0.05, 0.42);
        core.add(d);
        return d;
      });
      scene.add(core);

      // ---- the ring ----
      const smallGeo = bubbleGeo(1.5, 1, 0.38, 0.26, 4);
      const onyxMat = new THREE.MeshPhysicalMaterial({ color: 0x141416, metalness: 0.05, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.4 });
      const paperMat = new THREE.MeshPhysicalMaterial({ color: 0xf7f5ef, metalness: 0, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.15 });
      const accentMat = new THREE.MeshPhysicalMaterial({ color: TONES[toneRef.current], metalness: 0.05, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12 });
      const total = mobile ? 18 : 30;
      const nAccent = Math.round(total * 0.2), nPaper = Math.round(total * 0.24), nOnyx = total - nAccent - nPaper;
      const meshes = [
        new THREE.InstancedMesh(smallGeo, onyxMat, nOnyx),
        new THREE.InstancedMesh(smallGeo, paperMat, nPaper),
        new THREE.InstancedMesh(smallGeo, accentMat, nAccent),
      ];
      meshes.forEach((m) => { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); });

      let seed = 29;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      type B = { mesh: import("three").InstancedMesh; i: number; th: number; r: number; y: number; s: number; ph: number; sx: number; sy: number; sz: number; off: import("three").Vector3 };
      const ring: B[] = [];
      // interleave materials around the ring so colours are spread evenly
      const slots: { mesh: import("three").InstancedMesh; i: number }[] = [];
      const left = [nOnyx, nPaper, nAccent], used = [0, 0, 0];
      for (let k = 0; k < total; k++) {
        const m = k % 5 === 2 && used[2] < left[2] ? 2 : k % 4 === 1 && used[1] < left[1] ? 1 : used[0] < left[0] ? 0 : used[1] < left[1] ? 1 : 2;
        slots.push({ mesh: meshes[m], i: used[m]++ });
      }
      slots.forEach(({ mesh, i }, k) => {
        ring.push({
          mesh, i,
          th: (k / total) * Math.PI * 2 + (rnd() - 0.5) * 0.12,
          r: 0.95 + rnd() * 0.4,
          y: (rnd() - 0.5) * 0.55,
          s: 0.7 + rnd() * 0.6,
          ph: rnd() * Math.PI * 2,
          // where it starts before the ring assembles (scattered across the section)
          sx: (rnd() - 0.5) * 2.6, sy: (rnd() - 0.5) * 2.2, sz: -rnd() * 1.5,
          off: new THREE.Vector3(),
        });
      });

      // ---- layout (computed in px, converted to world units at z = 0) ----
      const C = new THREE.Vector3(); // ring centre
      let R = 2.4, unit = 1, halfW = 6, halfH = 3.75;
      const resize = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
        halfW = halfH * camera.aspect;
        const pxPerUnit = h / (2 * halfH);
        // desktop: upper right, clear of the headline. phones: the reserved band at the top.
        const cx = mobile ? w * 0.5 : w * 0.8;
        const cy = mobile ? Math.min(w * 0.36, 260) : h * 0.3;
        const rPx = mobile ? w * 0.3 : Math.min(w * 0.13, 230);
        C.set((cx / w - 0.5) * 2 * halfW, (0.5 - cy / h) * 2 * halfH, 0);
        R = rPx / pxPerUnit;
        unit = R / 2.4;
        core.scale.setScalar(unit * 0.62);
        renderer.render(scene, camera); // resizing clears the canvas: redraw now (matters when the loop is paused)
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // ---- input ----
      const pointer = { x: 0, y: 0, tx: 0, ty: 0, wx: 99, wy: 99, inside: false };
      let burst = 0;
      const toWorld = (ev: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const nx = (ev.clientX - r.left) / r.width, ny = (ev.clientY - r.top) / r.height;
        pointer.inside = nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1;
        pointer.tx = nx - 0.5;
        pointer.ty = ny - 0.5;
        pointer.wx = (nx - 0.5) * 2 * halfW;
        pointer.wy = (0.5 - ny) * 2 * halfH;
      };
      const onMove = (ev: PointerEvent) => toWorld(ev);
      const onDown = (ev: PointerEvent) => { toWorld(ev); if (pointer.inside) burst = 1; };
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });

      // ---- loop ----
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), pos = new THREE.Vector3(), scl = new THREE.Vector3();
      const tilt = new THREE.Euler(), tiltM = new THREE.Matrix4(), local = new THREE.Vector3(), push = new THREE.Vector3();
      const target = new THREE.Color(), clock = new THREE.Timer();
      let phi = 0, spinV = 0, assemble = reduce ? 1 : 0;
      let raf = 0, running = false, shown = false;

      const frame = () => {
        const dt = Math.min((clock.update(), clock.getDelta()), 0.05);
        const t = clock.getElapsed();

        // assemble as the section scrolls in
        if (!reduce) {
          const r = el.getBoundingClientRect(), vh = window.innerHeight;
          const k = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.85)));
          const goal = 1 - Math.pow(1 - k, 3);
          assemble += (goal - assemble) * 0.08;
        }

        // spin: steady drift + a kick when the choice changes
        if (kickRef.current > 0) { spinV += 4.2 * kickRef.current; kickRef.current = 0; burst = Math.max(burst, 0.55); }
        spinV *= Math.pow(0.12, dt);
        phi += dt * (0.22 + spinV);
        burst *= Math.pow(0.08, dt);

        pointer.x += (pointer.tx - pointer.x) * 0.06;
        pointer.y += (pointer.ty - pointer.y) * 0.06;
        camera.position.x = pointer.x * 0.9;
        camera.position.y = -pointer.y * 0.6;
        camera.lookAt(0, 0, 0);

        // colour follows the chosen chip
        target.setHex(TONES[toneRef.current]);
        accentMat.color.lerp(target, 0.08);
        dotMat.color.lerp(target, 0.08);
        dotMat.emissive.lerp(target, 0.08);

        // centrepiece
        core.position.set(C.x, C.y + Math.sin(t * 0.9) * 0.12 * unit, 0);
        core.rotation.set(-0.22 + pointer.y * 0.4, -0.46 + Math.sin(t * 0.4) * 0.14 + pointer.x * 0.7, 0.05);
        const coreS = unit * 0.62 * (1 + spinV * 0.03);
        core.scale.setScalar(coreS);
        dots.forEach((d, i) => {
          const k = Math.max(0, Math.sin(t * 4.4 - i * 0.8));
          d.position.z = 0.42 + k * 0.14;
          d.scale.setScalar(1 + k * 0.25);
        });

        // ring
        tilt.set(0.42 + pointer.y * 0.35, 0, -0.32 + pointer.x * 0.25);
        tiltM.makeRotationFromEuler(tilt);
        const reach = R * (1.15 + burst * 0.9);
        for (const b of ring) {
          const a = b.th + phi;
          local.set(Math.cos(a) * R * b.r, (b.y + Math.sin(t * 0.7 + b.ph) * 0.08) * R, Math.sin(a) * R * b.r).applyMatrix4(tiltM);
          // scattered → ring
          const sc = 1 - assemble;
          pos.set(
            C.x + local.x + sc * b.sx * halfW,
            C.y + local.y + sc * b.sy * halfH - sc * 1.5,
            local.z + sc * b.sz * 6,
          );
          // pointer pushes bubbles aside
          push.set(0, 0, 0);
          if (pointer.inside) {
            const dx = pos.x - pointer.wx, dy = pos.y - pointer.wy, d = Math.hypot(dx, dy);
            if (d < reach && d > 0.001) {
              const f = Math.pow(1 - d / reach, 2) * R * (0.75 + burst * 1.4);
              push.set((dx / d) * f, (dy / d) * f, f * 0.6);
            }
          }
          b.off.lerp(push, push.lengthSq() > b.off.lengthSq() ? 0.22 : 0.06);
          pos.add(b.off);

          e.set(
            Math.sin(t * 0.6 + b.ph) * 0.3 + b.off.y * 0.25,
            -Math.sin(a) * 0.7 + b.off.x * 0.3 + sc * b.ph,
            Math.cos(t * 0.5 + b.ph) * 0.15,
          );
          q.setFromEuler(e);
          scl.setScalar(unit * 0.3 * b.s * (0.4 + assemble * 0.6));
          m4.compose(pos, q, scl);
          b.mesh.setMatrixAt(b.i, m4);
        }
        meshes.forEach((m) => (m.instanceMatrix.needsUpdate = true));

        renderer.render(scene, camera);
        if (!shown) { shown = true; canvas.style.opacity = "1"; }
        if (running) raf = requestAnimationFrame(frame);
      };
      const play = () => {
        if (running || reduce) return;
        running = true;
        (clock.update(), clock.getDelta());
        raf = requestAnimationFrame(frame);
      };
      const stop = () => { running = false; cancelAnimationFrame(raf); };

      if (reduce) frame();
      let onScreen = false;
      const io = new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen && !document.hidden) play(); else stop();
      }, { rootMargin: "200px 0px" });
      io.observe(el);
      const onVis = () => (document.hidden || !onScreen ? stop() : play());
      document.addEventListener("visibilitychange", onVis);

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onDown);
        [coreGeo, dotGeo, smallGeo].forEach((g) => g.dispose());
        [coreMat, dotMat, onyxMat, paperMat, accentMat].forEach((m) => m.dispose());
        meshes.forEach((m) => m.dispose());
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        canvas.remove();
      };
    };

    // three.js only downloads once the visitor scrolls within ~1.5 screens of this section,
    // so the homepage's first load doesn't pay for it
    const kick = () => { if (!disposed) start(); };
    const idle = "requestIdleCallback" in window;
    let id = 0;
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      id = idle ? window.requestIdleCallback(kick, { timeout: 600 }) : window.setTimeout(kick, 100);
    }, { rootMargin: "150% 0px" });
    near.observe(host.current!);

    return () => {
      disposed = true;
      near.disconnect();
      if (id) { if (idle) window.cancelIdleCallback(id); else window.clearTimeout(id); }
      cleanup();
    };
  }, []);

  return <div ref={host} className={className} aria-hidden />;
}
