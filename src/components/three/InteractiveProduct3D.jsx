import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function ProductGeometry({ modelType = 'vase', finishColor = '#141414', accentColor = '#E9145E' }) {
  const meshGroup = useRef();

  useFrame(({ clock }) => {
    if (meshGroup.current) {
      meshGroup.current.position.y = Math.sin(clock.getElapsedTime() * 1.4) * 0.06;
    }
  });

  return (
    <group ref={meshGroup}>
      {modelType === 'vase' && (
        <group>
          <mesh castShadow>
            <latheGeometry
              args={[
                [
                  new THREE.Vector2(0.01, -1.1),
                  new THREE.Vector2(0.68, -1.1),
                  new THREE.Vector2(0.95, -0.45),
                  new THREE.Vector2(0.55, 0.25),
                  new THREE.Vector2(0.72, 0.95),
                  new THREE.Vector2(0.58, 1.15),
                ],
                36,
              ]}
            />
            <meshPhysicalMaterial color={finishColor} roughness={0.28} metalness={0.35} clearcoat={0.6} />
          </mesh>
          <mesh position={[0, -0.25, 0]}>
            <torusGeometry args={[0.88, 0.05, 16, 48]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.35} />
          </mesh>
        </group>
      )}

      {modelType === 'mug' && (
        <group position={[0, -0.1, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.82, 0.78, 1.75, 48]} />
            <meshPhysicalMaterial color="#EDF6E3" roughness={0.18} clearcoat={0.9} />
          </mesh>
          {/* Sublimation Print Band */}
          <mesh>
            <cylinderGeometry args={[0.83, 0.80, 1.05, 48, 1, true]} />
            <meshStandardMaterial color={finishColor} roughness={0.28} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.45, 0]}>
            <torusGeometry args={[0.825, 0.045, 16, 48]} />
            <meshStandardMaterial color={accentColor} />
          </mesh>
          {/* Handle */}
          <mesh position={[0.92, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
            <torusGeometry args={[0.45, 0.11, 16, 36, Math.PI]} />
            <meshPhysicalMaterial color={accentColor} roughness={0.25} clearcoat={0.7} />
          </mesh>
        </group>
      )}

      {modelType === 'plaque' && (
        <group>
          <mesh castShadow>
            <boxGeometry args={[2.25, 1.45, 0.18]} />
            <meshPhysicalMaterial color={finishColor} roughness={0.32} metalness={0.5} clearcoat={0.5} />
          </mesh>
          <mesh position={[0, 0, 0.11]}>
            <boxGeometry args={[1.95, 1.15, 0.04]} />
            <meshStandardMaterial color="#D6E9C2" roughness={0.35} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.08, 0.16]}>
            <octahedronGeometry args={[0.32, 0]} />
            <meshStandardMaterial color={accentColor} roughness={0.2} metalness={0.6} />
          </mesh>
        </group>
      )}

      {modelType === 'trophy' && (
        <group position={[0, -0.15, 0]}>
          {/* Plinth */}
          <mesh position={[0, -0.88, 0]} castShadow>
            <boxGeometry args={[1.25, 0.42, 0.85]} />
            <meshStandardMaterial color={finishColor} roughness={0.35} metalness={0.4} />
          </mesh>
          {/* Acrylic Fin */}
          <mesh position={[0, 0.2, 0]} rotation={[0, 0.2, 0]} castShadow>
            <cylinderGeometry args={[0.68, 0.42, 1.65, 6]} />
            <meshPhysicalMaterial
              color={accentColor}
              roughness={0.12}
              metalness={0.15}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 0.35, 0]}>
            <torusGeometry args={[0.82, 0.055, 16, 48]} />
            <meshStandardMaterial color="#EDF6E3" metalness={0.7} roughness={0.2} />
          </mesh>
        </group>
      )}

      {modelType === 'box' && (
        <group>
          <mesh position={[0, -0.22, 0]} castShadow>
            <boxGeometry args={[1.9, 0.95, 1.4]} />
            <meshStandardMaterial color={finishColor} roughness={0.45} metalness={0.18} />
          </mesh>
          <mesh position={[0, 0.38, 0]} castShadow>
            <boxGeometry args={[1.98, 0.22, 1.48]} />
            <meshStandardMaterial color="#CBE3B2" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.52, 0]}>
            <torusKnotGeometry args={[0.32, 0.07, 64, 12]} />
            <meshStandardMaterial color={accentColor} metalness={0.5} roughness={0.2} />
          </mesh>
        </group>
      )}

      {modelType === 'gear' && (
        <group rotation={[0.25, 0, 0]}>
          <mesh castShadow>
            <torusGeometry args={[0.92, 0.24, 16, 12]} />
            <meshStandardMaterial color={finishColor} roughness={0.25} metalness={0.75} />
          </mesh>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const angle = (i / 8) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 1.2, Math.sin(angle) * 1.2, 0]}
                rotation={[0, 0, angle]}
              >
                <boxGeometry args={[0.32, 0.24, 0.42]} />
                <meshStandardMaterial color={finishColor} roughness={0.25} metalness={0.75} />
              </mesh>
            );
          })}
          <mesh>
            <cylinderGeometry args={[0.45, 0.45, 0.48, 32]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color={accentColor} roughness={0.2} metalness={0.5} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export default function InteractiveProduct3D({
  modelType = 'vase',
  finishColor = '#141414',
  accentColor = '#E9145E',
  autoRotate = true,
  className = 'h-[360px] w-full',
}) {
  return (
    <div className={className} data-cursor="360°">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.6, 4.3], fov: 40 }} gl={{ alpha: true }}>
        <ambientLight intensity={0.9} color="#EDF6E3" />
        <hemisphereLight args={['#E2F0D4', '#8AB063', 0.8]} />
        <directionalLight position={[4, 6, 5]} intensity={1.7} color="#FFFFFF" />
        <pointLight position={[-3, 2, 3]} intensity={3.2} color="#E9145E" />
        <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.3}>
          <ProductGeometry
            modelType={modelType}
            finishColor={finishColor}
            accentColor={accentColor}
          />
        </Float>
        <ContactShadows position={[0, -1.45, 0]} opacity={0.32} scale={6} blur={2} color="#141414" />
        <OrbitControls
          autoRotate={autoRotate}
          autoRotateSpeed={2.2}
          enableZoom={false}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
}
