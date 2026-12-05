"use client";
/**
 * /work: a fanned deck of project cards (one per project; the top one gold).
 * - the card nearest the pointer lifts out of the fan
 * - click: the deck shuffles (cards hop and re-order)
 * - easter egg: three quick clicks spin the deck into a full ring
 */
import Stage3D, { ease, materials, type SceneCtx } from "./Stage3D";
import { EggBubble, useEgg } from "./Egg";

export default function DeckScene({ count = 8, onGold = false, className = "" }: { count?: number; onGold?: boolean; className?: string }) {
  const { msg, n, say } = useEgg();

  const build = ({ THREE, scene }: SceneCtx) => {
    const m = materials(THREE);
    const w = 1.5, h = 2.05, r = 0.16;
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const cardGeo = new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 3, curveSegments: 6 });
    cardGeo.center();
    // ledger lines on each card's face: a "photo" block and two text bars
    const photoGeo = new THREE.BoxGeometry(w * 0.8, h * 0.42, 0.012);
    const barGeo = new THREE.BoxGeometry(w * 0.6, 0.09, 0.012);
    const shortGeo = new THREE.BoxGeometry(w * 0.38, 0.09, 0.012);

    const cards = Array.from({ length: count }, (_, i) => {
      const g = new THREE.Group();
      const gold = i === count - 1;
      g.add(new THREE.Mesh(cardGeo, gold ? (onGold ? m.onyx : m.gold) : m.paper));
      const photo = new THREE.Mesh(photoGeo, gold && onGold ? m.gold : m.onyx);
      photo.position.set(0, h * 0.18, 0.05);
      const ink = gold && onGold ? m.paper : m.onyx;
      const bar = new THREE.Mesh(barGeo, ink);
      bar.position.set(-w * 0.1, -h * 0.17, 0.05);
      const bar2 = new THREE.Mesh(shortGeo, ink);
      bar2.position.set(-w * 0.21, -h * 0.28, 0.05);
      g.add(photo, bar, bar2);
      scene.add(g);
      return { g, slot: i, lift: 0, hop: 0 };
    });

    let ring = 0, ringTarget = 0, spin = 0;
    const clicksAt: number[] = [];
    let now = 0;

    return {
      frame(t: number, dt: number, p: { x: number; y: number; inside: boolean }) {
        now = t;
        ring = ease(ring, ringTarget, 3, dt);
        spin += dt * (0.15 + ring * 0.6);
        const hover = p.inside ? ((p.x + 1) / 2) * (count - 1) : -10;
        cards.forEach((c) => {
          const k = c.slot / (count - 1) - 0.5; // -0.5..0.5
          c.lift = ease(c.lift, Math.max(0, 1 - Math.abs(hover - c.slot)), 8, dt);
          c.hop = ease(c.hop, 0, 4, dt);
          // fan
          const fa = k * 1.25;
          const fx = Math.sin(fa) * 2.6, fy = Math.cos(fa) * 2.6 - 2.6 - 0.2 + c.lift * 0.45 + c.hop * 1.4;
          // ring
          const ra = (c.slot / count) * Math.PI * 2 + spin;
          const rx = Math.sin(ra) * 2.1, ry = Math.cos(ra) * 0.5, rz = Math.cos(ra) * 1.6;
          c.g.position.set(fx + (rx - fx) * ring, fy + (ry - fy) * ring + Math.sin(t * 1.2 + c.slot) * 0.03, c.slot * 0.035 + c.lift * 0.3 + rz * ring);
          c.g.rotation.set(-0.15 + c.hop * 0.6, ra * ring + 0.25 * (1 - ring), -fa * (1 - ring));
          c.g.scale.setScalar(0.9 + c.lift * 0.08);
        });
      },
      click() {
        clicksAt.push(now);
        while (clicksAt.length && now - clicksAt[0] > 1.4) clicksAt.shift();
        if (clicksAt.length >= 3) {
          clicksAt.length = 0;
          ringTarget = ringTarget ? 0 : 1;
          if (ringTarget) say(`All ${count} projects. One question: did it bring in more customers?`);
          return;
        }
        if (ringTarget) { ringTarget = 0; return; }
        // shuffle: rotate slots by a random amount, everyone hops
        const shift = 1 + Math.floor(Math.random() * (count - 1));
        cards.forEach((c, i) => {
          c.slot = (c.slot + shift) % count;
          c.hop = 0.6 + ((i * 7) % 5) * 0.12;
        });
      },
      dispose() {},
    };
  };

  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <Stage3D build={build} distance={9} className="h-full w-full" />
      <EggBubble msg={msg} n={n} dark={!onGold} className="left-[4%] top-[4%]" />
    </div>
  );
}
