import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Environment, RoundedBox, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const MonitorDashboard: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.elapsedTime;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.22 - 0.12,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.12 + 0.05,
        0.06
      );
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.1, 0]}>
      {/* Monitor Frame */}
      <RoundedBox args={[3.9, 2.45, 0.14]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color="#DFB5BE" metalness={0.85} roughness={0.2} />
      </RoundedBox>

      {/* Monitor Screen Backing */}
      <mesh position={[0, 0, 0.075]}>
        <planeGeometry args={[3.68, 2.22]} />
        <meshBasicMaterial color="#FFF9F6" />
      </mesh>

      {/* Interactive Financial Analytics Dashboard on Screen */}
      <Html
        transform
        occlude
        position={[0, 0, 0.085]}
        scale={0.28}
        style={{
          width: '510px',
          height: '310px',
          pointerEvents: 'none',
        }}
      >
        <div className="w-[510px] h-[310px] bg-gradient-to-br from-[#FFF9F6] via-[#FCEBF0] to-[#F8DDE5] rounded-xl p-4 text-[#795563] shadow-inner border border-[#C9919E]/30 flex flex-col justify-between select-none">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-[#C9919E]/25 pb-2">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#C9919E] font-semibold">
                Executive Financial Suite
              </p>
              <h4 className="font-serif text-base font-bold text-[#4E353F]">
                Financial Performance Overview
              </h4>
            </div>
            <div className="flex items-center gap-1.5 bg-[#FFF9F6]/80 px-2.5 py-1 rounded-full border border-[#C9919E]/30">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-semibold text-[#795563]">SAP Live</span>
            </div>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-3 gap-2.5 my-2">
            <div className="bg-[#FFF9F6]/85 rounded-lg p-2.5 border border-[#C9919E]/25 shadow-sm">
              <p className="text-[9px] uppercase tracking-wider text-[#795563]/70">Revenue</p>
              <p className="text-sm font-bold text-[#4E353F] mt-0.5">₹ 48.6 Cr</p>
              <p className="text-[9px] text-emerald-600 font-semibold">+14.2% YoY</p>
            </div>
            <div className="bg-[#FFF9F6]/85 rounded-lg p-2.5 border border-[#C9919E]/25 shadow-sm">
              <p className="text-[9px] uppercase tracking-wider text-[#795563]/70">Expenses</p>
              <p className="text-sm font-bold text-[#4E353F] mt-0.5">₹ 31.2 Cr</p>
              <p className="text-[9px] text-[#C9919E] font-semibold">-4.8% Opt.</p>
            </div>
            <div className="bg-[#FFF9F6]/85 rounded-lg p-2.5 border border-[#C9919E]/25 shadow-sm">
              <p className="text-[9px] uppercase tracking-wider text-[#795563]/70">Cash Flow</p>
              <p className="text-sm font-bold text-[#4E353F] mt-0.5">₹ 17.4 Cr</p>
              <p className="text-[9px] text-emerald-600 font-semibold">Optimal</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-5 gap-2.5 flex-1">
            <div className="col-span-3 bg-[#FFF9F6]/80 rounded-lg p-2.5 border border-[#C9919E]/20 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-semibold text-[#4E353F]">Quarterly Cash Flow</span>
                <span className="text-[9px] text-[#C9919E]">FY 2025-26</span>
              </div>
              <div className="flex items-end gap-2 h-20 pt-2">
                {[42, 58, 52, 74, 68, 88, 95].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-[#C9919E] to-[#F4C8D5]"
                      style={{ height: `${h}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-2 bg-[#FFF9F6]/80 rounded-lg p-2.5 border border-[#C9919E]/20 flex flex-col justify-between">
              <span className="text-[10px] font-semibold text-[#4E353F]">AP Efficiency</span>
              <div className="flex items-center justify-center my-auto">
                <div className="w-16 h-16 rounded-full border-[5px] border-[#F4C8D5] border-t-[#C9919E] border-r-[#C9919E] flex items-center justify-center">
                  <span className="text-xs font-bold text-[#4E353F]">98.4%</span>
                </div>
              </div>
              <span className="text-[9px] text-center text-[#795563]/75">On-Time Vendor Pay</span>
            </div>
          </div>
        </div>
      </Html>

      {/* Monitor Stand */}
      <mesh position={[0, -1.45, -0.05]}>
        <cylinderGeometry args={[0.09, 0.12, 0.55, 24]} />
        <meshStandardMaterial color="#C9919E" metalness={0.85} roughness={0.22} />
      </mesh>
      <RoundedBox args={[1.2, 0.06, 0.65]} radius={0.03} position={[0, -1.72, 0.05]}>
        <meshStandardMaterial color="#DFB5BE" metalness={0.85} roughness={0.2} />
      </RoundedBox>

      {/* Rose-Gold Calculator (Left) */}
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.5} position={[-2.55, -0.75, 0.55]}>
        <group rotation={[0.2, 0.35, -0.1]}>
          <RoundedBox args={[0.72, 0.95, 0.1]} radius={0.05}>
            <meshStandardMaterial color="#C9919E" metalness={0.82} roughness={0.22} />
          </RoundedBox>
          <mesh position={[0, 0.27, 0.055]}>
            <planeGeometry args={[0.56, 0.22]} />
            <meshStandardMaterial color="#FFF9F6" roughness={0.3} />
          </mesh>
          {/* Calculator Buttons */}
          {[-0.18, 0, 0.18].map((x, xi) =>
            [-0.02, -0.18, -0.34].map((y, yi) => (
              <mesh key={`${xi}-${yi}`} position={[x, y, 0.055]}>
                <boxGeometry args={[0.12, 0.11, 0.03]} />
                <meshStandardMaterial color="#FCEBF0" metalness={0.3} roughness={0.4} />
              </mesh>
            ))
          )}
        </group>
      </Float>

      {/* Floating Metallic Coins */}
      {[
        { pos: [2.4, 0.95, 0.4] as [number, number, number], rot: [0.5, 0.2, 0.3] as [number, number, number] },
        { pos: [2.7, 0.45, 0.7] as [number, number, number], rot: [0.8, 0.5, -0.2] as [number, number, number] },
        { pos: [-2.35, 1.05, 0.3] as [number, number, number], rot: [0.4, -0.3, 0.4] as [number, number, number] },
      ].map((coin, i) => (
        <Float key={i} speed={2.2 + i * 0.3} rotationIntensity={0.9} floatIntensity={0.6} position={coin.pos}>
          <mesh rotation={coin.rot}>
            <cylinderGeometry args={[0.24, 0.24, 0.05, 32]} />
            <meshStandardMaterial color="#E8D5C5" metalness={0.9} roughness={0.18} />
          </mesh>
        </Float>
      ))}

      {/* Pink Translucent Financial Chart Panel (Right) */}
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.5} position={[2.5, -0.55, 0.45]}>
        <group rotation={[0, -0.35, 0.05]}>
          <RoundedBox args={[1.05, 0.78, 0.05]} radius={0.04}>
            <meshPhysicalMaterial
              color="#F8DDE5"
              transmission={0.65}
              transparent
              opacity={0.85}
              roughness={0.15}
              ior={1.4}
            />
          </RoundedBox>
          {/* Upward 3D Bars */}
          {[-0.3, -0.1, 0.1, 0.3].map((x, idx) => {
            const h = 0.18 + idx * 0.11;
            return (
              <mesh key={idx} position={[x, -0.22 + h / 2, 0.05]}>
                <boxGeometry args={[0.1, h, 0.04]} />
                <meshStandardMaterial color="#C9919E" metalness={0.75} roughness={0.25} />
              </mesh>
            );
          })}
        </group>
      </Float>

      {/* Financial Document / Accounting Sheet (Bottom Left) */}
      <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.4} position={[-2.1, 0.35, -0.2]}>
        <group rotation={[0.1, 0.4, 0.08]}>
          <RoundedBox args={[0.8, 1.0, 0.03]} radius={0.02}>
            <meshStandardMaterial color="#FFF9F6" roughness={0.5} />
          </RoundedBox>
          {[0.28, 0.12, -0.04, -0.2].map((y, idx) => (
            <mesh key={idx} position={[0, y, 0.02]}>
              <planeGeometry args={[0.55, 0.04]} />
              <meshBasicMaterial color="#DDA6B5" />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
};

export const HeroWorkspace3D: React.FC = () => {
  return (
    <div className="w-full h-[420px] sm:h-[480px] lg:h-[560px] relative">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.2, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.15} color="#FFF9F6" />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#FFF9F6" />
        <pointLight position={[-4, 2, 3]} intensity={1.1} color="#F4C8D5" />
        <pointLight position={[4, -2, 3]} intensity={0.9} color="#C9919E" />
        <Environment preset="studio" />

        <MonitorDashboard />

        <ContactShadows
          position={[0, -1.95, 0]}
          opacity={0.28}
          scale={8}
          blur={2.4}
          far={4}
          color="#795563"
        />
      </Canvas>
    </div>
  );
};
