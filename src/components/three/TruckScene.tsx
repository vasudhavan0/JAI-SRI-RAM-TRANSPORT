"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import type * as THREE from "three";
import { prefersReducedMotion } from "@/lib/gsap";

function CommercialTruckModel() {
  const groupRef = useRef<THREE.Group | null>(null);
  const reducedMotion = prefersReducedMotion();

  useFrame((_, delta) => {
    if (!reducedMotion && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22;
    }
  });

  const wheelPositions: Array<[number, number, number]> = [
    [-2.05, 0.42, 0.92],
    [-2.05, 0.42, -0.92],
    [0.55, 0.42, 0.92],
    [0.55, 0.42, -0.92],
    [2.15, 0.42, 0.92],
    [2.15, 0.42, -0.92],
  ];

  return (
    <group ref={groupRef} position={[0, -0.25, 0]}>
      {/* Main Steel Chassis */}
      <mesh position={[0.1, 0.62, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.8, 0.22, 1.55]} />
        <meshStandardMaterial color="#141B24" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Cargo Container Body */}
      <mesh position={[0.95, 1.85, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.1, 2.2, 1.85]} />
        <meshStandardMaterial color="#1A232E" metalness={0.35} roughness={0.5} />
      </mesh>

      {/* Orange Brand Stripe on Container */}
      <mesh position={[0.95, 1.85, 0]} castShadow>
        <boxGeometry args={[4.12, 0.22, 1.87]} />
        <meshStandardMaterial
          color="#F29A38"
          metalness={0.2}
          roughness={0.35}
        />
      </mesh>

      {/* Cab Lower Body */}
      <mesh position={[-1.95, 1.48, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 1.5, 1.78]} />
        <meshStandardMaterial color="#24303F" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* Cab Roof Fairing */}
      <mesh position={[-1.85, 2.38, 0]} castShadow>
        <boxGeometry args={[1.25, 0.35, 1.72]} />
        <meshStandardMaterial color="#F29A38" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Windshield */}
      <mesh position={[-2.71, 1.72, 0]}>
        <boxGeometry args={[0.04, 0.62, 1.52]} />
        <meshStandardMaterial
          color="#0B0F14"
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Front Grille */}
      <mesh position={[-2.71, 1.05, 0]}>
        <boxGeometry args={[0.05, 0.45, 1.1]} />
        <meshStandardMaterial color="#0B0F14" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Headlights */}
      <mesh position={[-2.71, 1.02, 0.7]}>
        <boxGeometry args={[0.06, 0.16, 0.22]} />
        <meshStandardMaterial
          color="#F29A38"
          emissive="#F29A38"
          emissiveIntensity={1.6}
        />
      </mesh>
      <mesh position={[-2.71, 1.02, -0.7]}>
        <boxGeometry args={[0.06, 0.16, 0.22]} />
        <meshStandardMaterial
          color="#F29A38"
          emissive="#F29A38"
          emissiveIntensity={1.6}
        />
      </mesh>

      {/* Wheels & Hubs */}
      {wheelPositions.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.42, 0.42, 0.28, 24]} />
            <meshStandardMaterial
              color="#0B0F14"
              metalness={0.2}
              roughness={0.85}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.21, 0.21, 0.3, 16]} />
            <meshStandardMaterial
              color="#AAB4C0"
              metalness={0.85}
              roughness={0.25}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function TruckScene() {
  return (
    <div className="h-[340px] w-full sm:h-[420px] lg:h-[460px]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [-5.5, 2.8, 6.2], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight
          position={[6, 10, 6]}
          intensity={1.7}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-6, 3, -4]} intensity={0.8} color="#F29A38" />
        <CommercialTruckModel />
        <ContactShadows
          position={[0, -0.26, 0]}
          opacity={0.55}
          scale={12}
          blur={2.2}
          far={4}
        />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3.2}
          maxPolarAngle={Math.PI / 2.15}
        />
      </Canvas>
    </div>
  );
}
