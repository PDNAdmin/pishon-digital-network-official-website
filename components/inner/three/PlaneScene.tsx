"use client";
/**
 * /blog: a folded paper plane (white wings, gold keel).
 * - glides in a lazy figure-of-eight; when the pointer is over the stage it chases it, banking into turns
 * - click: a loop-the-loop
 * - easter egg: the third loop gets a remark
 */
import Stage3D, { ease, materials, type SceneCtx } from "./Stage3D";
import { EggBubble, useEgg } from "./Egg";

const LINES = ["Three loops. Our articles land soon. Straighter than this.", "Show-off. (The plane, not you.)", "Still looping. The first guides are being written."];

export default function PlaneScene({ className = "" }: { className?: string }) {
  const { msg, n, say } = useEgg();

  const build = ({ THREE, scene }: SceneCtx) => {
    const m = materials(THREE);
    const paper = m.paper.clone();
    paper.side = THREE.DoubleSide;
    paper.flatShading = true;
    const gold = m.gold.clone();
    gold.side = THREE.DoubleSide;
    gold.flatShading = true;

    const V = {
      nose: [0, 0, 1.7],
      lt: [-1.25, 0.12, -0.95],
      rt: [1.25, 0.12, -0.95],
      tail: [0, 0, -0.95],
      keel: [0, -0.42, -0.95],
    } as const;
    const tri = (...pts: (readonly number[])[]) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pts.flat(), 3));
      g.computeVertexNormals();
      return g;
    };
    const plane = new THREE.Group();
    plane.add(
      new THREE.Mesh(tri(V.nose, V.lt, V.tail), paper),
      new THREE.Mesh(tri(V.nose, V.tail, V.rt), paper),
      new THREE.Mesh(tri(V.nose, V.tail, V.keel), gold),
      new THREE.Mesh(tri(V.nose, V.keel, V.tail), gold),
    );
    const holder = new THREE.Group(); // position + heading
    holder.add(plane);
    scene.add(holder);

    const pos = new THREE.Vector3(), prev = new THREE.Vector3(), target = new THREE.Vector3();
    let bank = 0, loop = 0, looping = false, loops = 0, heading = 0;
    let halfW = 3, halfH = 2;

    return {
      resize(w: number, h: number) {
        halfH = Math.tan((30 * Math.PI) / 360) * 10;
        halfW = halfH * (w / h);
      },
      frame(t: number, dt: number, p: { x: number; y: number; inside: boolean }) {
        if (p.inside) target.set(p.x * halfW * 0.8, p.y * halfH * 0.75, 0);
        else target.set(Math.sin(t * 0.45) * halfW * 0.6, Math.sin(t * 0.9) * halfH * 0.45, Math.cos(t * 0.45) * 0.8);
        prev.copy(pos);
        pos.x = ease(pos.x, target.x, 1.6, dt);
        pos.y = ease(pos.y, target.y, 1.6, dt);
        pos.z = ease(pos.z, target.z, 1.6, dt);
        const vx = (pos.x - prev.x) / Math.max(dt, 1e-4), vy = (pos.y - prev.y) / Math.max(dt, 1e-4);
        // face the direction of travel (mostly sideways on screen), bank into turns
        const want = Math.abs(vx) + Math.abs(vy) > 0.05 ? Math.atan2(vx, 0.9) : heading;
        heading = ease(heading, want, 3, dt);
        bank = ease(bank, -vx * 0.25, 4, dt);
        if (looping) {
          loop += dt * 4.2;
          if (loop >= Math.PI * 2) { loop = 0; looping = false; }
        }
        holder.position.set(pos.x, pos.y + Math.sin(loop) * 0.8, pos.z);
        holder.rotation.set(0, heading, 0);
        plane.rotation.set(-0.15 - vy * 0.12 - loop, 0, bank + Math.sin(t * 1.3) * 0.06);
        holder.scale.setScalar(0.62);
      },
      click() {
        if (looping) return;
        looping = true;
        loops++;
        if (loops % 3 === 0) say(LINES[(loops / 3 - 1) % LINES.length]);
      },
      dispose() {
        paper.dispose();
        gold.dispose();
      },
    };
  };

  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <Stage3D build={build} distance={10} className="h-full w-full" />
      <EggBubble msg={msg} n={n} dark className="bottom-[6%] right-[4%]" />
    </div>
  );
}
