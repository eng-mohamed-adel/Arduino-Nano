import React, { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Text, RoundedBox, Line, Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store';
import { useTranslation } from 'react-i18next';
import { playSound } from '../../utils/sound';
import { ArduinoNano } from './ArduinoNano';

export function Breadboard(props: any) {
  const group = useRef<THREE.Group>(null);
  const { setSelectedComponent, selectedComponent, isCircuitBuilt } = useStore();
  const [hovered, setHovered] = useState<string | null>(null);
  const { i18n, t } = useTranslation();

  const handlePointerOver = (e: any, name: string) => {
    e.stopPropagation();
    setHovered(name);
    document.body.style.cursor = 'pointer';
    playSound('hover');
  };

  const handlePointerOut = (e: any) => {
    e.stopPropagation();
    setHovered(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: any, name: string) => {
    e.stopPropagation();
    setSelectedComponent(name === selectedComponent ? null : name);
    playSound('click');
  };

  const getColor = (name: string, baseColor: string) => {
    if (selectedComponent === name) return '#00f3ff'; // Neon Cyan
    if (hovered === name) return '#ff6b00'; // Orange
    return baseColor;
  };

  // Plastic Material with realistic properties
  const plasticMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: 0xf5f5f5,
    roughness: 0.4,
    metalness: 0.1,
    clearcoat: 0.1,
    clearcoatRoughness: 0.4,
    reflectivity: 0.5,
  }), []);

  return (
    <group ref={group} {...props} dispose={null}>
      {/* Studio Lighting for Breadboard */}
      <pointLight position={[2, 3, 2]} intensity={0.5} color="#ffffff" distance={10} />
      <pointLight position={[-2, 2, -2]} intensity={0.3} color="#ffffff" distance={10} />

      {/* Main Body - Split into two main blocks for the center gap */}
      <group>
        {/* Top Block (Rows A-E) */}
        <RoundedBox args={[5.8, 0.15, 1.6]} radius={0.05} smoothness={4} position={[0, 0, -1.05]} castShadow receiveShadow>
           <primitive object={plasticMaterial} attach="material" />
        </RoundedBox>
        
        {/* Bottom Block (Rows F-J) */}
        <RoundedBox args={[5.8, 0.15, 1.6]} radius={0.05} smoothness={4} position={[0, 0, 1.05]} castShadow receiveShadow>
           <primitive object={plasticMaterial} attach="material" />
        </RoundedBox>

        {/* Center Channel Base */}
        <mesh position={[0, -0.05, 0]}>
            <boxGeometry args={[5.8, 0.05, 0.5]} />
            <meshPhysicalMaterial color="#e0e0e0" roughness={0.8} />
        </mesh>
      </group>

      {/* Power Rails (Left & Right) */}
      {/* Left Rail */}
      <group position={[0, 0, -2.1]}>
         <RoundedBox args={[5.8, 0.15, 0.4]} radius={0.05} smoothness={4} castShadow receiveShadow>
            <primitive object={plasticMaterial} attach="material" />
         </RoundedBox>
         {/* Paint Lines */}
         <mesh position={[0, 0.08, -0.1]} rotation={[-Math.PI/2, 0, 0]}>
            <planeGeometry args={[5.4, 0.02]} />
            <meshBasicMaterial color="#ff0000" />
         </mesh>
         <mesh position={[0, 0.08, 0.1]} rotation={[-Math.PI/2, 0, 0]}>
            <planeGeometry args={[5.4, 0.02]} />
            <meshBasicMaterial color="#0000ff" />
         </mesh>
         {/* Interaction Zone */}
         <mesh 
            visible={false}
            onClick={(e) => handleClick(e, 'power_rails')}
            onPointerOver={(e) => handlePointerOver(e, 'power_rails')}
            onPointerOut={handlePointerOut}
         >
             <boxGeometry args={[5.8, 0.2, 0.5]} />
         </mesh>
         {hovered === 'power_rails' && (
             <mesh position={[0, 0.08, 0]} rotation={[-Math.PI/2, 0, 0]}>
                 <planeGeometry args={[5.8, 0.4]} />
                 <meshBasicMaterial color="#ff6b00" transparent opacity={0.2} />
             </mesh>
         )}
      </group>

      {/* Right Rail */}
      <group position={[0, 0, 2.1]}>
         <RoundedBox args={[5.8, 0.15, 0.4]} radius={0.05} smoothness={4} castShadow receiveShadow>
            <primitive object={plasticMaterial} attach="material" />
         </RoundedBox>
         {/* Paint Lines */}
         <mesh position={[0, 0.08, -0.1]} rotation={[-Math.PI/2, 0, 0]}>
            <planeGeometry args={[5.4, 0.02]} />
            <meshBasicMaterial color="#ff0000" />
         </mesh>
         <mesh position={[0, 0.08, 0.1]} rotation={[-Math.PI/2, 0, 0]}>
            <planeGeometry args={[5.4, 0.02]} />
            <meshBasicMaterial color="#0000ff" />
         </mesh>
         {/* Interaction Zone */}
         <mesh 
            visible={false}
            onClick={(e) => handleClick(e, 'power_rails')}
            onPointerOver={(e) => handlePointerOver(e, 'power_rails')}
            onPointerOut={handlePointerOut}
         >
             <boxGeometry args={[5.8, 0.2, 0.5]} />
         </mesh>
         {hovered === 'power_rails' && (
             <mesh position={[0, 0.08, 0]} rotation={[-Math.PI/2, 0, 0]}>
                 <planeGeometry args={[5.8, 0.4]} />
                 <meshBasicMaterial color="#ff6b00" transparent opacity={0.2} />
             </mesh>
         )}
      </group>

      {/* Interaction Zones for Main Strips */}
      <mesh 
        position={[0, 0.08, -1.05]} 
        visible={false}
        onClick={(e) => handleClick(e, 'terminal_strips')}
        onPointerOver={(e) => handlePointerOver(e, 'terminal_strips')}
        onPointerOut={handlePointerOut}
      >
         <boxGeometry args={[5.8, 0.2, 1.6]} />
      </mesh>
      {hovered === 'terminal_strips' && (
         <mesh position={[0, 0.08, -1.05]} rotation={[-Math.PI/2, 0, 0]}>
             <planeGeometry args={[5.8, 1.6]} />
             <meshBasicMaterial color="#ff6b00" transparent opacity={0.1} />
         </mesh>
      )}

      <mesh 
        position={[0, 0.08, 1.05]} 
        visible={false}
        onClick={(e) => handleClick(e, 'terminal_strips')}
        onPointerOver={(e) => handlePointerOver(e, 'terminal_strips')}
        onPointerOut={handlePointerOut}
      >
         <boxGeometry args={[5.8, 0.2, 1.6]} />
      </mesh>
      {hovered === 'terminal_strips' && (
         <mesh position={[0, 0.08, 1.05]} rotation={[-Math.PI/2, 0, 0]}>
             <planeGeometry args={[5.8, 1.6]} />
             <meshBasicMaterial color="#ff6b00" transparent opacity={0.1} />
         </mesh>
      )}

      {/* Center Gap Interaction */}
      <mesh 
        position={[0, 0, 0]}
        visible={false}
        onClick={(e) => handleClick(e, 'center_gap')}
        onPointerOver={(e) => handlePointerOver(e, 'center_gap')}
        onPointerOut={handlePointerOut}
      >
         <boxGeometry args={[5.8, 0.2, 0.3]} />
      </mesh>
      {hovered === 'center_gap' && (
         <mesh position={[0, 0.01, 0]} rotation={[-Math.PI/2, 0, 0]}>
             <planeGeometry args={[5.8, 0.3]} />
             <meshBasicMaterial color="#ff6b00" transparent opacity={0.2} />
         </mesh>
      )}

      {/* Holes */}
      <BreadboardHoles />
      
      {/* Labels */}
      <BreadboardLabels />

      {/* Interactive Demo Circuit */}
      {isCircuitBuilt && <DemoCircuit />}

      {/* Hover Label */}
      {hovered && (
        <Html position={[0, 2, 0]} center>
          <div className="bg-black/80 border border-cyan-400 text-cyan-400 px-2 py-1 rounded text-sm font-mono whitespace-nowrap backdrop-blur-sm">
             {t(`breadboard.parts.${hovered}`)}
          </div>
        </Html>
      )}
    </group>
  );
}

