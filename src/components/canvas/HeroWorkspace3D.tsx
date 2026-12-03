import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, RoundedBox, Html, ContactShadows, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';

const MonitorVisual: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.pointer.x * 0.14 - 0.06,
      0.05
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -state.pointer.y * 0.08 + 0.02,
      0.05
    );
  });

  return (
    <group ref={groupRef} position={[0, 0.15, 0]}>
      {/* Rose-Gold Metallic Monitor Frame */}
      <RoundedBox args={[4.2, 2.65, 0.14]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color="#DFB8C2" metalness={0.82} roughness={0.24} />
      </RoundedBox>

      {/* Screen Surface */}
      <mesh position={[0, 0, 0.075]}>
        <planeGeometry args={[3.96, 2.4]} />
        <meshBasicMaterial color="#FFF9F7" />
      </mesh>

      {/* Clean, Readable Financial Dashboard */}
      <Html
        transform
        center
        occlude
        position={[0, 0, 0.085]}
        scale={0.27}
        style={{ width: '510px', height: '310px', pointerEvents: 'none' }}
      >
        <div className="w-[510px] h-[310px] bg-[#FFF9F7] rounded-lg p-5 text-[#513843] border border-[#EFD9DE] flex flex-col justify-between select-none">
          <div className="flex items-center justify-between border-b border-[#EFD9DE] pb-2.5">
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#95727F] font-semibold">
                Financial Operations · Sample View
              </p>
              <h4 className="font-serif text-lg font-semibold text-[#513843]">
                Executive Cash Flow &amp; AP Summary
              </h4>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[9px] font-semibold bg-[#F6E5E9] text-[#513843] border border-[#EFD9DE]">
              SAP FICO / AP
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 my-2">
            <div className="bg-[#F6E5E9]/45 rounded-lg p-2.5 border border-[#EFD9DE]">
              <p className="text-[9px] uppercase tracking-wider text-[#95727F]">Revenue</p>
              <p className="text-sm font-bold text-[#513843] mt-0.5">₹ 48.6 Cr</p>
              <p className="text-[9px] text-[#C88F9F] font-semibold">+14.2% YoY</p>
            </div>
            <div className="bg-[#F6E5E9]/45 rounded-lg p-2.5 border border-[#EFD9DE]">
              <p className="text-[9px] uppercase tracking-wider text-[#95727F]">Expenses</p>
              <p className="text-sm font-bold text-[#513843] mt-0.5">₹ 31.2 Cr</p>
              <p className="text-[9px] text-[#95727F] font-semibold">-4.8% Opt.</p>
            </div>
            <div className="bg-[#F6E5E9]/45 rounded-lg p-2.5 border border-[#EFD9DE]">
              <p className="text-[9px] uppercase tracking-wider text-[#95727F]">Net Cash Flow</p>
              <p className="text-sm font-bold text-[#513843] mt-0.5">₹ 17.4 Cr</p>
              <p className="text-[9px] text-[#C88F9F] font-semibold">Optimal</p>
            </div>
          </div>

          <div className="bg-[#F6E5E9]/30 rounded-lg p-3 border border-[#EFD9DE] flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-semibold text-[#513843]">
                Quarterly Liquidity Trend
              </span>
              <span className="text-[9px] text-[#95727F]">Illustrative Data</span>
            </div>
            <div className="flex items-end gap-2.5 h-20 pt-2">
              {[42, 56, 50, 72, 66, 84, 94].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-[#C88F9F] to-[#F6E5E9]"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </Html>

      {/* Monitor Stand */}
      <mesh position={[0, -1.55, -0.05]}>
        <cylinderGeometry args={[0.08, 0.11, 0.55, 24]} />
        <meshStandardMaterial color="#C88F9F" metalness={0.82} roughness={0.24} />
      </mesh>
      <RoundedBox args={[1.25, 0.06, 0.65]} radius={0.03} position={[0, -1.82, 0.05]}>
        <meshStandardMaterial color="#DFB8C2" metalness={0.82} roughness={0.24} />
      </RoundedBox>
    </group>
  );
};

export const HeroWorkspace3D: React.FC = () => {
  return (
    <div
      aria-label="3D rose-gold desktop monitor displaying a financial dashboard"
      className="w-full h-[360px] sm:h-[420px] lg:h-[480px] relative"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.1, 6.6], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <AdaptiveDpr pixelated />
        <ambientLight intensity={1.2} color="#FFF9F7" />
        <directionalLight position={[5, 6, 5]} intensity={1.5} color="#FFF9F7" />
        <Environment preset="studio" />

        <MonitorVisual />

        <ContactShadows
          position={[0, -1.95, 0]}
          opacity={0.22}
          scale={7}
          blur={2.4}
          far={4}
          color="#513843"
        />
      </Canvas>
    </div>
  );
};
