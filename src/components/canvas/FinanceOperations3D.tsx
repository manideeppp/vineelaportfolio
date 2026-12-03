import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const FinanceOperationsScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.14 - 0.25,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.08 + 0.18,
      0.05
    );
  });

  return (
    <group ref={groupRef} position={[0, -0.15, 0]}>
      {/* Soft Pink Ceramic Base */}
      <RoundedBox args={[3.1, 0.14, 2.1]} radius={0.07} position={[0, -0.55, 0]}>
        <meshStandardMaterial color="#F6E5E9" roughness={0.35} />
      </RoundedBox>

      {/* Rose-Gold Metallic Financial Calculator (Left) */}
      <group position={[-0.78, 0.05, 0.28]} rotation={[-0.35, 0.2, 0.04]}>
        <RoundedBox args={[0.92, 1.25, 0.14]} radius={0.06}>
          <meshStandardMaterial color="#C88F9F" metalness={0.85} roughness={0.2} />
        </RoundedBox>
        {/* Calculator Screen */}
        <mesh position={[0, 0.36, 0.075]}>
          <planeGeometry args={[0.72, 0.26]} />
          <meshStandardMaterial color="#FFF9F7" roughness={0.3} />
        </mesh>
        {/* Calculator Keys */}
        {[-0.22, 0, 0.22].map((x, xi) =>
          [-0.02, -0.22, -0.42].map((y, yi) => (
            <mesh key={`${xi}-${yi}`} position={[x, y, 0.075]}>
              <boxGeometry args={[0.15, 0.13, 0.04]} />
              <meshStandardMaterial color="#FFF9F7" roughness={0.35} />
            </mesh>
          ))
        )}
      </group>

      {/* Small Financial Dashboard with Bar Charts (Back Right) */}
      <group position={[0.62, 0.35, -0.22]} rotation={[0, -0.22, 0]}>
        <RoundedBox args={[1.55, 1.15, 0.08]} radius={0.05}>
          <meshStandardMaterial color="#FFF9F7" roughness={0.3} />
        </RoundedBox>
        {[
          { x: -0.42, h: 0.32, c: '#EFD9DE' },
          { x: -0.14, h: 0.52, c: '#DFB8C2' },
          { x: 0.14, h: 0.44, c: '#C88F9F' },
          { x: 0.42, h: 0.72, c: '#C88F9F' },
        ].map((bar, i) => (
          <RoundedBox
            key={i}
            args={[0.18, bar.h, 0.08]}
            radius={0.02}
            position={[bar.x, -0.35 + bar.h / 2, 0.06]}
          >
            <meshStandardMaterial color={bar.c} metalness={0.75} roughness={0.22} />
          </RoundedBox>
        ))}
      </group>

      {/* Minimal Spreadsheet Element (Front Right) */}
      <group position={[0.65, -0.38, 0.52]} rotation={[-Math.PI / 2 + 0.15, 0, -0.15]}>
        <RoundedBox args={[1.15, 0.85, 0.04]} radius={0.03}>
          <meshStandardMaterial color="#FFF9F7" roughness={0.4} />
        </RoundedBox>
        {[0.22, 0.06, -0.1, -0.26].map((y, idx) => (
          <mesh key={idx} position={[0, y, 0.025]}>
            <planeGeometry args={[0.85, 0.04]} />
            <meshBasicMaterial color={idx === 0 ? '#C88F9F' : '#EFD9DE'} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export const FinanceOperations3D: React.FC = () => {
  return (
    <div
      aria-label="3D rose-gold financial calculator, bar chart dashboard, and spreadsheet"
      className="w-full h-[300px] sm:h-[360px] relative"
    >
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.5, 4.4], fov: 40 }} gl={{ alpha: true }}>
        <ambientLight intensity={1.2} color="#FFF9F7" />
        <directionalLight position={[5, 7, 5]} intensity={1.6} color="#FFF9F7" />
        <Environment preset="studio" />
        <FinanceOperationsScene />
        <ContactShadows position={[0, -0.65, 0]} opacity={0.22} scale={6.5} blur={2.4} color="#513843" />
      </Canvas>
    </div>
  );
};
