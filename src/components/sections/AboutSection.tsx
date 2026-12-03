import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, Html, RoundedBox } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

interface ScaleProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  onSettledChange: (settled: boolean) => void;
}

const PolishedBalanceScale: React.FC<ScaleProps> = ({
  progressRef,
  reducedMotion,
  onSettledChange,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const beamRef = useRef<THREE.Group>(null);
  const leftPanRef = useRef<THREE.Group>(null);
  const rightPanRef = useRef<THREE.Group>(null);
  const [hoveredPan, setHoveredPan] = useState<'left' | 'right' | null>(null);
  const settledRef = useRef(false);

  useFrame((state, delta) => {
    const p = reducedMotion ? 1 : progressRef.current;
    const t = state.clock.elapsedTime;

    if (rootRef.current && !reducedMotion) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        state.pointer.x * 0.14 + Math.sin(t * 0.25) * 0.12,
        delta * 3
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -state.pointer.y * 0.08,
        delta * 3
      );
    }

    // Damped spring settling from tilted (0.28 rad) to level (0)
    const damped =
      p >= 0.92
        ? 0
        : (1 - p) * 0.26 * Math.cos(p * Math.PI * 3.5);
    const idleSway = reducedMotion ? 0 : Math.sin(t * 0.85) * 0.012;
    const targetTilt = damped + idleSway;

    if (beamRef.current) {
      beamRef.current.rotation.z = THREE.MathUtils.lerp(
        beamRef.current.rotation.z,
        targetTilt,
        delta * 6
      );
    }

    if (leftPanRef.current && rightPanRef.current && beamRef.current) {
      leftPanRef.current.rotation.z = -beamRef.current.rotation.z;
      rightPanRef.current.rotation.z = -beamRef.current.rotation.z;

      const leftLift = hoveredPan === 'left' ? 0.14 : 0;
      const rightLift = hoveredPan === 'right' ? 0.14 : 0;
      leftPanRef.current.position.y = THREE.MathUtils.lerp(
        leftPanRef.current.position.y,
        -1.05 + leftLift,
        delta * 8
      );
      rightPanRef.current.position.y = THREE.MathUtils.lerp(
        rightPanRef.current.position.y,
        -1.05 + rightLift,
        delta * 8
      );
    }

    const isNowSettled = p >= 0.88;
    if (isNowSettled !== settledRef.current) {
      settledRef.current = isNowSettled;
      onSettledChange(isNowSettled);
    }
  });

  // 3 thin chains per pan connecting [0, 1.05, 0] (beam end) to [cx, 0.02, cz] (bowl rim)
  const chainData = [
    [0, 0.45],
    [-0.39, -0.22],
    [0.39, -0.22],
  ].map(([cx, cz]) => {
    const start = new THREE.Vector3(0, 1.05, 0);
    const end = new THREE.Vector3(cx, 0.02, cz);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    const len = start.distanceTo(end);
    const dir = end.clone().sub(start).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    return { mid, len, quat };
  });

  return (
    <group ref={rootRef} position={[0, 0.05, 0]} scale={1.08}>
      {/* Stepped Rose-Gold Base */}
      <mesh position={[0, -1.55, 0]}>
        <cylinderGeometry args={[0.82, 0.98, 0.16, 48]} />
        <meshPhysicalMaterial
          color="#C88F9F"
          metalness={0.86}
          roughness={0.18}
          clearcoat={0.8}
        />
      </mesh>
      <mesh position={[0, -1.42, 0]}>
        <cylinderGeometry args={[0.52, 0.68, 0.12, 48]} />
        <meshPhysicalMaterial
          color="#DFB8C2"
          metalness={0.85}
          roughness={0.16}
          clearcoat={0.8}
        />
      </mesh>

      {/* Subtle Glow Ring on Floor */}
      <mesh position={[0, -1.62, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.05, 1.18, 64]} />
        <meshBasicMaterial color="#C88F9F" transparent opacity={0.35} />
      </mesh>

      {/* Central Pillar */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.065, 0.1, 2.55, 32]} />
        <meshPhysicalMaterial
          color="#C88F9F"
          metalness={0.88}
          roughness={0.16}
          clearcoat={0.85}
        />
      </mesh>

      {/* Top Finial */}
      <mesh position={[0, 1.25, 0]}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshPhysicalMaterial
          color="#FAF6F2"
          metalness={0.4}
          roughness={0.12}
          clearcoat={1}
        />
      </mesh>

      {/* Balance Beam */}
      <group ref={beamRef} position={[0, 1.05, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.042, 0.042, 3.4, 24]} />
          <meshPhysicalMaterial
            color="#C88F9F"
            metalness={0.88}
            roughness={0.16}
            clearcoat={0.85}
          />
        </mesh>

        {/* Left Pan (ASSETS) */}
        <group
          ref={leftPanRef}
          position={[-1.6, -1.05, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPan('left');
          }}
          onPointerOut={() => setHoveredPan(null)}
          onClick={(e) => {
            e.stopPropagation();
            setHoveredPan((prev) => (prev === 'left' ? null : 'left'));
          }}
        >
          {/* 3 Chains */}
          {chainData.map((c, idx) => (
            <mesh key={idx} position={c.mid} quaternion={c.quat}>
              <cylinderGeometry args={[0.01, 0.01, c.len, 8]} />
              <meshStandardMaterial color="#DFB8C2" metalness={0.85} roughness={0.2} />
            </mesh>
          ))}

          {/* Shallow Rose-Gold Bowl */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.62, 0.46, 0.1, 40]} />
            <meshPhysicalMaterial
              color="#DFB8C2"
              metalness={0.86}
              roughness={0.18}
              clearcoat={0.8}
            />
          </mesh>

          {/* ASSETS Block + Gold Coin Stack */}
          <RoundedBox args={[0.42, 0.32, 0.42]} radius={0.04} position={[-0.14, 0.21, 0]}>
            <meshPhysicalMaterial color="#FAF6F2" roughness={0.2} clearcoat={0.6} />
          </RoundedBox>
          {[0.08, 0.16, 0.24].map((y, i) => (
            <mesh key={i} position={[0.24, y, 0.08]}>
              <cylinderGeometry args={[0.14, 0.14, 0.06, 24]} />
              <meshStandardMaterial color="#E8D5C5" metalness={0.9} roughness={0.18} />
            </mesh>
          ))}
          <Html center position={[-0.14, 0.5, 0]} style={{ pointerEvents: 'none' }}>
            <span className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#513843] bg-[#FFF9F7]/90 px-2 py-0.5 rounded-full border border-[#EFD9DE]">
              Assets
            </span>
          </Html>
        </group>

        {/* Right Pan (LIABILITIES) */}
        <group
          ref={rightPanRef}
          position={[1.6, -1.05, 0]}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHoveredPan('right');
          }}
          onPointerOut={() => setHoveredPan(null)}
          onClick={(e) => {
            e.stopPropagation();
            setHoveredPan((prev) => (prev === 'right' ? null : 'right'));
          }}
        >
          {chainData.map((c, idx) => (
            <mesh key={idx} position={c.mid} quaternion={c.quat}>
              <cylinderGeometry args={[0.01, 0.01, c.len, 8]} />
              <meshStandardMaterial color="#DFB8C2" metalness={0.85} roughness={0.2} />
            </mesh>
          ))}

          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.62, 0.46, 0.1, 40]} />
            <meshPhysicalMaterial
              color="#DFB8C2"
              metalness={0.86}
              roughness={0.18}
              clearcoat={0.8}
            />
          </mesh>

          {/* LIABILITIES Block + Mini Ledger Page */}
          <RoundedBox args={[0.42, 0.32, 0.42]} radius={0.04} position={[0.14, 0.21, 0]}>
            <meshPhysicalMaterial color="#C88F9F" metalness={0.65} roughness={0.22} clearcoat={0.6} />
          </RoundedBox>
          <RoundedBox args={[0.3, 0.04, 0.38]} radius={0.01} position={[-0.22, 0.08, 0.05]}>
            <meshStandardMaterial color="#FFF9F7" roughness={0.4} />
          </RoundedBox>
          <Html center position={[0.14, 0.5, 0]} style={{ pointerEvents: 'none' }}>
            <span className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#513843] bg-[#FFF9F7]/90 px-2 py-0.5 rounded-full border border-[#EFD9DE]">
              Liabilities
            </span>
          </Html>
        </group>
      </group>
    </group>
  );
};

