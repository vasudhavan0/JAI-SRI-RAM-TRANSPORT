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
            <cylinderGeometry args={[0.48, 0.48, 0.27, 32]} />
            <meshStandardMaterial
              color="#14171C"
              roughness={0.86}
              metalness={0.08}
            />
          </mesh>
          {/* Tire Sidewall Bevel */}
          <mesh>
            <torusGeometry args={[0.38, 0.1, 12, 32]} />
            <meshStandardMaterial
              color="#191D24"
              roughness={0.84}
              metalness={0.1}
            />
          </mesh>
          {/* Silver Steel Wheel Rim */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.26, 0.26, 0.285, 24]} />
            <meshStandardMaterial
              color="#D8E0E8"
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
          {/* Center Hub Cap */}
          <mesh
            position={[0, 0, 0.145 * sideSign]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[0.1, 0.12, 0.05, 16]} />
            <meshStandardMaterial
              color="#2A313C"
              metalness={0.82}
              roughness={0.28}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function DuskSkyDome() {
  const skyMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new THREE.Color("#0B111A") },
          midColor: { value: new THREE.Color("#1B2838") },
          horizonColor: { value: new THREE.Color("#5A3A24") },
        },
        vertexShader: `
          varying vec3 vWorldPosition;
          void main() {
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPosition.xyz;
            gl_Position = projectionMatrix * viewMatrix * worldPosition;
          }
        `,
        fragmentShader: `
          uniform vec3 topColor;
          uniform vec3 midColor;
          uniform vec3 horizonColor;
          varying vec3 vWorldPosition;
          void main() {
            float h = normalize(vWorldPosition).y;
            vec3 col = mix(horizonColor, midColor, smoothstep(-0.05, 0.22, h));
            col = mix(col, topColor, smoothstep(0.22, 0.72, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      }),
    []
  );

  return (
    <mesh material={skyMaterial}>
      <sphereGeometry args={[42, 32, 24]} />
    </mesh>
  );
}

function HighwayEnvironment() {
  const dashes = useMemo(() => [-12, -8, -4, 0, 4, 8, 12], []);

  return (
    <group>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.025, 0]}
        receiveShadow
      >
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial
          color="#13181F"
          roughness={0.96}
          metalness={0.02}
        />
      </mesh>

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.01, 0]}
        receiveShadow
      >
        <planeGeometry args={[36, 7.2]} />
        <meshStandardMaterial
          color="#1D2229"
          roughness={0.88}
          metalness={0.06}
        />
      </mesh>

      {[-3.1, 3.1].map((z, idx) => (
        <mesh
          key={idx}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.004, z]}
        >
          <planeGeometry args={[36, 0.1]} />
          <meshStandardMaterial
            color={idx === 0 ? "#F29A38" : "#CBD5E1"}
            roughness={0.7}
          />
        </mesh>
      ))}

      {dashes.map((x, idx) => (
        <mesh
          key={idx}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[x, -0.004, 1.85]}
        >
          <planeGeometry args={[1.8, 0.1]} />
          <meshStandardMaterial color="#E2E8F0" roughness={0.65} />
        </mesh>
      ))}
    </group>
  );
}

function RealisticOpenBodyTruck() {
  const truckRef = useRef<THREE.Group | null>(null);

  const TRUCK_ORANGE = "#E85C27";
  const DARK_CHASSIS = "#171B21";

  // Sculpted cab side profile matching the Indian commercial cab
  const cabGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.84, 0);
    shape.lineTo(0.84, 0);
    shape.lineTo(0.84, 1.66);
    shape.lineTo(-0.52, 1.66);
    shape.lineTo(-0.84, 0.92);
    shape.lineTo(-0.84, 0.42);
    shape.closePath();

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 1.94,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 4,
    });
    geom.center();
    return geom;
  }, []);

  // Vertical corrugated rib positions along the 4.55m open cargo body
  const ribPositions = useMemo(() => {
    const ribs: number[] = [];
    for (let x = -2.1; x <= 2.1; x += 0.28) {
      ribs.push(Number(x.toFixed(2)));
    }
    return ribs;
  }, []);

  // Overhead tarpaulin/rope rack posts
  const rackPostPositions = useMemo(
    () => [-2.22, -1.35, -0.45, 0.45, 1.35, 2.22],
    []
  );

  return (
    <group ref={truckRef} position={[0.15, 0, 0]}>
      {/* Twin Chassis Frame Rails */}
      {[-0.44, 0.44].map((z, idx) => (
        <mesh key={idx} position={[0.25, 0.64, z]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 0.2, 0.14]} />
          <meshStandardMaterial
            color={DARK_CHASSIS}
            metalness={0.75}
            roughness={0.44}
          />
        </mesh>
      ))}

      {/* Chassis Crossmembers */}
      {[-2.2, -0.8, 0.6, 2.0, 3.1].map((x, idx) => (
        <mesh key={idx} position={[x, 0.64, 0]} castShadow>
          <boxGeometry args={[0.12, 0.18, 0.94]} />
          <meshStandardMaterial
            color="#1F252E"
            metalness={0.75}
            roughness={0.45}
          />
        </mesh>
      ))}

      {/* Fuel Tank & Underbody Equipment */}
      <mesh
        position={[-0.45, 0.6, 0.68]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[0.22, 0.22, 0.95, 24]} />
        <meshStandardMaterial
          color="#262C35"
          metalness={0.65}
          roughness={0.38}
        />
      </mesh>
      <mesh position={[-0.45, 0.6, -0.68]} castShadow>
        <boxGeometry args={[0.78, 0.34, 0.34]} />
        <meshStandardMaterial
          color="#1D232B"
          metalness={0.6}
          roughness={0.48}
        />
      </mesh>

      {/* Rear Exhaust Tailpipe */}
      <mesh position={[3.2, 0.56, -0.52]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.048, 0.048, 0.7, 14]} />
        <meshStandardMaterial
          color="#C8D0D8"
          metalness={0.9}
          roughness={0.22}
        />
      </mesh>

      {/* Side Underrun Bars */}
      {[-0.95, 0.95].map((z, idx) => (
        <mesh key={idx} position={[0.55, 0.55, z]}>
          <boxGeometry args={[2.1, 0.07, 0.04]} />
          <meshStandardMaterial
            color="#262C35"
            metalness={0.7}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Rear Axle Mudguards */}
      {[-0.92, 0.92].map((z, idx) => (
        <mesh key={idx} position={[2.05, 0.96, z]} castShadow>
          <boxGeometry args={[1.35, 0.08, 0.52]} />
          <meshStandardMaterial
            color="#13171D"
            metalness={0.3}
            roughness={0.75}
          />
        </mesh>
      ))}

      {/* Front Orange Commercial Cab */}
      <group position={[-2.05, 1.56, 0]}>
        <mesh geometry={cabGeometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={TRUCK_ORANGE}
            metalness={0.18}
            roughness={0.26}
            clearcoat={0.85}
            clearcoatRoughness={0.16}
          />
        </mesh>

        {/* Black Windshield Surround & Front Windshield */}
        <mesh position={[-0.72, 0.42, 0]} rotation={[0, 0, -0.37]}>
          <boxGeometry args={[0.05, 0.84, 1.84]} />
          <meshStandardMaterial
            color="#16191F"
            metalness={0.4}
            roughness={0.55}
          />
        </mesh>
        <mesh position={[-0.735, 0.45, 0]} rotation={[0, 0, -0.37]}>
          <boxGeometry args={[0.04, 0.72, 1.72]} />
          <meshPhysicalMaterial
            color="#0B131E"
            metalness={0.15}
            roughness={0.04}
            clearcoat={1}
            reflectivity={1}
          />
        </mesh>

        {/* Twin Windshield Wipers */}
        {[-0.42, 0.36].map((z, idx) => (
          <mesh
            key={idx}
            position={[-0.86, 0.16, z]}
            rotation={[0.25, 0, -0.37]}
          >
            <boxGeometry args={[0.02, 0.03, 0.52]} />
            <meshStandardMaterial color="#0E1116" roughness={0.6} />
          </mesh>
        ))}

        {/* White Horizontal Stripe Below Windshield */}
        <mesh position={[-0.89, -0.02, 0]}>
          <boxGeometry args={[0.03, 0.06, 1.86]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.35} />
        </mesh>

        {/* Trapezoidal Matte-Black Front Grille */}
        <mesh position={[-0.89, -0.34, 0]}>
          <boxGeometry args={[0.05, 0.44, 1.22]} />
          <meshStandardMaterial
            color="#1B1F26"
            metalness={0.35}
            roughness={0.65}
          />
        </mesh>
        {/* Center Chrome Emblem Ring */}
        <mesh position={[-0.92, -0.26, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.11, 0.11, 0.03, 24]} />
          <meshStandardMaterial
            color="#E2E8F0"
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>

        {/* Angled Corner Headlights */}
        {[-0.76, 0.76].map((z, idx) => (
          <mesh key={idx} position={[-0.88, -0.44, z]}>
            <boxGeometry args={[0.08, 0.24, 0.3]} />
            <meshStandardMaterial
              color="#FFFDF7"
              emissive="#FFF1D0"
              emissiveIntensity={1.6}
              roughness={0.1}
            />
          </mesh>
        ))}

        {/* Matching Orange Heavy Front Bumper */}
        <mesh position={[-0.86, -0.74, 0]} castShadow>
          <boxGeometry args={[0.26, 0.26, 2.02]} />
          <meshPhysicalMaterial
            color={TRUCK_ORANGE}
            metalness={0.18}
            roughness={0.28}
            clearcoat={0.75}
          />
        </mesh>
        {/* Bumper Center Black Air Intake Vents */}
        <mesh position={[-0.99, -0.74, 0]}>
          <boxGeometry args={[0.03, 0.12, 0.86]} />
          <meshStandardMaterial color="#14181E" roughness={0.7} />
        </mesh>
        {/* Bumper Fog Lamps */}
        {[-0.82, 0.82].map((z, idx) => (
          <mesh
            key={idx}
            position={[-0.99, -0.74, z]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <cylinderGeometry args={[0.055, 0.055, 0.04, 16]} />
            <meshStandardMaterial
              color="#FFF8E7"
              emissive="#FFE4B5"
              emissiveIntensity={1.4}
            />
          </mesh>
        ))}

        {/* Side Windows & Black Window Frames */}
        {[-1.01, 1.01].map((z, idx) => (
          <mesh key={idx} position={[-0.08, 0.42, z]}>
            <boxGeometry args={[0.88, 0.56, 0.03]} />
            <meshPhysicalMaterial
              color="#0D1520"
              metalness={0.15}
              roughness={0.05}
              clearcoat={1}
            />
          </mesh>
        ))}

        {/* Yellow Reflective Safety Tape on Cab Doors */}
        {[-1.02, 1.02].map((z, idx) => (
          <mesh key={idx} position={[0.1, -0.34, z]}>
            <boxGeometry args={[1.1, 0.055, 0.02]} />
            <meshStandardMaterial
              color="#FACC15"
              emissive="#EAB308"
              emissiveIntensity={0.25}
              roughness={0.3}
            />
          </mesh>
        ))}

        {/* Black Wheel Arch Flares */}
        {[-0.98, 0.98].map((z, idx) => (
          <mesh key={idx} position={[-0.05, -0.76, z]}>
            <boxGeometry args={[1.05, 0.12, 0.12]} />
            <meshStandardMaterial color="#151920" roughness={0.75} />
          </mesh>
        ))}

        {/* Tall Commercial Side Mirrors + Kerb Mirror */}
        {[-1.16, 1.16].map((z, idx) => (
          <group key={idx} position={[-0.45, 0.36, z]}>
            <mesh>
              <boxGeometry args={[0.07, 0.46, 0.13]} />
              <meshStandardMaterial
                color="#171B21"
                metalness={0.5}
                roughness={0.45}
              />
            </mesh>
            <mesh position={[0.04, 0.14, z > 0 ? -0.1 : 0.1]}>
              <boxGeometry args={[0.03, 0.03, 0.22]} />
              <meshStandardMaterial color="#11151B" roughness={0.5} />
            </mesh>
            <mesh position={[0.04, -0.14, z > 0 ? -0.1 : 0.1]}>
              <boxGeometry args={[0.03, 0.03, 0.22]} />
              <meshStandardMaterial color="#11151B" roughness={0.5} />
            </mesh>
          </group>
        ))}
        {/* Top Kerb Mirror */}
        <mesh position={[-0.36, 0.86, 1.06]} rotation={[0.2, 0.3, 0]}>
          <boxGeometry args={[0.2, 0.08, 0.12]} />
          <meshStandardMaterial color="#171B21" roughness={0.45} />
        </mesh>
      </group>

      {/* Open-Body Corrugated Orange Cargo Bed + Overhead Tubular Cage */}
      <group position={[1.18, 0.76, 0]}>
        {/* Cargo Deck Floor */}
        <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
          <boxGeometry args={[4.56, 0.08, 2.04]} />
          <meshStandardMaterial
            color="#1F242C"
            metalness={0.55}
            roughness={0.65}
          />
        </mesh>

        {/* Left & Right Corrugated Side Walls */}
        {[-0.99, 0.99].map((z, idx) => (
          <mesh key={idx} position={[0, 0.72, z]} castShadow receiveShadow>
            <boxGeometry args={[4.56, 1.32, 0.07]} />
            <meshPhysicalMaterial
              color={TRUCK_ORANGE}
              metalness={0.18}
              roughness={0.34}
              clearcoat={0.45}
            />
          </mesh>
        ))}

        {/* Front Bulkhead Wall & Rear Tailgate Wall */}
        <mesh position={[-2.25, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.07, 1.32, 2.04]} />
          <meshPhysicalMaterial
            color={TRUCK_ORANGE}
            metalness={0.18}
            roughness={0.34}
            clearcoat={0.45}
          />
        </mesh>
        <mesh position={[2.25, 0.72, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.07, 1.32, 2.04]} />
          <meshPhysicalMaterial
            color={TRUCK_ORANGE}
            metalness={0.18}
            roughness={0.34}
            clearcoat={0.45}
          />
        </mesh>

        {/* Vertical External Side Ribs */}
        {ribPositions.map((x, idx) => (
          <group key={idx}>
            {[-1.03, 1.03].map((z, sIdx) => (
              <mesh key={sIdx} position={[x, 0.72, z]} castShadow>
                <boxGeometry args={[0.07, 1.34, 0.04]} />
                <meshStandardMaterial
                  color="#C9481A"
                  metalness={0.25}
                  roughness={0.4}
                />
              </mesh>
            ))}
          </group>
        ))}

        {/* Yellow Reflective Safety Tape Along Side Walls */}
        {[-1.055, 1.055].map((z, idx) => (
          <mesh key={idx} position={[0, 0.24, z]}>
            <boxGeometry args={[4.48, 0.055, 0.015]} />
            <meshStandardMaterial
              color="#FACC15"
              emissive="#EAB308"
              emissiveIntensity={0.25}
              roughness={0.3}
            />
          </mesh>
        ))}

        {/* Overhead Tubular Steel Tarpaulin / Rope Rack */}
        <group position={[0, 1.38, 0]}>
          {/* Vertical Support Posts */}
          {rackPostPositions.map((x, idx) => (
            <group key={idx}>
              {[-0.99, 0.99].map((z, sIdx) => (
                <mesh key={sIdx} position={[x, 0.56, z]} castShadow>
                  <boxGeometry args={[0.055, 1.12, 0.055]} />
                  <meshStandardMaterial
                    color={TRUCK_ORANGE}
                    metalness={0.3}
                    roughness={0.35}
                  />
                </mesh>
              ))}
              {/* Peaked Roof Crossbar */}
              <mesh position={[x, 1.12, 0]} castShadow>
                <boxGeometry args={[0.05, 0.05, 2.02]} />
                <meshStandardMaterial
                  color={TRUCK_ORANGE}
                  metalness={0.3}
                  roughness={0.35}
                />
              </mesh>
            </group>
          ))}

          {/* Top & Mid Longitudinal Side Rails */}
          {[-0.99, 0.99].map((z, idx) => (
            <group key={idx}>
              <mesh position={[0, 1.12, z]} castShadow>
                <boxGeometry args={[4.54, 0.055, 0.055]} />
                <meshStandardMaterial
                  color={TRUCK_ORANGE}
                  metalness={0.3}
                  roughness={0.35}
                />
              </mesh>
              <mesh position={[0, 0.56, z]} castShadow>
                <boxGeometry args={[4.54, 0.04, 0.04]} />
                <meshStandardMaterial
                  color={TRUCK_ORANGE}
                  metalness={0.3}
                  roughness={0.35}
                />
              </mesh>
            </group>
          ))}

          {/* Center Spine Ridge Bar */}
          <mesh position={[0, 1.15, 0]} castShadow>
            <boxGeometry args={[4.54, 0.05, 0.05]} />
            <meshStandardMaterial
              color={TRUCK_ORANGE}
              metalness={0.3}
              roughness={0.35}
            />
          </mesh>
        </group>

        {/* Rear Taillights */}
        {[-0.78, 0.78].map((z, idx) => (
          <mesh key={idx} position={[2.29, -0.14, z]}>
            <boxGeometry args={[0.05, 0.12, 0.3]} />
            <meshStandardMaterial
              color="#EF4444"
              emissive="#DC2626"
              emissiveIntensity={1.6}
            />
          </mesh>
        ))}
      </group>

      {/* 6-Wheeler Axle Configuration (Front Steer + Rear Dual Drive) */}
      <WheelAssembly position={[-2.05, 0.48, 0.92]} />
      <WheelAssembly position={[-2.05, 0.48, -0.92]} />
      <WheelAssembly position={[2.05, 0.48, 0.98]} isDual />
      <WheelAssembly position={[2.05, 0.48, -0.98]} isDual />
    </group>
  );
}

export default function TruckScene() {
  const reducedMotion = prefersReducedMotion();

  return (
    <div className="h-[340px] w-full overflow-hidden rounded-xl sm:h-[420px] lg:h-[460px]">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [-5.6, 2.35, 6.2], fov: 36 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <color attach="background" args={["#121A24"]} />
        <fog attach="fog" args={["#1B2430", 14, 36]} />

        <DuskSkyDome />

        <ambientLight intensity={0.48} />
        <hemisphereLight args={["#94A3B8", "#1F242B", 0.55]} />
        <directionalLight
          position={[8, 10, 7]}
          intensity={2.2}
          color="#FFF3E0"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <directionalLight
          position={[-8, 3.5, -5]}
          intensity={1.1}
          color="#F29A38"
        />

        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[0, 7, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[16, 5, 1]}
            color="#F8FAFC"
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            position={[-9, 2.5, 4]}
            rotation={[0, Math.PI / 3, 0]}
            scale={[10, 3, 1]}
            color="#F29A38"
          />
          <Lightformer
            form="rect"
            intensity={1.6}
            position={[9, 3, -4]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[10, 3, 1]}
            color="#CBD5E1"
          />
        </Environment>

        <HighwayEnvironment />
        <RealisticOpenBodyTruck />

        <ContactShadows
          position={[0, 0.002, 0]}
          opacity={0.78}
          scale={13}
          blur={1.8}
          far={4}
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.85}
          minPolarAngle={Math.PI / 3.4}
          maxPolarAngle={Math.PI / 2.15}
        />
      </Canvas>
    </div>
  );
}
