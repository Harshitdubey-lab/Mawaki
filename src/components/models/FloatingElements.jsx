import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial, Float } from '@react-three/drei';

const FloatingElements = () => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.2;
      groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[0, 0, 0]}>
          <Icosahedron args={[1.5, 2]}>
            <MeshDistortMaterial
              color="#fbbf24"
              emissive="#d97706"
              emissiveIntensity={1}
              distort={0.4}
              speed={1.5}
              roughness={0.2}
              metalness={0.8}
            />
          </Icosahedron>
        </mesh>
      </Float>
      
      {/* Orbiting smaller elements */}
      {[...Array(8)].map((_, i) => (
        <Float key={i} speed={3 + Math.random()} rotationIntensity={2} floatIntensity={2}>
          <mesh 
            position={[
              Math.sin((i / 8) * Math.PI * 2) * 3, 
              (Math.random() - 0.5) * 2, 
              Math.cos((i / 8) * Math.PI * 2) * 3
            ]}
          >
            <sphereGeometry args={[0.1 + Math.random() * 0.1, 16, 16]} />
            <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={2} />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

export default FloatingElements;
