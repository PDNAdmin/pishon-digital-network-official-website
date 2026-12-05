"use client";
/**
 * 404: a compass that's lost too.
 * - the needle wanders, searching; when the pointer moves it swings to follow it
 * - hovering the "Back to home" button makes it point at the button
 * - click: it spins wildly, then settles pointing home (and says so)
 */
import { useEffect, useRef, type RefObject } from "react";
import Stage3D, { ease, materials, type SceneApi, type SceneCtx } from "./Stage3D";
import { EggBubble, useEgg } from "./Egg";

export default function CompassScene({ homeRef, className = "" }: { homeRef: RefObject<HTMLElement | null>; className?: string }) {
  const { msg, n, say } = useEgg();
  const api = useRef<SceneApi | null>(null);

  // hovering the home button: point at it
  useEffect(() => {
    const b = homeRef.current;
    if (!b) return;
    const on = () => api.current?.poke?.("home", true);
    const off = () => api.current?.poke?.("home", false);
    b.addEventListener("pointerenter", on);
    b.addEventListener("pointerleave", off);
    b.addEventListener("focus", on);
    b.addEventListener("blur", off);
    return () => {
      b.removeEventListener("pointerenter", on);
      b.removeEventListener("pointerleave", off);
      b.removeEventListener("focus", on);
      b.removeEventListener("blur", off);
    };
  }, [homeRef]);

  const build = ({ THREE, scene, host }: SceneCtx) => {
    const m = materials(THREE);
    const compass = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.8, 0.2, 24, 96), m.gold);
    const face = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.16, 96), m.onyx);
    face.rotation.x = Math.PI / 2;
    face.position.z = -0.06;
    // 4 tick marks
    const tickGeo = new THREE.BoxGeometry(0.08, 0.32, 0.04);
    for (let i = 0; i < 4; i++) {
      const tk = new THREE.Mesh(tickGeo, m.paper);
      const a = (i / 4) * Math.PI * 2;
      tk.position.set(Math.sin(a) * 1.38, Math.cos(a) * 1.38, 0.05);
      tk.rotation.z = -a;
      compass.add(tk);
    }
    const needle = new THREE.Group();
    const north = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.25, 4), m.gold);
    north.position.y = 0.62;
    const south = new THREE.Mesh(new THREE.ConeGeometry(0.2, 1.25, 4), m.paper);
    south.position.y = -0.62;
    south.rotation.z = Math.PI;
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), m.gold);
    needle.add(north, south, cap);
    needle.position.z = 0.2;
    compass.add(rim, face, needle);
    scene.add(compass);

    let angle = 0, spinV = 0, pointHome = false, settleHome = 0, lastMove = -10, now = 0;
    let lpx = 0, lpy = 0;
    const tilt = { x: 0, y: 0 };
    const aimAt = (x: number, y: number) => {
      const r = host.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      return Math.atan2(-(x - cx), -(y - cy)); // 0 = up
    };
    const homeAngle = () => {
      const b = homeRef.current?.getBoundingClientRect();
      return b ? aimAt(b.left + b.width / 2, b.top + b.height / 2) : 0;
    };
    const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

    return {
      frame(t: number, dt: number, p: { x: number; y: number; px: number; py: number }) {
        now = t;
        if (p.px !== lpx || p.py !== lpy) { lastMove = t; lpx = p.px; lpy = p.py; }
        tilt.x = ease(tilt.x, Math.max(-1.2, Math.min(1.2, p.x)), 2.5, dt);
        tilt.y = ease(tilt.y, Math.max(-1.2, Math.min(1.2, p.y)), 2.5, dt);
        let target: number;
        if (pointHome || t < settleHome) target = homeAngle();
        else if (t - lastMove < 1.6) target = aimAt(p.px, p.py);
        else target = Math.sin(t * 0.7) * 1.6 + Math.sin(t * 1.9) * 0.7; // lost, searching
        if (Math.abs(spinV) > 0.5) {
          spinV *= Math.exp(-1.6 * dt);
          angle += spinV * dt;
        } else {
          angle += wrap(target - angle) * (1 - Math.exp(-5 * dt));
        }
        needle.rotation.z = angle + Math.sin(t * 9) * 0.015;
        compass.rotation.set(-tilt.y * 0.35, tilt.x * 0.45, 0);
        compass.position.y = Math.sin(t * 1.1) * 0.08;
      },
      click() {
        spinV = 22 + Math.random() * 8;
        settleHome = now + 4;
        say("Found it. Home's that way.");
      },
      poke(what: unknown, on: unknown) {
        if (what === "home") pointHome = !!on;
      },
      dispose() {},
    };
  };

  return (
    <div className={`${className.includes("absolute") ? "" : "relative"} ${className}`}>
      <Stage3D build={build} apiRef={api} distance={10} className="h-full w-full" />
      <EggBubble msg={msg} n={n} className="left-[62%] top-[6%]" />
    </div>
  );
}
