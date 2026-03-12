import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

export function StarField(props: any) {
  const ref = useRef<THREE.Points>(null);
  
  // Generate random stars
  const [sphere] = React.useState(() => {
    const positions = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      const r = 20 + Math.random() * 30; // Radius between 20 and 50
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 20;
      ref.current.rotation.y -= delta / 30;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
        <PointMaterial
          transparent
          color="#ffffff"
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export function FloatingParticles() {
    const ref = useRef<THREE.Group>(null);
    useFrame(({ clock }) => {
        if (ref.current) {
            ref.current.rotation.y = clock.getElapsedTime() * 0.05;
        }
    });

    return (
        <group ref={ref}>
            {Array.from({ length: 20 }).map((_, i) => (
                <mesh key={i} position={[
                    (Math.random() - 0.5) * 10,
                    (Math.random() - 0.5) * 10,
                    (Math.random() - 0.5) * 10
                ]}>
                    <sphereGeometry args={[0.02, 8, 8]} />
                    <meshBasicMaterial color={Math.random() > 0.5 ? "#00f3ff" : "#7e22ce"} />
                </mesh>
            ))}
            <SpaceDrone />
        </group>
    )
}

function SpaceDrone() {
  const group = useRef<THREE.Group>(null);
  
  useFrame(({ clock }) => {
    if (group.current) {
      const t = clock.getElapsedTime();
      // Orbit movement
      group.current.position.x = Math.sin(t * 0.5) * 3;
      group.current.position.z = Math.cos(t * 0.5) * 3;
      group.current.position.y = Math.sin(t) * 0.5 + 1;
      group.current.rotation.y = t * 0.5 + Math.PI;
    }
  });

  return (
    <group ref={group}>
      {/* Body */}
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#ffffff" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Eye */}
      <mesh position={[0, 0, 0.15]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#00f3ff" emissive="#00f3ff" emissiveIntensity={2} />
      </mesh>
      {/* Wings/Propellers */}
      <mesh position={[0.2, 0, 0]} rotation={[0, 0, 0.5]}>
        <boxGeometry args={[0.3, 0.02, 0.1]} />
        <meshStandardMaterial color="#555" />
      </mesh>
      <mesh position={[-0.2, 0, 0]} rotation={[0, 0, -0.5]}>
        <boxGeometry args={[0.3, 0.02, 0.1]} />
        <meshStandardMaterial color="#555" />
      </mesh>
    </group>
  );
}
