import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, ContactShadows, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const BooksAndCapMesh: React.FC = () => {
  const capRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (capRef.current) {
      capRef.current.rotation.y = state.clock.elapsedTime * 0.35;
    }
  });

  return (
    <group position={[0, -0.45, 0]}>
      <RoundedBox args={[2.0, 0.3, 1.4]} radius={0.04} position={[0, 0, 0]} rotation={[0, 0.1, 0]}>
        <meshStandardMaterial color="#C88F9F" metalness={0.5} roughness={0.32} />
      </RoundedBox>
      <RoundedBox args={[1.8, 0.26, 1.3]} radius={0.04} position={[0.04, 0.28, 0]} rotation={[0, -0.14, 0]}>
        <meshStandardMaterial color="#FFF9F7" roughness={0.4} />
      </RoundedBox>
      <RoundedBox args={[1.6, 0.24, 1.15]} radius={0.04} position={[-0.03, 0.54, 0]} rotation={[0, 0.06, 0]}>
        <meshStandardMaterial color="#DFB8C2" metalness={0.65} roughness={0.28} />
      </RoundedBox>

      <group ref={capRef} position={[0, 0.96, 0]}>
        <mesh position={[0, -0.09, 0]}>
          <cylinderGeometry args={[0.48, 0.52, 0.25, 24]} />
          <meshStandardMaterial color="#513843" roughness={0.45} />
        </mesh>
        <RoundedBox args={[1.38, 0.05, 1.38]} radius={0.02} position={[0, 0.06, 0]}>
          <meshStandardMaterial color="#513843" roughness={0.4} />
        </RoundedBox>
        <mesh position={[0.52, -0.07, 0.52]}>
          <cylinderGeometry args={[0.022, 0.035, 0.32, 12]} />
          <meshStandardMaterial color="#C88F9F" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
};

const EDUCATION_ITEMS = [
  {
    institution: 'SRM IST Chennai',
    degree: 'Master of Business Administration — Finance',
    period: '2024–2026',
    gpa: '9.4/10',
    featured: true,
  },
  {
    institution: 'SUN International Institute of Tourism and Management',
    degree: 'Bachelor of Business Administration',
    period: '2020–2023',
    gpa: 'GPA: 7.84/10',
    featured: false,
  },
  {
    institution: 'Oxford Home Study Centre',
    degree: 'Short Course — Interior Design',
    period: 'September 2023 – December 2023',
    gpa: 'Additional Learning',
    featured: false,
  },
];

export const EducationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-60px' });
  const [activeIdx, setActiveIdx] = useState(0);

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = inView ? circumference * (1 - 0.94) : circumference;

  return (
    <section ref={sectionRef} id="education" className="relative py-12 md:py-16 px-6 md:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 pb-6 border-b border-[#EFD9DE]">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#95727F]">
              Education
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#513843] mt-1">
              The <span className="italic text-[#C88F9F]">Foundation.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm text-[#95727F]">
              Academic rigor in corporate finance, business administration, and design thinking.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: 3D Graduation / Books Visual */}
          <div
            aria-label="3D stack of academic books topped with a graduation cap"
            className="lg:col-span-5 h-[280px] sm:h-[340px]"
          >
            <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.6, 4.7], fov: 40 }} gl={{ alpha: true }}>
              <ambientLight intensity={1.15} color="#FFF9F7" />
              <directionalLight position={[4, 6, 4]} intensity={1.5} color="#FFF9F7" />
              <Environment preset="studio" />
              <BooksAndCapMesh />
              <ContactShadows position={[0, -0.85, 0]} opacity={0.22} scale={6} blur={2.2} color="#513843" />
            </Canvas>
          </div>

          {/* Right: Box-free Editorial Academic Ledger */}
          <div className="lg:col-span-7 divide-y divide-[#EFD9DE] border-y border-[#EFD9DE]">
            {EDUCATION_ITEMS.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <motion.div
                  key={item.institution}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`py-6 px-4 transition-colors cursor-pointer ${
                    isActive ? 'bg-[#F6E5E9]/35 border-l-4 border-l-[#C88F9F]' : 'hover:bg-[#F6E5E9]/20'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C88F9F]">
                        {item.period}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#513843] mt-1">
                        {item.institution}
                      </h3>
                      <p className="text-sm sm:text-base text-[#95727F] mt-1">{item.degree}</p>
                    </div>

                    {item.featured ? (
                      <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 84 84">
                          <circle cx="42" cy="42" r={radius} fill="none" stroke="#EFD9DE" strokeWidth="6" />
                          <circle
                            cx="42"
                            cy="42"
                            r={radius}
                            fill="none"
                            stroke="#C88F9F"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={dashOffset}
                            style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)' }}
                          />
                        </svg>
                        <div className="absolute text-center">
                          <span className="font-serif text-lg font-bold text-[#513843]">9.4</span>
                          <span className="block text-[9px] uppercase text-[#95727F] font-semibold">
                            /10 GPA
                          </span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#513843] border-b border-[#C88F9F] pb-0.5 shrink-0 self-start sm:self-center">
                        {item.gpa}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
