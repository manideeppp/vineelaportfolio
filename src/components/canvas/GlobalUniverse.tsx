import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Environment } from '@react-three/drei';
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
    // 4D scroll-controlled camera journey + mouse parallax
    const targetX = mouse.current.x * 0.65 + Math.sin(s * Math.PI * 2) * 0.9;
    const targetY = -s * 14 + mouse.current.y * 0.45;
    const targetZ = 9 - Math.sin(s * Math.PI) * 1.8;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, Math.min(1, delta * 3.5));
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, Math.min(1, delta * 3.5));
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, Math.min(1, delta * 3.5));
    camera.lookAt(mouse.current.x * 0.25, targetY - 0.3, 0);
  });

  return null;
};

const FloatingRoseGoldOrnaments: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  const ornaments = useMemo(() => {
    return [
      { pos: [-5.2, 1.8, -3.5] as [number, number, number], scale: 0.55, type: 'torus' },
      { pos: [5.4, -2.5, -4.0] as [number, number, number], scale: 0.48, type: 'octa' },
      { pos: [-4.8, -6.2, -3.0] as [number, number, number], scale: 0.62, type: 'torus' },
      { pos: [4.9, -9.8, -3.8] as [number, number, number], scale: 0.52, type: 'octa' },
      { pos: [-5.0, -13.5, -3.2] as [number, number, number], scale: 0.58, type: 'torus' },
      { pos: [5.1, -17.0, -4.2] as [number, number, number], scale: 0.45, type: 'octa' },
    ];
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {ornaments.map((item, idx) => (
        <Float
          key={idx}
          speed={1.2 + idx * 0.15}
          rotationIntensity={0.6}
          floatIntensity={0.9}
          position={item.pos}
        >
          {item.type === 'torus' ? (
            <mesh scale={item.scale}>
              <torusGeometry args={[1, 0.22, 24, 64]} />
              <meshStandardMaterial
                color="#DFB5BE"
                metalness={0.85}
                roughness={0.22}
              />
            </mesh>
          ) : (
            <mesh scale={item.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshPhysicalMaterial
                color="#FCEBF0"
                transmission={0.75}
                opacity={0.85}
                transparent
                roughness={0.12}
                ior={1.45}
                thickness={0.6}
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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 9], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#FFF9F6']} />
        <fog attach="fog" args={['#FFF9F6', 10, 26]} />

        <ambientLight intensity={1.1} color="#FCEBF0" />
        <directionalLight position={[6, 8, 6]} intensity={1.6} color="#FFF9F6" />
        <pointLight position={[-6, -4, 4]} intensity={1.2} color="#F4C8D5" />
        <pointLight position={[5, 2, -2]} intensity={0.9} color="#C9919E" />

        <Environment preset="studio" />

        <CameraRig mouse={mouse} />
        <FloatingRoseGoldOrnaments />

        <Sparkles
          count={80}
          scale={[16, 26, 10]}
          position={[0, -7, -2]}
          size={2.2}
          speed={0.35}
          opacity={0.55}
          color="#C9919E"
        />
      </Canvas>
    </div>
  );
};
