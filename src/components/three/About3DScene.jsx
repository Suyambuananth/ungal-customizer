import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function BrandOrbitCluster() {
  const cluster = useRef();
  const spotlight = useRef();

  useFrame(({ pointer, clock }) => {
    const t = clock.getElapsedTime();
    if (cluster.current) {
      cluster.current.rotation.y = t * 0.22 + pointer.x * 0.45;
      cluster.current.rotation.x = pointer.y * 0.25;
    }
    if (spotlight.current) {
      spotlight.current.position.x = THREE.MathUtils.lerp(spotlight.current.position.x, pointer.x * 6, 0.08);
      spotlight.current.position.y = THREE.MathUtils.lerp(spotlight.current.position.y, pointer.y * 4, 0.08);
    }
  });

  return (
    <>
      <pointLight ref={spotlight} position={[0, 1, 4]} intensity={5.5} color="#E9145E" distance={12} />
      <group ref={cluster}>
        <Float speed={1.8} floatIntensity={0.8} rotationIntensity={0.4}>
          <mesh position={[-3.1, 1.1, -0.8]}>
            <torusGeometry args={[0.58, 0.16, 18, 48]} />
            <meshStandardMaterial color="#141414" metalness={0.5} roughness={0.25} />
          </mesh>
        </Float>
        <Float speed={2.2} floatIntensity={0.9} rotationIntensity={0.5}>
          <mesh position={[3.1, 0.9, -0.5]}>
            <icosahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial color="#E9145E" metalness={0.35} roughness={0.2} />
          </mesh>
        </Float>
        <Float speed={1.6} floatIntensity={0.7} rotationIntensity={0.5}>
          <mesh position={[-2.7, -1.2, 0.3]}>
            <boxGeometry args={[0.62, 0.62, 0.62]} />
            <meshStandardMaterial color="#E2F0D4" metalness={0.2} roughness={0.35} />
          </mesh>
        </Float>
        <Float speed={2.5} floatIntensity={0.85} rotationIntensity={0.4}>
          <mesh position={[2.8, -1.1, 0.2]}>
            <coneGeometry args={[0.48, 0.95, 6]} />
            <meshStandardMaterial color="#141414" metalness={0.6} roughness={0.2} />
          </mesh>
        </Float>
      </group>
    </>
  );
}

export default function About3DScene() {
  return (
    <div className="pointer-events-auto h-full w-full">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.5], fov: 45 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.85} color="#EDF6E3" />
        <directionalLight position={[4, 5, 5]} intensity={1.4} color="#FFFFFF" />
        <BrandOrbitCluster />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
      </Canvas>
    </div>
  );
}