function BreadboardHoles() {
  // Generate hole positions
  const holes = useMemo(() => {
    const temp = [];
    const pitch = 0.17; // Distance between holes
    const startX = -2.5; // Starting X position

    // Main Terminal Strips (30 columns x 5 rows x 2 sides)
    for (let col = 0; col < 30; col++) {
      const x = startX + col * pitch;
      
      // Top side (Rows A-E)
      for (let row = 0; row < 5; row++) {
        const z = -1.5 + row * pitch;
        temp.push({ pos: [x, 0.076, z], type: 'terminal' });
      }

      // Bottom side (Rows F-J)
      for (let row = 0; row < 5; row++) {
        const z = 0.7 + row * pitch;
        temp.push({ pos: [x, 0.076, z], type: 'terminal' });
      }
    }

    // Power Rails (Left & Right)
    // 25 pairs of holes usually
    for (let col = 0; col < 25; col++) {
       // Distribute them to match the length roughly, often grouped in 5s
       // Simplified: just uniform for visual
       const x = startX + 0.2 + col * pitch; 
       
       // Top Rail
       temp.push({ pos: [x, 0.076, -2.05], type: 'power' }); // +
       temp.push({ pos: [x, 0.076, -2.25], type: 'power' }); // -

       // Bottom Rail
       temp.push({ pos: [x, 0.076, 2.05], type: 'power' }); // -
       temp.push({ pos: [x, 0.076, 2.25], type: 'power' }); // +
    }

    return temp;
  }, []);

  return (
    <Instances range={holes.length}>
      <boxGeometry args={[0.1, 0.05, 0.1]} /> {/* Placeholder geometry, replaced by cylinder below */}
      <cylinderGeometry args={[0.05, 0.05, 0.05, 8]} />
      <meshPhysicalMaterial color="#1a1a1a" roughness={0.8} metalness={0.5} />
      
      {holes.map((data, i) => (
        <Instance key={i} position={data.pos as any} />
      ))}
    </Instances>
  );
}

