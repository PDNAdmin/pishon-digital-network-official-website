"use client";
/**
 * Source of the homepage hero background video (dev only; see scripts/record-hero.js).
 *
 * The same "night inbox" scene the hero used to render live, made deterministic and seamlessly
 * loopable: everything is a function of t, and every motion completes a whole number of cycles
 * in LOOP seconds (each bubble's wrap range is matched to its speed), so frame LOOP == frame 0.
 * The recorder calls window.__heroRender(t) and reads the canvas.
 *
 * ?m=1 renders the phone composition (portrait, fewer bubbles, centrepiece low).
 */
import { useEffect, useRef } from "react";

export const LOOP = 30; // seconds

const ONYX = 0x0f0f10;
const GOLD = 0xf0c22e;
const ACCENTS = [0xff6a3d, 0x2ee88a, 0x6f8bff];

declare global {
  interface Window { __heroRender?: (t: number) => string; __heroReady?: boolean }
}

export default function HeroRecorder() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    let dispose = () => {};
    let cancelled = false; // Strict Mode mounts twice in dev: only the surviving run may render
    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (cancelled) return;
      const mobile = new URLSearchParams(location.search).get("m") === "1";
      const W = window.innerWidth, H = window.innerHeight;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, preserveDrawingBuffer: true });
      renderer.setPixelRatio(1);
      renderer.setSize(W, H);
      renderer.setClearColor(ONYX, 1);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(ONYX, 9, 26);
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const camera = new THREE.PerspectiveCamera(30, W / H, 0.1, 60);
      camera.position.set(0, 0, 14);
      camera.lookAt(0, 0, 0);
      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(5, 6, 8);
      const rim = new THREE.DirectionalLight(GOLD, 1.2);
      rim.position.set(-6, -2, -4);
      scene.add(key, rim);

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

      // centrepiece (full quality: it's rendered once, offline)
      const hero = new THREE.Group();
      hero.add(new THREE.Mesh(bubbleGeo(3.4, 2.3, 0.85, 0.5, 6), new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.22, clearcoat: 0.6, clearcoatRoughness: 0.2 })));
      const dotMat = new THREE.MeshPhysicalMaterial({ color: ONYX, metalness: 0.2, roughness: 0.15, clearcoat: 1 });
      const dotGeo = new THREE.SphereGeometry(0.22, 32, 24);
      const dots = [-0.75, 0, 0.75].map((x) => {
        const d = new THREE.Mesh(dotGeo, dotMat);
        d.position.set(x, 0.05, 0.42);
        hero.add(d);
        return d;
      });
      const halfW = Math.tan(THREE.MathUtils.degToRad(15)) * 14 * (W / H);
      const heroBase = mobile ? new THREE.Vector3(1.1, -3.2, 0) : new THREE.Vector3(halfW - 0.85, 0.3, 0);
      hero.position.copy(heroBase);
      hero.scale.setScalar(mobile ? 0.72 : 0.78);
      scene.add(hero);

      // the field
      const smallGeo = bubbleGeo(1.5, 1, 0.38, 0.26, 3);
      const mats = [
        new THREE.MeshPhysicalMaterial({ color: 0x1b1b1e, metalness: 0.1, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.12 }),
        new THREE.MeshPhysicalMaterial({ color: GOLD, metalness: 1, roughness: 0.3 }),
        new THREE.MeshPhysicalMaterial({ metalness: 0.05, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.15 }),
      ];
      const total = mobile ? 26 : 64;
      const counts = [Math.round(total * 0.72), Math.round(total * 0.16)];
      counts.push(total - counts[0] - counts[1]);
      const meshes = counts.map((n, m) => new THREE.InstancedMesh(smallGeo, mats[m], n));
      let seed = 11;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      const TAU = Math.PI * 2;
      const tanHalf = Math.tan(THREE.MathUtils.degToRad(15));
      type P = { x: number; y0: number; z: number; R: number; rx: number; ry: number; rz: number; s: number; spinK: number; ph: number };
      const field: { mesh: import("three").InstancedMesh; i: number; p: P }[] = [];
      meshes.forEach((mesh, m) => {
        for (let i = 0; i < mesh.count; i++) {
          const side = rnd() < (mobile ? 0.5 : 0.78) ? 1 : -1;
          let x = side > 0 ? 0.5 + rnd() * (mobile ? 3.5 : 8.5) : -(1.5 + rnd() * 8);
          const z = -2 - rnd() * 14;
          if (!mobile && m > 0) x = (0.56 + rnd() * 0.42) * 0.43 * (14 - z);
          // wrap range: just taller than the view at this depth, so one lap of LOOP seconds
          // gives about the same on-screen drift speed as the live scene had
          const R = 2 * (tanHalf * (14 - z) + 1.2) * (1 + rnd() * 0.35);
          const s = 0.45 + rnd() * 0.7;
          field.push({ mesh, i, p: { x, y0: rnd() * R, z, R, rx: (rnd() - 0.5) * 0.9, ry: (rnd() - 0.5) * 1.6, rz: (rnd() - 0.5) * 0.6, s, spinK: rnd() < 0.3 ? (rnd() < 0.5 ? -1 : 1) : 0, ph: rnd() * TAU } });
          if (m === 2) mesh.setColorAt(i, new THREE.Color(ACCENTS[i % ACCENTS.length]));
        }
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        scene.add(mesh);
      });

      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), pos = new THREE.Vector3(), scl = new THREE.Vector3();
      window.__heroRender = (t: number) => {
        const w = TAU / LOOP; // one cycle per loop
        for (const { mesh, i, p } of field) {
          const y = ((p.y0 + (t / LOOP) * p.R) % p.R) - p.R / 2;
          pos.set(p.x, y, p.z);
          e.set(p.rx + Math.sin(w * t + p.x) * 0.15, p.ry + (p.spinK ? p.spinK * w * t : Math.sin(w * t + p.ph) * 0.7), p.rz);
          q.setFromEuler(e);
          scl.setScalar(p.s);
          m4.compose(pos, q, scl);
          mesh.setMatrixAt(i, m4);
        }
        meshes.forEach((mm) => (mm.instanceMatrix.needsUpdate = true));
        hero.position.y = heroBase.y + Math.sin(w * 4 * t) * 0.18;
        hero.rotation.set(-0.12, -0.42 + Math.sin(w * 2 * t) * 0.12, 0.06);
        dots.forEach((d, i) => {
          const k = Math.max(0, Math.sin(w * 20 * t - i * 0.8));
          d.position.z = 0.42 + k * 0.12;
          d.scale.setScalar(1 + k * 0.22);
        });
        renderer.render(scene, camera);
        return renderer.domElement.toDataURL("image/jpeg", 0.95).split(",")[1];
      };
      window.__heroRender(0);
      window.__heroReady = true;
      dispose = () => { renderer.dispose(); renderer.domElement.remove(); };
    })();
    return () => { cancelled = true; dispose(); };
  }, []);

  return <div ref={host} className="fixed inset-0 z-[100] bg-ink" />;
}
