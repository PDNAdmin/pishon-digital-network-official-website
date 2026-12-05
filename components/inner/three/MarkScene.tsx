"use client";
/**
 * /about: the PDN mark, extruded in gold with an onyx backplate.
 * - floats, and turns to face the pointer
 * - click: a flick spin with momentum (several clicks stack up speed)
 * - easter egg: after 6 full turns it says something
 */
import Stage3D, { ease, materials, type SceneCtx } from "./Stage3D";
import { EggBubble, useEgg } from "./Egg";
import { LOGO_PATHS, LOGO_VIEWBOX } from "./logoPaths";

const LINES = ["6 spins. Okay, you can stop spinning us now.", "Still here? Book a call, we're more fun in person.", "Dizzy yet? We're not. Ever."];

export default function MarkScene({ className = "" }: { className?: string }) {
  const { msg, n, say } = useEgg();

  const build = ({ THREE, scene }: SceneCtx) => {
    const m = materials(THREE);
    const group = new THREE.Group();
    scene.add(group);
    let disposed = false;

    // SVGLoader is an addon: load it, then build the mark (the frame loop simply waits)
    import("three/examples/jsm/loaders/SVGLoader.js").then(({ SVGLoader }) => {
      if (disposed) return;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LOGO_VIEWBOX[0]} ${LOGO_VIEWBOX[1]}">${LOGO_PATHS.map((d) => `<path fill-rule="evenodd" d="${d}"/>`).join("")}</svg>`;
      const data = new SVGLoader().parse(svg);
      const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
      const geo = new THREE.ExtrudeGeometry(shapes, { depth: 6, bevelEnabled: true, bevelThickness: 1.2, bevelSize: 0.7, bevelSegments: 6, curveSegments: 18 });
      geo.center();
      const mark = new THREE.Mesh(geo, m.gold);
      mark.scale.set(0.06, -0.06, 0.06); // SVG y points down
      group.add(mark);
    });

    let spinV = 0, angle = 0, turns = 0, lastTurn = 0, said = 0;
    const look = { x: 0, y: 0 };
    return {
      frame(t: number, dt: number, p: { x: number; y: number }) {
        look.x = ease(look.x, Math.max(-1.2, Math.min(1.2, p.x)), 3, dt);
        look.y = ease(look.y, Math.max(-1.2, Math.min(1.2, p.y)), 3, dt);
        spinV *= Math.exp(-1.4 * dt);
        angle += spinV * dt;
        // when nearly stopped, settle back to facing front
        if (Math.abs(spinV) < 0.6) angle = ease(angle, Math.round(angle / (Math.PI * 2)) * Math.PI * 2, 3, dt);
        turns = Math.floor(Math.abs(angle) / (Math.PI * 2));
        if (turns >= lastTurn + 6) {
          lastTurn = turns;
          say(LINES[said++ % LINES.length]);
        }
        group.rotation.set(-look.y * 0.35, angle + look.x * 0.55, Math.sin(t * 0.6) * 0.04);
        group.position.y = Math.sin(t * 1.2) * 0.12;
      },
      click() {
        spinV += 9;
      },
      dispose() {
        disposed = true;
      },
    };
  };

  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <Stage3D build={build} distance={10} className="h-full w-full" />
      <EggBubble msg={msg} n={n} className="left-[4%] top-[2%]" />
    </div>
  );
}