function BreadboardLabels() {
    const labels = [];
    const pitch = 0.17;
    const startX = -2.5;

    // Numbers 1, 5, 10, 15, 20, 25, 30
    for(let i = 1; i <= 30; i++) {
        if (i === 1 || i % 5 === 0) {
            const x = startX + (i-1) * pitch;
            labels.push(
                <Text 
                    key={`num-${i}`} 
                    position={[x, 0.08, -0.4]} 
                    rotation={[-Math.PI/2, 0, 0]} 
                    fontSize={0.08} 
                    color="#888"
                >
                    {i}
                </Text>
            );
            labels.push(
                <Text 
                    key={`num-b-${i}`} 
                    position={[x, 0.08, 0.4]} 
                    rotation={[-Math.PI/2, 0, 0]} 
                    fontSize={0.08} 
                    color="#888"
                >
                    {i}
                </Text>
            );
        }
    }

    // Letters A-E, F-J
    const lettersTop = ['A', 'B', 'C', 'D', 'E'];
    const lettersBottom = ['F', 'G', 'H', 'I', 'J'];

    return (
        <group>
            {labels}
            {/* We can add letters if needed, but numbers are usually sufficient for orientation in this scale */}
        </group>
    )
}

function DemoCircuit() {
    // Arduino Nano placed on the board
    // LED and Resistor connected
    // Wires
    
    return (
        <group>
            {/* Arduino Nano bridging the gap */}
            <group position={[-1.0, 0.15, 0]} rotation={[0, 0, 0]}>
                <ArduinoNano scale={0.8} />
            </group>

            {/* LED */}
            <group position={[1.0, 0.2, 0.5]}>
                {/* Bulb */}
                <mesh position={[0, 0.2, 0]}>
                    <sphereGeometry args={[0.15, 16, 16]} />
                    <meshPhysicalMaterial color="red" emissive="red" emissiveIntensity={2} transmission={0.6} thickness={0.2} roughness={0.1} />
                </mesh>
                {/* Legs */}
                <mesh position={[-0.05, 0, 0]}>
                    <cylinderGeometry args={[0.01, 0.01, 0.4]} />
                    <meshPhysicalMaterial color="silver" metalness={1.0} roughness={0.2} />
                </mesh>
                <mesh position={[0.05, 0, 0]}>
                    <cylinderGeometry args={[0.01, 0.01, 0.4]} />
                    <meshPhysicalMaterial color="silver" metalness={1.0} roughness={0.2} />
                </mesh>
            </group>

            {/* Resistor */}
            <group position={[0.5, 0.15, 0.5]} rotation={[0, 0, Math.PI/2]}>
                <mesh>
                    <cylinderGeometry args={[0.05, 0.05, 0.3]} />
                    <meshPhysicalMaterial color="#eecfa1" roughness={0.3} />
                </mesh>
                {/* Bands */}
                <mesh position={[0, 0.05, 0]}>
                    <cylinderGeometry args={[0.055, 0.055, 0.02]} />
                    <meshPhysicalMaterial color="brown" roughness={0.3} />
                </mesh>
                <mesh position={[0, 0, 0]}>
                    <cylinderGeometry args={[0.055, 0.055, 0.02]} />
                    <meshPhysicalMaterial color="black" roughness={0.3} />
                </mesh>
                <mesh position={[0, -0.05, 0]}>
                    <cylinderGeometry args={[0.055, 0.055, 0.02]} />
                    <meshPhysicalMaterial color="red" roughness={0.3} />
                </mesh>
                 {/* Legs */}
                <mesh position={[0, 0.25, 0]}>
                    <cylinderGeometry args={[0.01, 0.01, 0.2]} />
                    <meshPhysicalMaterial color="silver" metalness={1.0} roughness={0.2} />
                </mesh>
                <mesh position={[0, -0.25, 0]}>
                    <cylinderGeometry args={[0.01, 0.01, 0.2]} />
                    <meshPhysicalMaterial color="silver" metalness={1.0} roughness={0.2} />
                </mesh>
            </group>

            {/* Wires */}
            <Wire start={[-0.2, 0.1, 0.8]} end={[0.3, 0.1, 0.5]} color="green" /> {/* Pin to Resistor */}
            <Wire start={[1.0, 0.1, 0.5]} end={[1.0, 0.1, -2.1]} color="black" /> {/* LED to GND */}
            <Wire start={[-0.2, 0.1, -0.8]} end={[1.0, 0.1, -2.1]} color="black" /> {/* Nano GND to Rail */}
        </group>
    )
}

function Wire({ start, end, color }: { start: number[], end: number[], color: string }) {
    const points = [];
    const p1 = new THREE.Vector3(...start);
    const p2 = new THREE.Vector3(...end);
    
    // Simple arch
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    mid.y += 0.5; // Arch height

    const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
    const pts = curve.getPoints(20);

    return (
        <Line points={pts} color={color} lineWidth={3} />
    )
}