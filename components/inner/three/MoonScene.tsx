"use client";
/**
 * /ai-assistants: a glossy gold crescent moon among a few twinkling stars.
 * - drifts and tilts toward the pointer
 * - click: the moon flips over and becomes the sun (and back): "day and night"
 * - easter egg: the bubble reports what the assistant is doing at that hour
 */
import Stage3D, { ease, materials, type SceneCtx } from "./Stage3D";
import { EggBubble, useEgg } from "./Egg";

const NIGHT = ["11:41 PM. Still answering.", "3:12 AM. Just booked a viewing.", "Midnight. Nobody waiting."];
const DAY = ["9:00 AM. Your summary's ready.", "Noon. Busy? It's got this.", "Daytime. Same assistant, same speed."];

export default function MoonScene({ className = "" }: { className?: string }) {
  const { msg, n, say } = useEgg();

  const build = ({ THREE, scene }: SceneCtx) => {
    const m = materials(THREE);
    // crescent: a circle minus an offset circle, as a 2D shape, extruded with a soft bevel
    const R = 1.6;
    const s = new THREE.Shape();
    s.absarc(0, 0, R, Math.PI * 0.3, Math.PI * 1.7, false);
    s.absarc(0.75, 0, R * 0.86, Math.PI * 1.62, Math.PI * 0.38, true);
    const moonGeo = new THREE.ExtrudeGeometry(s, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.18, bevelSegments: 10, curveSegments: 48 });
    moonGeo.center();
    const moon = new THREE.Mesh(moonGeo, m.gold);

    // sun: a gold ball with a ring of short rays (on the back of the same pivot)
    const sun = new THREE.Group();
    sun.add(new THREE.Mesh(new THREE.SphereGeometry(1.05, 48, 32), m.gold));
    const rayGeo = new THREE.CapsuleGeometry(0.11, 0.42, 6, 12);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const ray = new THREE.Mesh(rayGeo, m.gold);
      ray.position.set(Math.cos(a) * 1.65, Math.sin(a) * 1.65, 0);
      ray.rotation.z = a - Math.PI / 2;
      sun.add(ray);
    }
    sun.rotation.y = Math.PI;
    sun.position.z = -0.2;

    const pivot = new THREE.Group();
    pivot.add(moon, sun);
    scene.add(pivot);

    // stars: tiny paper octahedra that twinkle
    const starGeo = new THREE.OctahedronGeometry(0.09, 0);
    const stars = Array.from({ length: 9 }, (_, i) => {
      const st = new THREE.Mesh(starGeo, m.paper);
      const a = i * 2.4;
      st.position.set(Math.cos(a) * (2.4 + (i % 3) * 0.5), Math.sin(a) * (1.8 + (i % 2) * 0.4), -1 - (i % 4) * 0.4);
      scene.add(st);
      return { st, ph: i * 1.7 };
    });

    let day = false, flip = 0, wob = 0, i = 0;
    const tilt = { x: 0, y: 0 };
    return {
      frame(t: number, dt: number, p: { x: number; y: number }) {
        tilt.x = ease(tilt.x, Math.max(-1.3, Math.min(1.3, p.x)), 2.5, dt);
        tilt.y = ease(tilt.y, Math.max(-1.3, Math.min(1.3, p.y)), 2.5, dt);
        flip = ease(flip, day ? 1 : 0, 4.5, dt);
        wob = ease(wob, 0, 3, dt);
        pivot.rotation.set(-tilt.y * 0.3, flip * Math.PI + tilt.x * 0.45 + Math.sin(t * 0.5) * 0.08, -0.3 + Math.sin(t * 0.7) * 0.05 + wob * Math.sin(t * 22) * 0.12);
        pivot.position.y = Math.sin(t * 1.1) * 0.12;
        sun.rotation.z = t * 0.3;
        // only the side facing us is shown (the other one would peek around the crescent)
        const sunK = Math.max(0.001, Math.min(1, (flip - 0.35) / 0.3));
        sun.scale.setScalar(sunK);
        moon.scale.setScalar(Math.max(0.001, 1 - sunK));
        for (const s2 of stars) {
          const k = 0.5 + 0.5 * Math.sin(t * 2.2 + s2.ph);
          s2.st.scale.setScalar((0.4 + k * 0.9) * (1 - flip * 0.85));
          s2.st.rotation.y = t + s2.ph;
        }
      },
      click() {
        day = !day;
        wob = 1;
        say((day ? DAY : NIGHT)[i++ % 3]);
      },
      dispose() {},
    };
  };

  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <Stage3D build={build} distance={11} className="h-full w-full" />
      <EggBubble msg={msg} n={n} dark className="bottom-[8%] right-[52%]" />
    </div>
  );
}
