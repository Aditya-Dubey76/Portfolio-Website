import { useEffect, useMemo, useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

import ErrorBoundary from "../ErrorBoundary";

const NeonRing = ({
  args,
  rotation,
  color,
  emissive,
  speed,
  scale3,
}) => {
  const ref = useRef();

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.z += delta * speed;
  });

  return (
    <mesh ref={ref} rotation={rotation} scale={scale3 || 1}>
      <torusGeometry args={args} />
      <meshStandardMaterial
        color={color}
        metalness={0.85}
        roughness={0.15}
        emissive={emissive}
        emissiveIntensity={0.55}
        toneMapped={false}
      />
    </mesh>
  );
};

const Core = ({ scale = 0.45 }) => {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.x = t * 0.25;
    ref.current.rotation.y = t * 0.4;
  });

  return (
    <mesh ref={ref} scale={scale}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#915eff"
        emissive="#4c1d95"
        emissiveIntensity={0.7}
        metalness={0.65}
        roughness={0.25}
        flatShading
        toneMapped={false}
      />
    </mesh>
  );
};

const HorizonParticles = () => {
  const ref = useRef();
  const positions = useMemo(() => {
    const count = 280;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2;
      const r = 2.2 + Math.random() * 1.6;
      arr[i * 3] = Math.cos(a) * r * 1.15;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.9;
      arr[i * 3 + 2] = Math.sin(a) * r * 0.28;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#c4b5fd"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const useSceneScale = () => {
  const [scale, setScale] = useState(1.08);

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      if (width < 450) setScale(0.72);
      else if (width < 640) setScale(0.82);
      else if (width < 1024) setScale(0.95);
      else setScale(1.08);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return scale;
};

const RingsScene = ({ followPointer = false }) => {
  const group = useRef();
  const scale = useSceneScale();

  useFrame((state, delta) => {
    if (!group.current) return;
    // Full free auto-spin on all axes (no OrbitControls — keeps mobile scroll).
    group.current.rotation.x += delta * 0.12;
    group.current.rotation.y += delta * 0.2;
    group.current.rotation.z += delta * 0.08;
    if (followPointer) {
      group.current.rotation.x += state.pointer.y * 0.01;
      group.current.rotation.y += state.pointer.x * 0.014;
    }
  });

  return (
    <group ref={group} scale={scale}>
      <Core />

      {/* Inner cluster */}
      <NeonRing
        args={[1.15, 0.04, 32, 128]}
        rotation={[Math.PI / 2.2, 0.2, 0]}
        color="#1b1035"
        emissive="#915eff"
        speed={0.22}
      />
      <NeonRing
        args={[1.35, 0.035, 32, 128]}
        rotation={[0.35, Math.PI / 2.4, 0.4]}
        color="#101828"
        emissive="#38bdf8"
        speed={-0.18}
      />
      <NeonRing
        args={[1.55, 0.03, 32, 128]}
        rotation={[1.1, 0.6, Math.PI / 5]}
        color="#1a0b2e"
        emissive="#c084fc"
        speed={0.14}
      />

      {/* Wide elliptical rings — kept inside the frame */}
      <NeonRing
        args={[2.0, 0.02, 24, 180]}
        rotation={[Math.PI / 2.05, 0, 0.1]}
        color="#12081f"
        emissive="#7c3aed"
        speed={0.07}
        scale3={[1.85, 1, 0.48]}
      />
      <NeonRing
        args={[2.35, 0.016, 24, 200]}
        rotation={[Math.PI / 2.1, 0.05, -0.14]}
        color="#0b1220"
        emissive="#22d3ee"
        speed={-0.05}
        scale3={[1.95, 1, 0.42]}
      />
      <NeonRing
        args={[2.7, 0.012, 20, 220]}
        rotation={[Math.PI / 2.15, -0.03, 0.06]}
        color="#140a24"
        emissive="#a78bfa"
        speed={0.04}
        scale3={[2.05, 1, 0.38]}
      />

      <HorizonParticles />
    </group>
  );
};

const RingsCanvas = () => {
  const [canvasKey, setCanvasKey] = useState(0);
  const [followPointer, setFollowPointer] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFollowPointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const canvas = wrapRef.current?.querySelector("canvas");
    if (!canvas) return undefined;

    // Hard-disable hit-testing so touches scroll the page on mobile.
    canvas.style.pointerEvents = "none";
    canvas.style.touchAction = "pan-y";

    const onLost = (event) => {
      event.preventDefault();
    };
    const onRestored = () => {
      setCanvasKey((key) => key + 1);
    };

    canvas.addEventListener("webglcontextlost", onLost, false);
    canvas.addEventListener("webglcontextrestored", onRestored, false);

    return () => {
      canvas.removeEventListener("webglcontextlost", onLost, false);
      canvas.removeEventListener("webglcontextrestored", onRestored, false);
    };
  }, [canvasKey]);

  return (
    <div
      ref={wrapRef}
      className="hero-rings-canvas w-full h-full bg-transparent overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <ErrorBoundary fallback={null} label="Hero rings">
        <Canvas
          key={canvasKey}
          style={{
            background: "transparent",
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            touchAction: "pan-y",
          }}
          dpr={[1, Math.min(1.5, typeof window !== "undefined" && window.innerWidth < 768 ? 1.25 : 1.5)]}
          camera={{ position: [0, 0.05, 7.4], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            premultipliedAlpha: false,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl, scene }) => {
            scene.background = null;
            scene.fog = null;
            gl.setClearColor(0x000000, 0);
            gl.setClearAlpha(0);
            gl.domElement.style.backgroundColor = "transparent";
            gl.domElement.style.pointerEvents = "none";
            gl.domElement.style.touchAction = "pan-y";
            // Disconnect R3F event listeners if any were attached.
            gl.domElement.onpointerdown = null;
            gl.domElement.ontouchstart = null;
            gl.domElement.ontouchmove = null;
            gl.domElement.ontouchend = null;
          }}
        >
          <ambientLight intensity={0.4} />
          <directionalLight position={[4, 4, 2]} intensity={1.1} color="#e9d5ff" />
          <pointLight position={[-3, 1, 2]} intensity={1.2} color="#915eff" />
          <pointLight position={[3, -1, -1]} intensity={1} color="#22d3ee" />

          <RingsScene followPointer={followPointer} />
        </Canvas>
      </ErrorBoundary>
    </div>
  );
};

export default RingsCanvas;
