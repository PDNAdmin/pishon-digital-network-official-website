"use client";
/**
 * /work/[slug]: a rubber stamp (onyx handle, gold base) hovering over the case file.
 * - bobs and leans toward the pointer
 * - click: it slams down and leaves an ink mark ("DELIVERED"), slightly askew each time
 * - easter egg: from the third stamp the mark reads "MORE CUSTOMERS"
 */
import { useState } from "react";
import Stage3D, { ease, materials, type SceneCtx } from "./Stage3D";

type Mark = { id: number; x: number; r: number; text: string };

export default function StampScene({ className = "" }: { className?: string }) {
  const [marks, setMarks] = useState<Mark[]>([]);

  const build = ({ THREE, scene }: SceneCtx) => {
    const m = materials(THREE);
    const stamp = new THREE.Group();
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.52, 40, 28), m.onyx);
    knob.position.y = 2.05;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 1.1, 32), m.onyx);
    neck.position.y = 1.35;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.05, 0.34, 48), m.onyx);
    collar.position.y = 0.7;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.42, 64), m.gold);
    base.position.y = 0.32;
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.1, 64), m.onyx);
    pad.position.y = 0.06;
    stamp.add(knob, neck, collar, base, pad);
    scene.add(stamp);

    let down = 0, phase = 0, count = 0, id = 0;
    const lean = { x: 0, y: 0 };
    return {
      frame(t: number, dt: number, p: { x: number; y: number }) {
        lean.x = ease(lean.x, Math.max(-1.3, Math.min(1.3, p.x)), 3, dt);
        lean.y = ease(lean.y, Math.max(-1.3, Math.min(1.3, p.y)), 3, dt);
        if (phase === 1) {
          down = Math.min(1, down + dt * 7);
          if (down >= 1) {
            phase = 2;
            count++;
            const text = count >= 3 ? "MORE CUSTOMERS" : "DELIVERED";
            const mark = { id: id++, x: (Math.random() - 0.5) * 30, r: -14 + (Math.random() - 0.5) * 16, text };
            setMarks((ms) => [...ms.slice(-2), mark]);
          }
        } else {
          down = ease(down, 0, 5, dt);
          if (phase === 2 && down < 0.05) phase = 0;
        }
        const hover = 1 - down;
        stamp.position.set(lean.x * 0.25, -0.9 + hover * (0.9 + Math.sin(t * 1.6) * 0.12), 0);
        stamp.rotation.set(0.35 * hover - lean.y * 0.15 * hover, t * 0.25 * hover, (-0.12 - lean.x * 0.18) * hover);
        // squash on impact
        stamp.scale.set(1 + down * 0.04, 1 - down * 0.06, 1 + down * 0.04);
      },
      click() {
        if (phase === 0) phase = 1;
      },
      dispose() {},
    };
  };

  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} ${className}`}>
      {/* ink marks sit under the stamp */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[6%] flex justify-center" aria-live="polite">
        {marks.map((mk) => (
          <span key={mk.id} className="absolute bottom-0" style={{ transform: `translateX(${mk.x}px) rotate(${mk.r}deg)` }}>
            <span className="block animate-[pop_.35s_var(--ease-out-expo)] whitespace-nowrap rounded-[10px] border-[3px] border-gold px-3 py-1.5 font-mono text-[15px] font-bold uppercase tracking-[0.12em] text-gold opacity-90">
              {mk.text}
            </span>
          </span>
        ))}
      </div>
      <Stage3D build={build} distance={10} fov={32} className="relative h-full w-full" />
    </div>
  );
}
