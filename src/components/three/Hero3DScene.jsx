import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function StudioLights() {
  const accentLight = useRef();

  useFrame(({ pointer }) => {
    if (accentLight.current) {
      accentLight.current.position.x = THREE.MathUtils.lerp(
        accentLight.current.position.x,
        pointer.x * 5,
        0.08
      );
      accentLight.current.position.y = THREE.MathUtils.lerp(
        accentLight.current.position.y,
        pointer.y * 4 + 1.5,
        0.08
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.85} color="#EDF6E3" />
      <hemisphereLight args={['#E2F0D4', '#8AB063', 0.9]} />
      <directionalLight position={[5, 7, 5]} intensity={1.7} color="#FFFFFF" castShadow />
      <directionalLight position={[-5, 2, -4]} intensity={0.95} color="#CBE3B2" />
      <pointLight ref={accentLight} position={[2, 2, 3.5]} intensity={4.5} distance={10} color="#E9145E" />
    </>
  );
}

function HeroArtifacts() {
  const groupRef = useRef();
  const knotRef = useRef();
  const ringRef = useRef();
  const cubeRef = useRef();

  useFrame(({ pointer, clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.45 + Math.sin(t * 0.25) * 0.12,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.28,
        0.05
      );
    }
    if (knotRef.current) {
      knotRef.current.rotation.y = t * 0.35;
      knotRef.current.rotation.z = t * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.15;
      ringRef.current.rotation.z = -t * 0.3;
    }
    if (cubeRef.current) {
      cubeRef.current.rotation.y = -t * 0.5;
      cubeRef.current.rotation.x = t * 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central 3D-Printed Parametric Torus Knot */}
      <Float speed={2.1} rotationIntensity={0.35} floatIntensity={0.55}>
        <mesh ref={knotRef} castShadow receiveShadow>
          <torusKnotGeometry args={[1.05, 0.3, 180, 28, 2, 3]} />
          <meshPhysicalMaterial
            color="#141414"
            roughness={0.22}
            metalness={0.45}
            clearcoat={0.75}
            clearcoatRoughness={0.18}
          />
        </mesh>

        {/* Inner Raspberry Pink Core Sphere */}
        <mesh>
          <icosahedronGeometry args={[0.48, 1]} />
          <meshStandardMaterial
            color="#E9145E"
            emissive="#E9145E"
            emissiveIntensity={0.42}
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>
      </Float>

      {/* Precision Laser Orbit Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.15, 0.045, 24, 120]} />
        <meshStandardMaterial color="#E9145E" roughness={0.2} metalness={0.65} />
      </mesh>

      {/* Floating CNC Milled Pistachio Cube */}
      <Float speed={2.8} rotationIntensity={0.6} floatIntensity={0.9}>
        <mesh ref={cubeRef} position={[-2.1, 1.15, -0.4]}>
          <octahedronGeometry args={[0.44, 0]} />
          <meshStandardMaterial color="#D6E9C2" roughness={0.28} metalness={0.35} />
        </mesh>
      </Float>

      {/* Floating Sublimation Cylinder */}
      <Float speed={2.4} rotationIntensity={0.5} floatIntensity={0.75}>
        <mesh position={[2.15, -0.95, 0.35]} rotation={[0.4, 0.5, 0.2]}>
          <cylinderGeometry args={[0.32, 0.32, 0.72, 32]} />
          <meshStandardMaterial color="#E2F0D4" roughness={0.25} metalness={0.2} />
        </mesh>
      </Float>

      {/* Floating Laser Acrylic Prism */}
      <Float speed={1.9} rotationIntensity={0.7} floatIntensity={0.65}>
        <mesh position={[1.95, 1.25, -0.6]} rotation={[0.5, 0.3, 0]}>
          <boxGeometry args={[0.48, 0.48, 0.14]} />
          <meshPhysicalMaterial
            color="#E9145E"
            roughness={0.12}
            metalness={0.1}
            clearcoat={1}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function Hero3DScene() {
  return (
    <div className="relative h-full w-full" data-cursor="3D DRAG">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.3, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <StudioLights />
        <HeroArtifacts />
        <ContactShadows position={[0, -2.25, 0]} opacity={0.35} scale={8} blur={2.4} color="#141414" />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.7} minPolarAngle={Math.PI / 3} />
      </Canvas>
    </div>
  );
}
