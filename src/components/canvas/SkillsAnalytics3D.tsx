import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, RoundedBox, Float } from '@react-three/drei';
import * as THREE from 'three';

const IsometricFinanceEcosystem: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.16 - 0.55,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.08 + 0.42,
      0.05
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]} scale={0.92}>
      {/* Central Hub */}
      <RoundedBox args={[0.95, 0.22, 0.95]} radius={0.08} position={[0, 0, 0]}>
        <meshStandardMaterial color="#C88F9F" metalness={0.78} roughness={0.22} />
      </RoundedBox>
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.06, 24]} />
        <meshStandardMaterial color="#FFF9F7" roughness={0.3} />
      </mesh>

      {/* Thin Connector Lines */}
      {[
        { pos: [-0.95, -0.05, 0] as [number, number, number], rot: [0, 0, 0] as [number, number, number], len: 1.1 },
        { pos: [0.95, -0.05, 0] as [number, number, number], rot: [0, 0, 0] as [number, number, number], len: 1.1 },
        { pos: [0, -0.05, -0.95] as [number, number, number], rot: [0, Math.PI / 2, 0] as [number, number, number], len: 1.1 },
        { pos: [0, -0.05, 0.95] as [number, number, number], rot: [0, Math.PI / 2, 0] as [number, number, number], len: 1.1 },
      ].map((line, i) => (
        <mesh key={i} position={line.pos} rotation={line.rot}>
          <boxGeometry args={[line.len, 0.03, 0.04]} />
          <meshStandardMaterial color="#DFB8C2" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}

      {/* Back Pedestal: 3D Bar Chart */}
      <group position={[0, 0, -1.55]}>
        <RoundedBox args={[1.15, 0.16, 0.85]} radius={0.05}>
          <meshStandardMaterial color="#FFF9F7" roughness={0.35} />
        </RoundedBox>
        {[
          { x: -0.32, h: 0.55, c: '#F6E5E9' },
          { x: 0, h: 0.85, c: '#DFB8C2' },
          { x: 0.32, h: 1.15, c: '#C88F9F' },
        ].map((b, i) => (
          <Float key={i} speed={1.5} floatIntensity={0.05} rotationIntensity={0}>
            <RoundedBox args={[0.2, b.h, 0.2]} radius={0.03} position={[b.x, 0.08 + b.h / 2, 0]}>
              <meshStandardMaterial color={b.c} metalness={0.7} roughness={0.25} />
            </RoundedBox>
          </Float>
        ))}
      </group>

      {/* Left Pedestal: Stacked Rose-Gold Coins */}
      <group position={[-1.55, 0, 0]}>
        <RoundedBox args={[0.9, 0.14, 0.9]} radius={0.05}>
          <meshStandardMaterial color="#FFF9F7" roughness={0.35} />
        </RoundedBox>
        {[0.12, 0.24, 0.36, 0.48, 0.6].map((y, i) => (
          <mesh key={i} position={[0, y, 0]}>
            <cylinderGeometry args={[0.32, 0.32, 0.08, 28]} />
            <meshStandardMaterial color={i === 4 ? '#C88F9F' : '#DFB8C2'} metalness={0.85} roughness={0.2} />
          </mesh>
        ))}
      </group>

      {/* Right Pedestal: Upright Analytics Screen */}
      <group position={[1.55, 0, 0]}>
        <RoundedBox args={[0.95, 0.14, 0.95]} radius={0.05}>
          <meshStandardMaterial color="#513843" roughness={0.4} />
        </RoundedBox>
        <RoundedBox args={[0.1, 0.95, 0.85]} radius={0.04} position={[0.15, 0.52, 0]}>
          <meshStandardMaterial color="#FFF9F7" roughness={0.3} />
        </RoundedBox>
        <mesh position={[-0.2, 0.12, -0.2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.06, 20]} />
          <meshStandardMaterial color="#C88F9F" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[-0.2, 0.12, 0.2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.06, 20]} />
          <meshStandardMaterial color="#DFB8C2" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Front Pedestal: Isometric Tablet */}
      <group position={[0, 0, 1.55]}>
        <RoundedBox args={[1.35, 0.12, 0.88]} radius={0.06}>
          <meshStandardMaterial color="#FFF9F7" roughness={0.3} />
        </RoundedBox>
        {[-0.4, -0.2, 0, 0.2, 0.4].map((x, i) => (
          <mesh key={i} position={[x, 0.08, 0]}>
            <boxGeometry args={[0.12, 0.04, 0.25 + (i % 3) * 0.14]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#C88F9F' : '#DFB8C2'} metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export const SkillsAnalytics3D: React.FC = () => {
  return (
    <div
      aria-label="Isometric 3D financial ecosystem with bar charts, stacked coins, and analytics screens"
      className="w-full h-[290px] sm:h-[340px] relative"
    >
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 2.2, 4.8], fov: 38 }} gl={{ alpha: true }}>
        <ambientLight intensity={1.2} color="#FFF9F7" />
        <directionalLight position={[5, 8, 5]} intensity={1.6} color="#FFF9F7" />
        <Environment preset="studio" />
        <IsometricFinanceEcosystem />
        <ContactShadows position={[0, -0.35, 0]} opacity={0.2} scale={6.5} blur={2.4} color="#513843" />
      </Canvas>
    </div>
  );
};
