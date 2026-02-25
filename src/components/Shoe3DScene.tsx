"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, ContactShadows, useGLTF } from "@react-three/drei";
import { useRef, Suspense, useEffect } from "react";
import * as THREE from "three";

export interface ShoeColors {
  laces: string;
  mesh: string;
  caps: string;
  inner: string;
  sole: string;
  stripes: string;
  band: string;
  patch: string;
}

export const shoeColorSchemes: ShoeColors[] = [
  {
    // Crimson Blaze
    laces: "#ff4444",
    mesh: "#cc0000",
    caps: "#1a1a1a",
    inner: "#222222",
    sole: "#eeeeee",
    stripes: "#ff6666",
    band: "#1a1a1a",
    patch: "#ff4444",
  },
  {
    // Royal Shadow
    laces: "#1a1a2e",
    mesh: "#16213e",
    caps: "#0f3460",
    inner: "#1a1a2e",
    sole: "#e0e0e0",
    stripes: "#e94560",
    band: "#0f3460",
    patch: "#e94560",
  },
  {
    // Electric Volt
    laces: "#c8ff00",
    mesh: "#1a1a1a",
    caps: "#333333",
    inner: "#111111",
    sole: "#c8ff00",
    stripes: "#c8ff00",
    band: "#222222",
    patch: "#ffffff",
  },
  {
    // Forest Sage
    laces: "#4a7c59",
    mesh: "#3d6b4f",
    caps: "#2d4a3e",
    inner: "#2d4a3e",
    sole: "#f5f0e8",
    stripes: "#8fbc8f",
    band: "#2d4a3e",
    patch: "#f5f0e8",
  },
];

// Resting diagonal pose
const ROT_BASE = { x: -0.18, y: 0.52 };

function ShoeModel({ colors }: { colors: ShoeColors }) {
  const groupRef = useRef<THREE.Group>(null!);
  const { nodes, materials } = useGLTF("/shoe-draco.glb");
  const { gl } = useThree();

  const isDragging = useRef(false);
  const prevMouse = useRef({ x: 0, y: 0 });
  const rotOffset = useRef({ x: 0, y: 0 });
  const floatClock = useRef(0);

  // Set the resting pose ONCE on mount — never via JSX prop (that fights useFrame)
  useEffect(() => {
    if (!groupRef.current) return;
    groupRef.current.rotation.x = ROT_BASE.x;
    groupRef.current.rotation.y = ROT_BASE.y;
    groupRef.current.rotation.z = 0;
  }, []);

  // Lerp rotation + spring-back + gentle float
  useFrame((_, delta) => {
    if (!groupRef.current) return;

    floatClock.current += delta;

    if (!isDragging.current) {
      rotOffset.current.x *= 0.90;
      rotOffset.current.y *= 0.90;
    }

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      ROT_BASE.x + rotOffset.current.x,
      0.08
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      ROT_BASE.y + rotOffset.current.y,
      0.08
    );

    // Gentle vertical float
    groupRef.current.position.y =
      -0.05 + Math.sin(floatClock.current * 1.3) * 0.06;
  });

  // Drag to rotate
  useEffect(() => {
    const canvas = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      prevMouse.current = { x: e.clientX, y: e.clientY };
      canvas.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - prevMouse.current.x;
      const dy = e.clientY - prevMouse.current.y;
      rotOffset.current.y += dx * 0.008;
      rotOffset.current.x += dy * 0.005;
      rotOffset.current.x = THREE.MathUtils.clamp(
        rotOffset.current.x,
        -0.7,
        0.7
      );
      prevMouse.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      isDragging.current = false;
      canvas.style.cursor = "grab";
    };

    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerUp);

    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerUp);
    };
  }, [gl]);

  // Apply colors
  useEffect(() => {
    if (!materials) return;
    (materials.laces as THREE.MeshStandardMaterial).color.set(colors.laces);
    (materials.mesh as THREE.MeshStandardMaterial).color.set(colors.mesh);
    (materials.caps as THREE.MeshStandardMaterial).color.set(colors.caps);
    (materials.inner as THREE.MeshStandardMaterial).color.set(colors.inner);
    (materials.sole as THREE.MeshStandardMaterial).color.set(colors.sole);
    (materials.stripes as THREE.MeshStandardMaterial).color.set(colors.stripes);
    (materials.band as THREE.MeshStandardMaterial).color.set(colors.band);
    (materials.patch as THREE.MeshStandardMaterial).color.set(colors.patch);
  }, [colors, materials]);

  return (
    // No rotation prop here — initial rotation is set imperatively in useEffect
    <group ref={groupRef} dispose={null} scale={3.5} position={[0.6, -0.05, 0]}>
      <mesh geometry={(nodes.shoe as THREE.Mesh).geometry} material={materials.laces} />
      <mesh geometry={(nodes.shoe_1 as THREE.Mesh).geometry} material={materials.mesh} />
      <mesh geometry={(nodes.shoe_2 as THREE.Mesh).geometry} material={materials.caps} />
      <mesh geometry={(nodes.shoe_3 as THREE.Mesh).geometry} material={materials.inner} />
      <mesh geometry={(nodes.shoe_4 as THREE.Mesh).geometry} material={materials.sole} />
      <mesh geometry={(nodes.shoe_5 as THREE.Mesh).geometry} material={materials.stripes} />
      <mesh geometry={(nodes.shoe_6 as THREE.Mesh).geometry} material={materials.band} />
      <mesh geometry={(nodes.shoe_7 as THREE.Mesh).geometry} material={materials.patch} />
    </group>
  );
}

function LoadingFallback() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.5;
  });
  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.5, 0.6, 2]} />
      <meshStandardMaterial color="#333" wireframe />
    </mesh>
  );
}

export default function Shoe3DScene({ colorIndex = 0 }: { colorIndex?: number }) {
  const colors = shoeColorSchemes[colorIndex % shoeColorSchemes.length];

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0.1, 3.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <directionalLight position={[-4, 6, 6]} intensity={2.2} />
        <directionalLight position={[6, 2, 2]} intensity={1.0} />
        <directionalLight position={[-2, -2, -6]} intensity={0.8} color="#ffffff" />
        <ambientLight intensity={0.55} />
        <spotLight position={[0, 8, 5]} intensity={1.2} angle={0.45} penumbra={1} />
        <Suspense fallback={<LoadingFallback />}>
          <ShoeModel colors={colors} />
        </Suspense>
        <ContactShadows
          position={[0, -1.6, 0]}
          opacity={0.6}
          scale={10}
          blur={3.5}
          far={5}
          color="#000000"
        />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/shoe-draco.glb");
