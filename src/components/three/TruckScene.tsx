"use client";

import { useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";
import { prefersReducedMotion } from "@/lib/gsap";

function WheelAssembly({
  position,
  isDual = false,
}: {
  position: [number, number, number];
  isDual?: boolean;
}) {
  const sideSign = position[2] >= 0 ? 1 : -1;
  const offsets = isDual ? [0, -0.3 * sideSign] : [0];

  return (
    <group position={position}>
      {offsets.map((zOffset, idx) => (
        <group key={idx} position={[0, 0, zOffset]}>
          {/* Rubber Tire */}
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.46, 0.46, 0.27, 32]} />
            <meshStandardMaterial
              color="#111418"
              roughness={0.88}
              metalness={0.08}
            />
          </mesh>
          {/* Tire Sidewall Bevel */}
          <mesh rotation={[0, 0, 0]}>
            <torusGeometry args={[0.37, 0.095, 12, 32]} />
            <meshStandardMaterial
              color="#15191F"
              roughness={0.85}
              metalness={0.1}
            />
          </mesh>
          {/* Steel / Alloy Rim */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.25, 0.25, 0.285, 24]} />
            <meshStandardMaterial
              color="#C8D0D8"
              metalness={0.9}
              roughness={0.22}
            />
          </mesh>
          {/* Center Hub Cap */}
          <mesh
            position={[0, 0, 0.145 * sideSign]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.1, 0.12, 0.05, 16]} />
            <meshStandardMaterial
              color="#2A323D"
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function RealisticCargoTruck() {
  const truckRef = useRef<THREE.Group | null>(null);

  // Sculpted cab side profile extruded for realistic aerodynamic nose & windshield slope
  const cabGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.85, 0);
    shape.lineTo(0.85, 0);
    shape.lineTo(0.85, 1.58);
    shape.lineTo(-0.42, 1.58);
    shape.lineTo(-0.82, 0.92);
    shape.lineTo(-0.85, 0.45);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 1.88,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
    });
    geom.center();
    return geom;
  }, []);

  // Roof aerodynamic wind deflector
  const fairingGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.62, 0);
    shape.lineTo(0.62, 0);
    shape.lineTo(0.62, 0.56);
    shape.lineTo(-0.1, 0.28);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 1.66,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3,
    });
    geom.center();
    return geom;
  }, []);

  const ribPositions = useMemo(() => {
    const ribs: number[] = [];
    for (let x = -2.05; x <= 2.05; x += 0.24) {
      ribs.push(Number(x.toFixed(2)));
    }
    return ribs;
  }, []);

  return (
    <group ref={truckRef} position={[0.15, 0, 0]}>
      {/* Twin Chassis Frame Rails */}
      {[-0.45, 0.45].map((z, idx) => (
        <mesh key={idx} position={[0.15, 0.62, z]} castShadow receiveShadow>
          <boxGeometry args={[6.4, 0.2, 0.14]} />
          <meshStandardMaterial
            color="#10151C"
            metalness={0.75}
            roughness={0.42}
          />
        </mesh>
      ))}

      {/* Chassis Crossmembers */}
      {[-2.4, -1.0, 0.5, 2.0, 3.1].map((x, idx) => (
        <mesh key={idx} position={[x, 0.62, 0]} castShadow>
          <boxGeometry args={[0.12, 0.18, 0.96]} />
          <meshStandardMaterial
            color="#151C25"
            metalness={0.75}
            roughness={0.45}
          />
        </mesh>
      ))}

      {/* Aluminum Diesel Fuel Tank */}
      <mesh
        position={[-0.75, 0.58, 0.72]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[0.24, 0.24, 1.05, 24]} />
        <meshStandardMaterial
          color="#B8C2CC"
          metalness={0.92}
          roughness={0.2}
        />
      </mesh>
      {/* Fuel Tank Straps */}
      {[-1.05, -0.45].map((x, idx) => (
        <mesh key={idx} position={[x, 0.58, 0.72]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.248, 0.248, 0.04, 24]} />
          <meshStandardMaterial color="#1A232E" metalness={0.6} roughness={0.5} />
        </mesh>
      ))}

      {/* Air Reservoirs & Battery Box (Opposite Side) */}
      <mesh position={[-0.75, 0.58, -0.72]} castShadow>
        <boxGeometry args={[0.85, 0.36, 0.36]} />
        <meshStandardMaterial color="#1A232E" metalness={0.6} roughness={0.5} />
      </mesh>

      {/* Side Underrun Safety Rails */}
      {[-0.95, 0.95].map((z, idx) => (
        <group key={idx} position={[0.45, 0.52, z]}>
          <mesh>
            <boxGeometry args={[1.65, 0.06, 0.04]} />
            <meshStandardMaterial
              color="#AAB4C0"
              metalness={0.7}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 0.12, 0]}>
            <boxGeometry args={[1.65, 0.06, 0.04]} />
            <meshStandardMaterial
              color="#AAB4C0"
              metalness={0.7}
              roughness={0.35}
            />
          </mesh>
        </group>
      ))}

      {/* Rear Dual Mudguards */}
      {[-0.88, 0.88].map((z, idx) => (
        <mesh key={idx} position={[1.7, 0.98, z]} castShadow>
          <boxGeometry args={[2.35, 0.08, 0.52]} />
          <meshStandardMaterial
            color="#12171E"
            metalness={0.3}
            roughness={0.75}
          />
        </mesh>
      ))}

      {/* Heavy Duty Cab Assembly */}
      <group position={[-2.15, 1.48, 0]}>
        {/* Main Painted Cab Shell */}
        <mesh geometry={cabGeometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#1F2937"
            metalness={0.45}
            roughness={0.28}
            clearcoat={0.9}
            clearcoatRoughness={0.14}
          />
        </mesh>

        {/* Orange Aerodynamic Roof Fairing */}
        <mesh geometry={fairingGeometry} position={[0.16, 1.06, 0]} castShadow>
          <meshPhysicalMaterial
            color="#F29A38"
            metalness={0.25}
            roughness={0.25}
            clearcoat={0.85}
            clearcoatRoughness={0.15}
          />
        </mesh>

        {/* Sun Visor */}
        <mesh position={[-0.65, 0.72, 0]} rotation={[0, 0, -0.22]}>
          <boxGeometry args={[0.26, 0.04, 1.88]} />
          <meshStandardMaterial
            color="#0B0F14"
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>

        {/* Sloped Front Windshield Glass */}
        <mesh position={[-0.66, 0.36, 0]} rotation={[0, 0, -0.49]}>
          <boxGeometry args={[0.04, 0.66, 1.72]} />
          <meshPhysicalMaterial
            color="#090D12"
            metalness={0.1}
            roughness={0.05}
            clearcoat={1}
            reflectivity={1}
          />
        </mesh>

        {/* Side Windows */}
        {[-0.98, 0.98].map((z, idx) => (
          <mesh key={idx} position={[-0.12, 0.35, z]}>
            <boxGeometry args={[0.85, 0.5, 0.03]} />
            <meshPhysicalMaterial
              color="#0B1016"
              metalness={0.1}
              roughness={0.05}
              clearcoat={1}
            />
          </mesh>
        ))}

        {/* Chrome Slatted Front Grille */}
        <mesh position={[-0.88, -0.18, 0]}>
          <boxGeometry args={[0.05, 0.52, 1.24]} />
          <meshStandardMaterial
            color="#0E1319"
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>
        {[-0.08, -0.18, -0.28].map((y, idx) => (
          <mesh key={idx} position={[-0.9, y, 0]}>
            <boxGeometry args={[0.03, 0.035, 1.16]} />
            <meshStandardMaterial
              color="#D4DCE4"
              metalness={0.95}
              roughness={0.15}
            />
          </mesh>
        ))}

        {/* Orange Cab Accent Trim */}
        <mesh position={[-0.89, -0.46, 0]}>
          <boxGeometry args={[0.04, 0.08, 1.76]} />
          <meshStandardMaterial
            color="#F29A38"
            metalness={0.3}
            roughness={0.3}
          />
        </mesh>

        {/* Heavy Front Bumper */}
        <mesh position={[-0.85, -0.68, 0]} castShadow>
          <boxGeometry args={[0.28, 0.28, 2.02]} />
          <meshStandardMaterial
            color="#11161D"
            metalness={0.65}
            roughness={0.38}
          />
        </mesh>

        {/* LED Headlights */}
        {[-0.72, 0.72].map((z, idx) => (
          <mesh key={idx} position={[-0.96, -0.64, z]}>
            <boxGeometry args={[0.05, 0.14, 0.26]} />
            <meshStandardMaterial
              color="#FFF6E5"
              emissive="#FFE4B5"
              emissiveIntensity={1.8}
            />
          </mesh>
        ))}

        {/* Side Mirrors */}
        {[-1.08, 1.08].map((z, idx) => (
          <group key={idx} position={[-0.5, 0.34, z]}>
            <mesh>
              <boxGeometry args={[0.06, 0.34, 0.1]} />
              <meshStandardMaterial
                color="#141B24"
                metalness={0.7}
                roughness={0.3}
              />
            </mesh>
            <mesh position={[0.02, 0, z > 0 ? -0.08 : 0.08]}>
              <boxGeometry args={[0.03, 0.04, 0.18]} />
              <meshStandardMaterial
                color="#0B0F14"
                metalness={0.8}
                roughness={0.3}
              />
            </mesh>
          </group>
        ))}

        {/* Vertical Chrome Exhaust Stack */}
        <mesh position={[0.88, 0.45, -0.82]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 2.0, 16]} />
          <meshStandardMaterial
            color="#D0D8E0"
            metalness={0.95}
            roughness={0.14}
          />
        </mesh>
      </group>

      {/* Corrugated Steel Cargo Container */}
      <group position={[1.05, 1.98, 0]}>
        {/* Container Main Box */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.5, 2.42, 2.02]} />
          <meshPhysicalMaterial
            color="#1A232E"
            metalness={0.42}
            roughness={0.46}
            clearcoat={0.25}
          />
        </mesh>

        {/* Corrugated Vertical Ribs */}
        {ribPositions.map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]} castShadow>
            <boxGeometry args={[0.08, 2.26, 2.06]} />
            <meshStandardMaterial
              color="#222D3B"
              metalness={0.48}
              roughness={0.42}
            />
          </mesh>
        ))}

        {/* Top & Bottom Steel Container Rails */}
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[4.54, 0.1, 2.08]} />
          <meshStandardMaterial
            color="#111720"
            metalness={0.7}
            roughness={0.35}
          />
        </mesh>
        <mesh position={[0, -1.2, 0]}>
          <boxGeometry args={[4.54, 0.12, 2.08]} />
          <meshStandardMaterial
            color="#111720"
            metalness={0.7}
            roughness={0.35}
          />
        </mesh>

        {/* Signature Brand Orange Stripe */}
        <mesh position={[0, -0.58, 0]}>
          <boxGeometry args={[4.52, 0.22, 2.075]} />
          <meshStandardMaterial
            color="#F29A38"
            metalness={0.25}
            roughness={0.32}
          />
        </mesh>

        {/* Rear Container Locking Bars */}
        {[-0.36, 0.36].map((z, idx) => (
          <mesh key={idx} position={[2.27, 0, z]}>
            <cylinderGeometry args={[0.025, 0.025, 2.15, 10]} />
            <meshStandardMaterial
              color="#C8D0D8"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        ))}

        {/* Rear Taillights */}
        {[-0.82, 0.82].map((z, idx) => (
          <mesh key={idx} position={[2.27, -1.22, z]}>
            <boxGeometry args={[0.05, 0.12, 0.28]} />
            <meshStandardMaterial
              color="#FF3B30"
              emissive="#FF3B30"
              emissiveIntensity={1.5}
            />
          </mesh>
        ))}
      </group>

      {/* 10-Wheeler Heavy Axle Configuration */}
      {/* Front Steer Axle */}
      <WheelAssembly position={[-2.18, 0.46, 0.92]} />
      <WheelAssembly position={[-2.18, 0.46, -0.92]} />

      {/* Rear Tandem Drive Axles (Dual Wheels) */}
      <WheelAssembly position={[1.18, 0.46, 0.98]} isDual />
      <WheelAssembly position={[1.18, 0.46, -0.98]} isDual />
      <WheelAssembly position={[2.22, 0.46, 0.98]} isDual />
      <WheelAssembly position={[2.22, 0.46, -0.98]} isDual />
    </group>
  );
}

