import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../store';
import { useTranslation } from 'react-i18next';
import { playSound } from '../../utils/sound';

export function ArduinoNano(props: any) {
  const group = useRef<THREE.Group>(null);
  const { setSelectedComponent, selectedComponent } = useStore();
  const [hovered, setHovered] = useState<string | null>(null);
  const { i18n } = useTranslation();

  // Rotate the board slowly if in hero mode
  useFrame((state) => {
    if (group.current && props.isHero) {
      group.current.rotation.y += 0.005;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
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

  return (
    <group ref={group} {...props} dispose={null}>
      {/* PCB Board - Ultra Realistic Solder Mask */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.05, 4.5]} />
        <meshPhysicalMaterial 
          color="#00334d" 
          roughness={0.2} 
          metalness={0.1}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          reflectivity={0.5}
        />
      </mesh>

      {/* USB Port (Mini-B) - Brushed Metal */}
      <group position={[0, 0.15, -2.1]}>
        <mesh 
          onClick={(e) => handleClick(e, 'usb')}
          onPointerOver={(e) => handlePointerOver(e, 'usb')}
          onPointerOut={handlePointerOut}
          castShadow
        >
          <boxGeometry args={[0.8, 0.25, 0.6]} />
          <meshPhysicalMaterial 
            color={getColor('usb', '#C0C0C0')} 
            metalness={0.9} 
            roughness={0.3}
            clearcoat={0.5}
          />
        </mesh>
        {/* USB Interior */}
        <mesh position={[0, 0, -0.31]}>
           <boxGeometry args={[0.6, 0.15, 0.05]} />
           <meshStandardMaterial color="#111" />
        </mesh>
      </group>

      {/* ATmega328P Chip (Rotated 45 deg) - Matte Black Epoxy */}
      <group 
        position={[0, 0.06, 0]} 
        rotation={[0, Math.PI / 4, 0]}
        onClick={(e) => handleClick(e, 'atmega')}
        onPointerOver={(e) => handlePointerOver(e, 'atmega')}
        onPointerOut={handlePointerOut}
      >
        <mesh castShadow>
          <boxGeometry args={[0.7, 0.05, 0.7]} />
          <meshPhysicalMaterial 
            color={getColor('atmega', '#151515')} 
            roughness={0.7} 
            metalness={0.1}
            clearcoat={0.1}
          />
        </mesh>
        {/* Chip Pins - Shiny Silver */}
        {Array.from({ length: 8 }).map((_, i) => (
           <React.Fragment key={i}>
             <mesh position={[0.38, -0.02, -0.3 + i * 0.085]}>
                <boxGeometry args={[0.1, 0.02, 0.04]} />
                <meshPhysicalMaterial color="#e0e0e0" metalness={0.9} roughness={0.2} />
             </mesh>
             <mesh position={[-0.38, -0.02, -0.3 + i * 0.085]}>
                <boxGeometry args={[0.1, 0.02, 0.04]} />
                <meshPhysicalMaterial color="#e0e0e0" metalness={0.9} roughness={0.2} />
             </mesh>
             <mesh position={[-0.3 + i * 0.085, -0.02, 0.38]} rotation={[0, Math.PI/2, 0]}>
                <boxGeometry args={[0.1, 0.02, 0.04]} />
                <meshPhysicalMaterial color="#e0e0e0" metalness={0.9} roughness={0.2} />
             </mesh>
             <mesh position={[-0.3 + i * 0.085, -0.02, -0.38]} rotation={[0, Math.PI/2, 0]}>
                <boxGeometry args={[0.1, 0.02, 0.04]} />
                <meshPhysicalMaterial color="#e0e0e0" metalness={0.9} roughness={0.2} />
             </mesh>
           </React.Fragment>
        ))}
      </group>
      
      {/* Label on Chip */}
      <Text 
        position={[0, 0.1, 0]} 
        rotation={[-Math.PI / 2, 0, Math.PI / 4]} 
        fontSize={0.08} 
        color="white"
        fillOpacity={0.8}
      >
        MEGA328P
      </Text>

      {/* Reset Button - Tactile Switch Style */}
      <group 
        position={[0, 0.08, -0.5]}
        onClick={(e) => handleClick(e, 'reset')}
        onPointerOver={(e) => handlePointerOver(e, 'reset')}
        onPointerOut={handlePointerOut}
      >
        <mesh castShadow>
          <boxGeometry args={[0.25, 0.05, 0.25]} />
          <meshPhysicalMaterial color="#C0C0C0" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
           <cylinderGeometry args={[0.08, 0.08, 0.05, 16]} />
           <meshPhysicalMaterial color={getColor('reset', '#222')} roughness={0.5} />
        </mesh>
      </group>

      {/* Voltage Regulator (SOT-223) - Matte Black */}
      <group 
        position={[0.4, 0.06, 1.0]}
        onClick={(e) => handleClick(e, 'regulator')}
        onPointerOver={(e) => handlePointerOver(e, 'regulator')}
        onPointerOut={handlePointerOut}
      >
        <mesh castShadow>
           <boxGeometry args={[0.3, 0.05, 0.2]} />
           <meshPhysicalMaterial color={getColor('regulator', '#111')} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0, -0.12]}>
           <boxGeometry args={[0.1, 0.02, 0.05]} />
           <meshPhysicalMaterial color="#e0e0e0" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Crystal Oscillator - Metallic Oval */}
      <mesh 
        position={[-0.3, 0.08, 0.5]}
        onClick={(e) => handleClick(e, 'crystal')}
        onPointerOver={(e) => handlePointerOver(e, 'crystal')}
        onPointerOut={handlePointerOut}
        castShadow
      >
        <boxGeometry args={[0.15, 0.08, 0.35]} />
        <meshPhysicalMaterial color={getColor('crystal', '#d0d0d0')} metalness={1.0} roughness={0.1} clearcoat={0.5} />
      </mesh>

      {/* ISP Header (2x3 Pins) - Gold Plated */}
      <group position={[0, 0.1, 2.0]}>
         {Array.from({ length: 6 }).map((_, i) => (
            <mesh key={i} position={[(i % 2 === 0 ? -0.1 : 0.1), 0, Math.floor(i/2) * 0.1 - 0.1]} castShadow>
               <boxGeometry args={[0.02, 0.1, 0.02]} />
               <meshPhysicalMaterial color="#FFD700" metalness={1.0} roughness={0.1} />
            </mesh>
         ))}
         <mesh position={[0, -0.05, 0]}>
            <boxGeometry args={[0.3, 0.02, 0.4]} />
            <meshStandardMaterial color="#111" />
         </mesh>
      </group>

      {/* Pins - Left Side (Digital/Power) - Headers */}
      {Array.from({ length: 15 }).map((_, i) => (
        <group key={`pin-l-${i}`} position={[-0.8, 0.05, -1.9 + i * 0.27]}>
           {/* Plastic Header Base */}
           <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.1, 0.1, 0.25]} />
              <meshPhysicalMaterial color="#111" roughness={0.8} />
           </mesh>
           {/* Metal Pin - Gold */}
           <mesh 
             position={[0, 0.1, 0]}
             onClick={(e) => handleClick(e, i < 2 || i > 4 ? 'digital' : 'power')}
             onPointerOver={(e) => handlePointerOver(e, i < 2 || i > 4 ? 'digital' : 'power')}
             onPointerOut={handlePointerOut}
             castShadow
           >
             <boxGeometry args={[0.02, 0.2, 0.02]} />
             <meshPhysicalMaterial 
                color={getColor(i < 2 || i > 4 ? 'digital' : 'power', '#FFD700')} 
                metalness={1.0} 
                roughness={0.1} 
             />
           </mesh>
        </group>
      ))}

      {/* Pins - Right Side (Analog/Power) - Headers */}
      {Array.from({ length: 15 }).map((_, i) => (
        <group key={`pin-r-${i}`} position={[0.8, 0.05, -1.9 + i * 0.27]}>
           {/* Plastic Header Base */}
           <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.1, 0.1, 0.25]} />
              <meshPhysicalMaterial color="#111" roughness={0.8} />
           </mesh>
           {/* Metal Pin - Gold */}
           <mesh
             position={[0, 0.1, 0]}
             onClick={(e) => handleClick(e, i < 8 ? 'digital' : 'analog')}
             onPointerOver={(e) => handlePointerOver(e, i < 8 ? 'digital' : 'analog')}
             onPointerOut={handlePointerOut}
             castShadow
           >
             <boxGeometry args={[0.02, 0.2, 0.02]} />
             <meshPhysicalMaterial 
                color={getColor(i < 8 ? 'digital' : 'analog', '#FFD700')} 
                metalness={1.0} 
                roughness={0.1} 
             />
           </mesh>
        </group>
      ))}

      {/* TX/RX LEDs - Emissive Glass */}
      <mesh position={[-0.3, 0.03, -1.2]}>
         <boxGeometry args={[0.05, 0.02, 0.05]} />
         <meshPhysicalMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={2} transmission={0.5} thickness={0.1} />
      </mesh>
      <mesh position={[-0.3, 0.03, -1.0]}>
         <boxGeometry args={[0.05, 0.02, 0.05]} />
         <meshPhysicalMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={2} transmission={0.5} thickness={0.1} />
      </mesh>
      <Text position={[-0.45, 0.03, -1.2]} fontSize={0.05} rotation={[-Math.PI/2, 0, 0]} color="white">TX</Text>
      <Text position={[-0.45, 0.03, -1.0]} fontSize={0.05} rotation={[-Math.PI/2, 0, 0]} color="white">RX</Text>

      {/* Hover Label */}
      {hovered && !props.isHero && (
        <Html position={[0, 1.5, 0]} center>
          <div className="bg-black/80 border border-cyan-400 text-cyan-400 px-2 py-1 rounded text-sm font-mono whitespace-nowrap backdrop-blur-sm">
             {i18n.t(`components.${hovered}`)}
          </div>
        </Html>
      )}
    </group>
  );
}
