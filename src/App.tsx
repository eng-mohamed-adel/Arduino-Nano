import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei';
import { ArduinoNano } from './components/3d/ArduinoNano';
import { StarField, FloatingParticles } from './components/3d/SpaceScene';
import { Overlay } from './components/ui/Overlay';
import { useStore } from './store';
import './i18n';
import { motion } from 'motion/react';

import { Breadboard } from './components/3d/Breadboard';
import { LEDComponent } from './components/3d/LEDComponent';
import { ResistorComponent } from './components/3d/ResistorComponent';
import { LcdComponent } from './components/3d/LcdComponent';

function SceneContent() {
  const { currentSection } = useStore();

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <OrbitControls 
        enableZoom={true} 
        enablePan={currentSection === 'breadboard'} 
        maxPolarAngle={Math.PI / 1.5}
        minPolarAngle={Math.PI / 3}
      />
      
      {/* Lighting - Enhanced for Realism */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#ffffff" castShadow />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#4c1d95" />
      <spotLight position={[0, 10, 0]} intensity={2} angle={0.5} penumbra={1} castShadow />
      
      {/* Rim Lights for Sci-Fi Feel */}
      <pointLight position={[-5, 0, -5]} intensity={2} color="#00f3ff" distance={10} />
      <pointLight position={[5, 0, -5]} intensity={2} color="#ff0055" distance={10} />

      {/* Background */}
      <StarField />
      <FloatingParticles />

      {/* Main Content Switch */}
      <group>
         {currentSection === 'breadboard' ? (
            <Breadboard />
         ) : currentSection === 'led' ? (
            <LEDComponent scale={1.5} />
         ) : currentSection === 'resistor' ? (
            <ResistorComponent scale={1.2} />
         ) : currentSection === 'lcd' ? (
            <LcdComponent />
         ) : (
            <ArduinoNano 
              scale={currentSection === 'hero' ? 1.2 : 1.5} 
              rotation={[currentSection === 'hero' ? 0.5 : 0.2, 0, 0]}
              isHero={currentSection === 'hero'}
            />
         )}
      </group>

      <Environment preset="city" background={false} blur={1} />
    </>
  );
}

export default function App() {
  const { language } = useStore();

  return (
    <div className="w-full h-[100dvh] bg-black relative overflow-hidden" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Overlay />
      <Canvas 
        shadows 
        dpr={[1, 2]} 
        gl={{ antialias: true, preserveDrawingBuffer: true }} 
        style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