const CountUpGPA: React.FC<{ active: boolean }> = ({ active }) => {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const timer = setInterval(() => {
      start += 0.35;
      if (start >= 9.4) {
        setVal(9.4);
        clearInterval(timer);
      } else {
        setVal(Number(start.toFixed(1)));
      }
    }, 28);
    return () => clearInterval(timer);
  }, [active]);
  return <span>{val.toFixed(1)}/10</span>;
};

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [settled, setSettled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      progressRef.current = 1;
      setSettled(true);
      return;
    }

    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        end: 'center 45%',
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress;
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-16 md:py-24 px-6 md:px-12 lg:px-16 overflow-hidden"
    >
      {/* Faint Ledger-Grid Texture & Soft Radial Rose Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #EFD9DE 1px, transparent 1px), linear-gradient(to bottom, #EFD9DE 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#C88F9F]/15 blur-[100px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top-Left Heading */}
        <div className="mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#95727F]">
            About Me
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#513843] mt-2">
            Beyond the <span className="italic text-[#C88F9F]">Numbers.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Scale on Top on Mobile, Centre/Right on Desktop */}
          <div className="order-1 lg:order-2 lg:col-span-7 relative">
            <div
              aria-label="Interactive 3D rose-gold balance scale"
              className="w-full h-[380px] sm:h-[460px] lg:h-[520px] relative"
            >
              <Canvas
                dpr={[1, 1.75]}
                camera={{ position: [0, 0.25, 7.6], fov: 38 }}
                gl={{ alpha: true }}
              >
                <ambientLight intensity={1.15} color="#FAF6F2" />
                <directionalLight position={[5, 8, 5]} intensity={1.7} color="#FAF6F2" />
                <pointLight position={[-4, 3, -3]} intensity={0.9} color="#C88F9F" />
                <Environment preset="studio" />
                <PolishedBalanceScale
                  progressRef={progressRef}
                  reducedMotion={reducedMotion}
                  onSettledChange={setSettled}
                />
                <ContactShadows
                  position={[0, -2.05, 0]}
                  opacity={0.28}
                  scale={8}
                  blur={2.4}
                  color="#49343F"
                />
              </Canvas>

              {/* "Balanced ✓" Pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: settled ? 1 : 0, scale: settled ? 1 : 0.9 }}
                transition={{ duration: 0.4 }}
                className="mt-2 mx-auto w-fit px-4 py-1 rounded-full bg-[#FFF9F7]/90 border border-[#C88F9F] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#513843] shadow-sm pointer-events-none"
              >
                Balanced ✓
              </motion.div>
            </div>
          </div>

          {/* Left Column: Clean Point-Wise Highlights + Floating Stats */}
          <div className="order-2 lg:order-1 lg:col-span-5 space-y-7">
            <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#513843] leading-snug">
              Turning financial data into{' '}
              <span className="italic text-[#C88F9F]">clarity and precision.</span>
            </p>

            <ul className="space-y-3 border-l-2 border-[#EFD9DE] pl-5">
              {[
                'Management Trainee in Finance & Accounts at APPCC.',
                'Hands-on expertise in Accounts Payable & SAP processing.',
                'Skilled in financial analysis & balance sheet review.',
                'Focused on working capital & financial reporting.',
              ].map((point, i) => (
                <motion.li
                  key={i}
                  initial={reducedMotion ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="text-sm sm:text-base text-[#513843]/90 flex items-start gap-2.5 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C88F9F] mt-2 shrink-0" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>

            {/* Floating Stats Joined with Animated SVG Connector Lines */}
            <div className="pt-4 space-y-6">
              <div className="relative pl-6">
                <svg
                  className="absolute left-0 top-2 w-4 h-12 overflow-visible"
                  viewBox="0 0 16 48"
                  aria-hidden="true"
                >
                  <line
                    x1="2"
                    y1="0"
                    x2="2"
                    y2="48"
                    stroke="#C88F9F"
                    strokeWidth="2"
                    strokeDasharray="48"
                    strokeDashoffset={settled || inView ? 0 : 48}
                    style={{ transition: 'stroke-dashoffset 0.9s ease-out' }}
                  />
                </svg>
                <p className="font-serif text-4xl sm:text-5xl font-semibold text-[#513843]">
                  <CountUpGPA active={inView} />
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C88F9F] mt-1">
                  MBA Finance GPA
                </p>
              </div>

              <div className="relative pl-6">
                <svg
                  className="absolute left-0 top-2 w-4 h-12 overflow-visible"
                  viewBox="0 0 16 48"
                  aria-hidden="true"
                >
                  <line
                    x1="2"
                    y1="0"
                    x2="2"
                    y2="48"
                    stroke="#C88F9F"
                    strokeWidth="2"
                    strokeDasharray="48"
                    strokeDashoffset={settled || inView ? 0 : 48}
                    style={{ transition: 'stroke-dashoffset 1.1s ease-out' }}
                  />
                </svg>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#513843]">
                  AP Processing &amp; Reporting
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#95727F] mt-1">
                  SAP FICO / Accounts Payable
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
