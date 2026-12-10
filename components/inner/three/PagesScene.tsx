"use client";
/**
 * /work/[slug]: three website pages floating in layers (onyx, paper, gold), like the screens
 * of the site in the case study. Calm on purpose:
 * - the stack sways slowly and breathes (the layers drift apart and back)
 * - it leans gently toward the pointer
 * - hovering opens the layers a little further, as if fanning through the pages
 */
import Stage3D, { ease, materials, type Pointer, type SceneCtx } from "./Stage3D";

type Mat = import("three").Material;

export default function PagesScene({ className = "" }: { className?: string }) {
  const build = ({ THREE, scene }: SceneCtx) => {
    const m = materials(THREE);

    // a rounded, slightly thick "screen"
    const slab = (w: number, h: number, r: number, depth: number) => {
      const s = new THREE.Shape();
      const x = -w / 2, y = -h / 2;
      s.moveTo(x + r, y);
      s.lineTo(x + w - r, y);
      s.quadraticCurveTo(x + w, y, x + w, y + r);
      s.lineTo(x + w, y + h - r);
      s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      s.lineTo(x + r, y + h);
      s.quadraticCurveTo(x, y + h, x, y + h - r);
      s.lineTo(x, y + r);
      s.quadraticCurveTo(x, y, x + r, y);
      const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 10 });
      g.translate(0, 0, -depth / 2);
      return g;
    };
    const bar = (w: number, h: number, mat: Mat, x: number, y: number) => {
      const mesh = new THREE.Mesh(slab(w, h, Math.min(w, h) / 2, 0.04), mat);
      mesh.position.set(x, y, 0.08);
      return mesh;
    };

    const W = 2.6, H = 1.75;
    const page = (body: Mat, ink: Mat, accent: Mat) => {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(slab(W, H, 0.16, 0.08), body));
      // a page's contents: a nav line, a headline, two lines of text, a button
      g.add(bar(W * 0.84, 0.06, ink, 0, H / 2 - 0.22));
      g.add(bar(W * 0.5, 0.2, ink, -W * 0.17, 0.25));
      g.add(bar(W * 0.62, 0.07, ink, -W * 0.11, -0.05));
      g.add(bar(W * 0.46, 0.07, ink, -W * 0.19, -0.22));
      g.add(bar(W * 0.26, 0.17, accent, -W * 0.29, -0.52));
      return g;
    };

    const back = page(m.onyx, m.paper, m.gold);
    const mid = page(m.paper, m.onyx, m.gold);
    const front = page(m.gold, m.onyx, m.onyx);
    const layers = [back, mid, front];
    const stack = new THREE.Group();
    stack.add(...layers);
    scene.add(stack);

    const lean = { x: 0, y: 0 };
    let open = 0;
    return {
      frame(t: number, dt: number, p: Pointer) {
        lean.x = ease(lean.x, Math.max(-1, Math.min(1, p.x)), 1.6, dt);
        lean.y = ease(lean.y, Math.max(-1, Math.min(1, p.y)), 1.6, dt);
        open = ease(open, p.inside ? 1 : 0, 2, dt);
        const breathe = (Math.sin(t * 0.7) + 1) / 2; // 0..1, slow
        const gap = 0.55 + breathe * 0.14 + open * 0.3;
        layers.forEach((l, n) => {
          const k = n - 1; // -1, 0, 1
          l.position.set(k * (0.78 + open * 0.14), k * -0.5, k * gap);
          l.rotation.z = k * 0.015 * Math.sin(t * 0.5 + n);
        });
        stack.position.y = Math.sin(t * 0.6) * 0.08;
        stack.rotation.set(-0.22 + lean.y * 0.12, -0.42 + Math.sin(t * 0.35) * 0.08 + lean.x * 0.22, 0.03);
      },
      dispose() {},
    };
  };

  return <Stage3D build={build} distance={8.2} fov={32} className={className} />;
}