export default function TruckScene() {
  const reducedMotion = prefersReducedMotion();

  return (
    <div className="h-[340px] w-full sm:h-[420px] lg:h-[460px]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [-5.8, 2.6, 6.4], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight
          position={[7, 11, 7]}
          intensity={2.1}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight
          position={[-7, 4, -5]}
          intensity={0.9}
          color="#F29A38"
        />

        {/* Procedural Studio Environment for Realistic Metallic & Glass Reflections */}
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[0, 6, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[14, 4, 1]}
            color="#FFFFFF"
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            position={[-8, 3, 4]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[8, 3, 1]}
            color="#F29A38"
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            position={[8, 3, -4]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[8, 3, 1]}
            color="#94A3B8"
          />
        </Environment>

        <RealisticCargoTruck />

        {/* Subtle Dark Asphalt Road Strip */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.01, 0]}
          receiveShadow
        >
          <planeGeometry args={[18, 5.2]} />
          <meshStandardMaterial
            color="#0D1218"
            roughness={0.92}
            metalness={0.05}
          />
        </mesh>

        <ContactShadows
          position={[0, 0.002, 0]}
          opacity={0.72}
          scale={13}
          blur={1.9}
          far={4}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.9}
          minPolarAngle={Math.PI / 3.4}
          maxPolarAngle={Math.PI / 2.12}
        />
      </Canvas>
    </div>
  );
}
