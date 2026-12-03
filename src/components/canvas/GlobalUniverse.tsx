import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Float,
  Sparkles,
  Environment,
  AdaptiveDpr,
  PerformanceMonitor,
} from '@react-three/drei';
import * as THREE from 'three';

interface MouseState {
  x: number;
  y: number;
}

const CameraRig: React.FC<{ mouse: React.MutableRefObject<MouseState> }> = ({ mouse }) => {
  const { camera } = useThree();
  const scrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRef.current = window.scrollY / maxScroll;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((_, delta) => {
    const s = scrollRef.current;
    const targetX = mouse.current.x * 0.55 + Math.sin(s * Math.PI * 2) * 0.8;
    const targetY = -s * 14 + mouse.current.y * 0.35;
    const targetZ = 9 - Math.sin(s * Math.PI) * 1.5;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, Math.min(1, delta * 3.5));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, Math.min(1, delta * 3.5));
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, Math.min(1, delta * 3.5));
    camera.lookAt(mouse.current.x * 0.2, targetY - 0.3, 0);
  });

  return null;
};

const InstancedFloatingCoins: React.FC<{ count?: number }> = ({ count = 28 }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      x: (Math.sin(i * 12.9898) * 43758.5453 % 1) * 14 - 7,
      y: -(i / count) * 22 + 3,
      z: -2.5 - (i % 5) * 1.1,
      speed: 0.4 + (i % 4) * 0.18,
      rotSpeed: 0.5 + (i % 3) * 0.35,
      scale: 0.12 + (i % 3) * 0.04,
    }));
  }, [count]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    particles.forEach((p, i) => {
      dummy.position.set(
        p.x + Math.sin(t * p.speed + i) * 0.25,
        p.y + Math.cos(t * p.speed * 0.8 + i) * 0.3,
        p.z
      );
      dummy.rotation.set(t * p.rotSpeed, t * p.rotSpeed * 0.7, i);
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <cylinderGeometry args={[1, 1, 0.22, 24]} />
      <meshStandardMaterial color="#DFB5BE" metalness={0.88} roughness={0.2} />
    </instancedMesh>
  );
};

const FloatingRoseGoldOrnaments: React.FC = () => {
  const ornaments = useMemo(
    () => [
      { pos: [-5.4, 1.8, -3.5] as [number, number, number], scale: 0.5, type: 'torus' },
      { pos: [5.6, -3.2, -4.0] as [number, number, number], scale: 0.45, type: 'octa' },
      { pos: [-5.0, -7.2, -3.2] as [number, number, number], scale: 0.55, type: 'torus' },
      { pos: [5.1, -11.4, -3.8] as [number, number, number], scale: 0.48, type: 'octa' },
      { pos: [-5.2, -15.5, -3.4] as [number, number, number], scale: 0.52, type: 'torus' },
    ],
    []
  );

  return (
    <group>
      {ornaments.map((item, idx) => (
        <Float
          key={idx}
          speed={1.2 + idx * 0.15}
          rotationIntensity={0.5}
          floatIntensity={0.8}
          position={item.pos}
        >
          {item.type === 'torus' ? (
            <mesh scale={item.scale}>
              <torusGeometry args={[1, 0.2, 20, 48]} />
              <meshStandardMaterial color="#DFB5BE" metalness={0.85} roughness={0.22} />
            </mesh>
          ) : (
            <mesh scale={item.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshPhysicalMaterial
                color="#FCEBF0"
                transmission={0.72}
                opacity={0.82}
                transparent
                roughness={0.14}
                ior={1.45}
                thickness={0.5}
              />
            </mesh>
          )}
        </Float>
      ))}
    </group>
  );
};

export const GlobalUniverse: React.FC = () => {
  const mouse = useRef<MouseState>({ x: 0, y: 0 });
  const [degraded, setDegraded] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 9], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <PerformanceMonitor onDecline={() => setDegraded(true)} />
        <AdaptiveDpr pixelated />

        <color attach="background" args={['#FFF9F6']} />
        <fog attach="fog" args={['#FFF9F6', 10, 26]} />

        <ambientLight intensity={1.15} color="#FCEBF0" />
        <directionalLight position={[6, 8, 6]} intensity={1.6} color="#FFF9F6" />
        <pointLight position={[-6, -4, 4]} intensity={1.1} color="#F4C8D5" />
        <pointLight position={[5, 2, -2]} intensity={0.9} color="#C9919E" />

        <Environment preset="studio" />

        <CameraRig mouse={mouse} />
        <InstancedFloatingCoins count={degraded ? 14 : 28} />
        <FloatingRoseGoldOrnaments />

        <Sparkles
          count={degraded ? 30 : 65}
          scale={[16, 26, 10]}
          position={[0, -7, -2]}
          size={2.0}
          speed={0.3}
          opacity={0.5}
          color="#C9919E"
        />
      </Canvas>
    </div>
  );
};
