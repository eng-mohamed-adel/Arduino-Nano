import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store';
import { useTranslation } from 'react-i18next';

// Color mapping for 3D materials
const RESISTOR_COLORS: Record<string, string> = {
    black: '#1a1a1a',
    brown: '#593315',
    red: '#ff0000',
    orange: '#ff8800',
    yellow: '#ffff00',
    green: '#00aa00',
    blue: '#0000ff',
    violet: '#8800ff',
    grey: '#888888',
    white: '#ffffff',
    gold: '#ffd700',
    silver: '#c0c0c0'
};

export function ResistorComponent(props: any) {
  const group = useRef<THREE.Group>(null);
  const { resistorBands, resistorBandCount } = useStore();
  const { t } = useTranslation();

  // Rotate slowly
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.005;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const bodyMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#eecfa1', // Beige/Tan color typical for resistors
    roughness: 0.3,
    metalness: 0.1,
    clearcoat: 0.5,
  }), []);

  const wireMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#c0c0c0',
    metalness: 1.0,
    roughness: 0.3,
  }), []);

  return (
    <group ref={group} {...props} dispose={null}>
      {/* Main Body */}
      <mesh rotation={[0, 0, Math.PI/2]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2.5, 32]} />
        <primitive object={bodyMaterial} attach="material" />
      </mesh>
      
      {/* Bulges at ends */}
      <mesh position={[1.25, 0, 0]} rotation={[0, 0, Math.PI/2]}>
         <sphereGeometry args={[0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI/2]} />
         <primitive object={bodyMaterial} attach="material" />
      </mesh>
      <mesh position={[-1.25, 0, 0]} rotation={[0, 0, -Math.PI/2]}>
         <sphereGeometry args={[0.5, 32, 16, 0, Math.PI * 2, 0, Math.PI/2]} />
         <primitive object={bodyMaterial} attach="material" />
      </mesh>

      {/* Wire Leads */}
      <mesh position={[2.5, 0, 0]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.1, 0.1, 2.5, 16]} />
        <primitive object={wireMaterial} attach="material" />
      </mesh>
      <mesh position={[-2.5, 0, 0]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.1, 0.1, 2.5, 16]} />
        <primitive object={wireMaterial} attach="material" />
      </mesh>

      {/* Color Bands */}
      {resistorBands.map((color, index) => {
          // Calculate position based on band count
          let xPos = 0;
          if (resistorBandCount === 4) {
              // 4 bands: 3 close together on left, 1 on right (tolerance)
              if (index === 0) xPos = -0.8;
              if (index === 1) xPos = -0.3;
              if (index === 2) xPos = 0.2;
              if (index === 3) xPos = 0.9; // Tolerance, gap
          } else {
              // 5 bands: 4 close together, 1 on right
              if (index === 0) xPos = -0.9;
              if (index === 1) xPos = -0.5;
              if (index === 2) xPos = -0.1;
              if (index === 3) xPos = 0.3;
              if (index === 4) xPos = 1.0; // Tolerance
          }

          return (
            <mesh key={index} position={[xPos, 0, 0]} rotation={[0, 0, Math.PI/2]}>
                <cylinderGeometry args={[0.51, 0.51, 0.15, 32]} />
                <meshPhysicalMaterial 
                    color={RESISTOR_COLORS[color] || '#000'} 
                    roughness={0.2}
                    metalness={color === 'gold' || color === 'silver' ? 0.8 : 0.1}
                />
            </mesh>
          );
      })}

    </group>
  );
}
