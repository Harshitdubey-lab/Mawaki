import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const StylizedGlass = () => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t / 4) * 0.5;
      groupRef.current.rotation.z = Math.sin(t / 3) * 0.1;
      
      // subtle mouse reaction
      const mouseX = (state.pointer.x * Math.PI) / 10;
      const mouseY = (state.pointer.y * Math.PI) / 10;
      
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, mouseY, 0.1);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX, 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={groupRef} scale={[1.2, 1.2, 1.2]}>
        {/* Glass Bowl */}
        <mesh position={[0, 1.5, 0]}>
          <coneGeometry args={[1.5, 2, 32, 1, true]} />
          <meshPhysicalMaterial 
            color="#fff" 
            transmission={0.9} 
            opacity={1} 
            metalness={0.1} 
            roughness={0.1} 
            ior={1.5} 
            thickness={0.5}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Liquid / Glowing Element inside */}
        <mesh position={[0, 1.2, 0]}>
          <coneGeometry args={[1.3, 1.6, 32]} />
          <MeshDistortMaterial 
            color="#fbbf24" 
            emissive="#d97706"
            emissiveIntensity={2}
            distort={0.3} 
            speed={2} 
            roughness={0.2}
          />
        </mesh>

        {/* Stem */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 3, 16]} />
          <meshPhysicalMaterial 
            color="#fff" 
            transmission={0.9} 
            opacity={1} 
            metalness={0.1} 
            roughness={0.1} 
            ior={1.5}
          />
        </mesh>

        {/* Base */}
        <mesh position={[0, -2, 0]}>
          <cylinderGeometry args={[1.2, 1.2, 0.1, 32]} />
          <meshPhysicalMaterial 
            color="#fff" 
            transmission={0.9} 
            opacity={1} 
            metalness={0.1} 
            roughness={0.1} 
            ior={1.5}
          />
        </mesh>
        
        {/* Ambient floating embers */}
        {[...Array(5)].map((_, i) => (
          <mesh 
            key={i} 
            position={[
              (Math.random() - 0.5) * 4, 
              (Math.random() - 0.5) * 4, 
              (Math.random() - 0.5) * 4
            ]}
          >
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#f59e0b" />
          </mesh>
        ))}
      </group>
    </Float>
  );
};

export default StylizedGlass;
