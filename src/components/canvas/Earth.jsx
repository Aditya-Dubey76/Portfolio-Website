import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";
import ErrorBoundary from "../ErrorBoundary";

const PLANET_MODEL = "/planet/scene.gltf";

const Earth = () => {
  const earth = useGLTF(PLANET_MODEL);

  return (
    <primitive
      object={earth.scene}
      scale={2.5}
      position-y={0}
      rotation-y={0}
    />
  );
};

useGLTF.preload(PLANET_MODEL);

const EarthFallback = () => (
  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#1a1035] via-[#151030] to-[#0b1220] flex items-center justify-center">
    <div className="w-28 h-28 sm:w-40 sm:h-40 rounded-full bg-[#915eff]/25 border border-[#915eff]/40 shadow-[0_0_60px_rgba(145,94,255,0.35)]" />
  </div>
);

const EarthScene = () => (
  <Canvas
    shadows
    frameloop="demand"
    dpr={[1, 1.5]}
    style={{ width: "100%", height: "100%", touchAction: "pan-y" }}
    gl={{ preserveDrawingBuffer: true, antialias: true, alpha: true }}
    camera={{
      fov: 45,
      near: 0.1,
      far: 200,
      position: [-4, 3, 6],
    }}
    onCreated={({ gl }) => {
      gl.setClearColor(0x000000, 0);
      gl.domElement.addEventListener(
        "webglcontextlost",
        (event) => event.preventDefault(),
        false
      );
    }}
  >
    <Suspense fallback={<CanvasLoader />}>
      <OrbitControls
        autoRotate
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
      <Earth />
    </Suspense>
    <Preload all />
  </Canvas>
);

const EarthCanvas = () => {
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [allow3D, setAllow3D] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllow3D(!reduced.matches);
    update();
    reduced.addEventListener("change", update);
    return () => reduced.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="w-full h-full pointer-events-none">
      <ErrorBoundary fallback={<EarthFallback />}>
        {visible && allow3D ? <EarthScene /> : <EarthFallback />}
      </ErrorBoundary>
    </div>
  );
};

export default EarthCanvas;
