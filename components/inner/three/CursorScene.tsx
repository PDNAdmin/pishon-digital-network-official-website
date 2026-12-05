"use client";
/**
 * /websites: a glossy onyx mouse cursor with a gold rim, hovering over the example site.
 * - leans toward wherever the visitor's pointer is ("it's looking at what you're looking at")
 * - click: it clicks back (presses in) and a gold ripple spreads out
 * - easter egg: 5 clicks → it does a victory spin and says something
 */
import Stage3D, { ease, materials, type SceneCtx } from "./Stage3D";
import { EggBubble, useEgg } from "./Egg";

const LINES = ["5 clicks. You'd make a great customer.", "Okay, okay. You've definitely found the button.", "Most visitors don't click this much. Yours will."];

export default function CursorScene({ className = "" }: { className?: string }) {
  const egg = useEgg();
  const say = egg.say;

  const build = ({ THREE, scene }: SceneCtx) => {
    const m = materials(THREE);
    // classic arrow cursor outline (tip at origin, pointing up-left)
    const s = new THREE.Shape();
    const pts: [number, number][] = [[0, 0], [0, -3.1], [0.78, -2.38], [1.32, -3.6], [1.86, -3.36], [1.33, -2.18], [2.32, -2.18]];
    s.moveTo(...pts[0]);
    pts.slice(1).forEach((q) => s.lineTo(...q));
    s.closePath();
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.42, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.12, bevelSegments: 6, curveSegments: 4 });
    geo.center();
    const cursor = new THREE.Mesh(geo, m.onyx);
    // gold rim: a slightly larger, thinner copy behind
    const rimGeo = new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.26, bevelSegments: 4 });
    rimGeo.center();
    const rim = new THREE.Mesh(rimGeo, m.gold);
    rim.position.z = -0.2;
    const pivot = new THREE.Group();
    pivot.add(cursor, rim);
    scene.add(pivot);

    // ripple rings
    const ringGeo = new THREE.TorusGeometry(1, 0.05, 12, 64);
    const ripples = Array.from({ length: 3 }, () => {
      const mat = new THREE.MeshBasicMaterial({ color: 0xf0c22e, transparent: true, opacity: 0 });
      const r = new THREE.Mesh(ringGeo, mat);
      r.visible = false;
      scene.add(r);
      return { r, mat, age: 9 };
    });
    let next = 0;
    let press = 0, spin = 0, clicks = 0, lean = { x: 0, y: 0 };

    return {
      frame(t: number, dt: number, p: { x: number; y: number }) {
        lean.x = ease(lean.x, Math.max(-1.4, Math.min(1.4, p.x)), 3, dt);
        lean.y = ease(lean.y, Math.max(-1.4, Math.min(1.4, p.y)), 3, dt);
        press = ease(press, 0, 9, dt);
        spin = ease(spin, 0, 2.2, dt);
        pivot.position.set(lean.x * 0.35, Math.sin(t * 1.4) * 0.14 + lean.y * 0.25, -press * 0.8);
        pivot.rotation.set(-0.35 - lean.y * 0.35 + press * 0.4, 0.45 + lean.x * 0.5 + spin * Math.PI * 2, -0.18 + Math.sin(t * 0.8) * 0.05);
        pivot.scale.setScalar(0.95 - press * 0.12);
        for (const rp of ripples) {
          if (rp.age > 1.2) { rp.r.visible = false; continue; }
          rp.age += dt;
          const k = rp.age / 1.2;
          rp.r.visible = true;
          rp.r.scale.setScalar(0.4 + k * 3.2);
          rp.mat.opacity = (1 - k) * 0.9;
        }
      },
      click() {
        press = 1;
        const rp = ripples[next++ % ripples.length];
        rp.age = 0;
        rp.r.position.set(pivot.position.x - 0.7, pivot.position.y + 1.2, -0.6);
        clicks++;
        if (clicks % 5 === 0) {
          spin = 1;
          say(LINES[(clicks / 5 - 1) % LINES.length]);
        }
      },
      dispose() {
        ringGeo.dispose();
        ripples.forEach((r) => r.mat.dispose());
      },
    };
  };

  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <Stage3D build={build} distance={11} className="h-full w-full" />
      <EggBubble msg={egg.msg} n={egg.n} className="bottom-[78%] left-[55%]" />
    </div>
  );
}
