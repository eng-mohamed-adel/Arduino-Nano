import React, { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Cylinder, Sphere, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store';
import { useTranslation } from 'react-i18next';
import { playSound } from '../../utils/sound';

export function LEDComponent(props: any) {
  const group = useRef<THREE.Group>(null);
  const { setSelectedComponent, selectedComponent, ledColor } = useStore();
  const [hovered, setHovered] = useState<string | null>(null);
  const { i18n, t } = useTranslation();

  // Rotate slowly
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y += 0.002;
    }
  });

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

  // Map store colors to hex values
  const colorMap = {
    red: '#ff0000',
    yellow: '#ffff00',
    blue: '#0000ff',
    green: '#00ff00'
  };

  const activeColor = colorMap[ledColor];

  // Materials
  const bulbMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: activeColor,
    emissive: activeColor,
    emissiveIntensity: 0.5,
    transmission: 0.9,
    opacity: 1,
    metalness: 0.1,
    roughness: 0.1,
    thickness: 0.5,
    clearcoat: 1,
  }), [activeColor]);

  const metalMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#c0c0c0',
    metalness: 1.0,
    roughness: 0.2,
  }), []);

  return (
    <group ref={group} {...props} dispose={null}>
      {/* LED Bulb (Epoxy Lens) */}
      <group position={[0, 1.5, 0]}>
        {/* Main Dome */}
        <mesh 
            position={[0, 0.5, 0]}
            onClick={(e) => handleClick(e, 'bulb')}
            onPointerOver={(e) => handlePointerOver(e, 'bulb')}
            onPointerOut={handlePointerOut}
        >
            <sphereGeometry args={[1, 32, 32, 0, Math.PI * 2, 0, Math.PI/2]} />
            <primitive object={bulbMaterial} attach="material" />
        </mesh>
        {/* Cylinder Body */}
        <mesh 
            position={[0, -0.2, 0]}
            onClick={(e) => handleClick(e, 'bulb')}
            onPointerOver={(e) => handlePointerOver(e, 'bulb')}
            onPointerOut={handlePointerOut}
        >
            <cylinderGeometry args={[1, 1, 1.4, 32]} />
            <primitive object={bulbMaterial} attach="material" />
        </mesh>
        {/* Flat Spot (Cathode Indicator) */}
        <mesh position={[0.9, -0.2, 0]} rotation={[0, 0, 0]}>
             <boxGeometry args={[0.2, 1.4, 1.5]} />
             <meshPhysicalMaterial color={activeColor} transmission={0.9} opacity={0} transparent /> 
             {/* This is a boolean subtraction visually simulated by just flattening the cylinder in geometry if we were using CSG, 
                 but for simple threejs, we can just slice the cylinder or add a flat plane. 
                 Let's keep it simple: The cylinder geometry above is fine, we'll just add a visual flat rim at the bottom */}
        </mesh>
        
        {/* Rim at bottom */}
        <mesh position={[0, -0.95, 0]}>
            <cylinderGeometry args={[1.1, 1.1, 0.1, 32]} />
            <primitive object={bulbMaterial} attach="material" />
        </mesh>
      </group>

      {/* Internal Parts (Visible through glass) */}
      <group position={[0, 1.0, 0]}>
          {/* Post (Anode side - Small) */}
          <mesh position={[-0.3, 0, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 1.5]} />
              <primitive object={metalMaterial} attach="material" />
          </mesh>
          {/* Anvil (Cathode side - Large cup) */}
          <mesh position={[0.3, 0.2, 0]}>
              <cylinderGeometry args={[0.05, 0.05, 1.2]} />
              <primitive object={metalMaterial} attach="material" />
          </mesh>
          <mesh position={[0.3, 0.9, 0]}>
               <coneGeometry args={[0.25, 0.4, 32]} /> 
               <primitive object={metalMaterial} attach="material" />
          </mesh>
          
          {/* Semiconductor Die (Tiny chip) */}
          <mesh 
            position={[0.3, 0.9, 0]}
            onClick={(e) => handleClick(e, 'semiconductor')}
            onPointerOver={(e) => handlePointerOver(e, 'semiconductor')}
            onPointerOut={handlePointerOut}
          >
              <boxGeometry args={[0.1, 0.1, 0.1]} />
              <meshBasicMaterial color={activeColor} />
          </mesh>
          {/* Bond Wire */}
          <mesh position={[0, 1.0, 0]} rotation={[0, 0, -Math.PI/4]}>
              <cylinderGeometry args={[0.005, 0.005, 0.8]} />
              <meshBasicMaterial color="gold" />
          </mesh>
      </group>

      {/* Legs */}
      {/* Anode (+) - Long Leg */}
      <group position={[-0.3, -1.5, 0]}>
          <mesh 
            position={[0, 0, 0]}
            onClick={(e) => handleClick(e, 'anode')}
            onPointerOver={(e) => handlePointerOver(e, 'anode')}
            onPointerOut={handlePointerOut}
          >
              <cylinderGeometry args={[0.05, 0.05, 4]} />
              <primitive object={metalMaterial} attach="material" color={getColor('anode', '#c0c0c0')} />
          </mesh>
          {/* Plus Sign */}
          <Text 
            position={[-0.3, 1, 0]} 
            fontSize={0.5} 
            color={selectedComponent === 'anode' ? "#00f3ff" : "#888"}
            anchorX="center" 
            anchorY="middle"
          >
            +
          </Text>
      </group>

      {/* Cathode (-) - Short Leg */}
      <group position={[0.3, -1.0, 0]}>
          <mesh 
            position={[0, 0, 0]}
            onClick={(e) => handleClick(e, 'cathode')}
            onPointerOver={(e) => handlePointerOver(e, 'cathode')}
            onPointerOut={handlePointerOut}
          >
              <cylinderGeometry args={[0.05, 0.05, 3]} />
              <primitive object={metalMaterial} attach="material" color={getColor('cathode', '#c0c0c0')} />
          </mesh>
          {/* Minus Sign */}
          <Text 
            position={[0.3, 0.5, 0]} 
            fontSize={0.5} 
            color={selectedComponent === 'cathode' ? "#00f3ff" : "#888"}
            anchorX="center" 
            anchorY="middle"
          >
            -
          </Text>
      </group>

      {/* Hover Label */}
      {hovered && (
        <Html position={[0, 3, 0]} center>
          <div className="bg-black/80 border border-cyan-400 text-cyan-400 px-2 py-1 rounded text-sm font-mono whitespace-nowrap backdrop-blur-sm">
             {t(`led.parts.${hovered}`)}
          </div>
        </Html>
      )}
    </group>
  );
}
