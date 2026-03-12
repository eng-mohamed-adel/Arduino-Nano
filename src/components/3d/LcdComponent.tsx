import React, { useRef, useMemo, useState, useEffect, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTranslation } from 'react-i18next';
import { useStore } from '../../store';

export function LcdComponent() {
  const { t } = useTranslation();
  const { setSelectedComponent } = useStore();
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  
  // Create canvas and texture once
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.NearestFilter;
    texture.magFilter = THREE.NearestFilter;
    return { canvas, texture };
  }, []);
  
  // Animation state
  const ghostX = useRef(200); 
  const pacmanX = useRef(240); 
  const frameCount = useRef(0);
  const phase = useRef<'chase' | 'text_embedded' | 'text_play'>('chase');
  const textOpacity = useRef(0);

  // Game State
  const gameState = useRef({
    playerRow: 1, // 0 = top, 1 = bottom
    obstacles: [] as { col: number, row: number, type: 'ghost' | 'pellet' }[],
    lastTick: 0,
    tickRate: 15,
    score: 0,
    powerMode: false,
    powerTimer: 0
  });

  // Controls
  const handleInput = useCallback((direction?: 'up' | 'down') => {
    if (!isPlaying || gameOver) return;
    
    if (direction === 'up') {
        gameState.current.playerRow = 0;
    } else if (direction === 'down') {
        gameState.current.playerRow = 1;
    } else {
        // Toggle
        gameState.current.playerRow = gameState.current.playerRow === 0 ? 1 : 0;
    }
  }, [isPlaying, gameOver]);

  // Touch/Swipe Logic
  useEffect(() => {
    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
        touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
        const touchEndY = e.changedTouches[0].clientY;
        const diff = touchStartY - touchEndY;

        if (Math.abs(diff) > 30) { // Threshold
            if (diff > 0) {
                handleInput('up'); // Swipe Up
            } else {
                handleInput('down'); // Swipe Down
            }
        }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);
    
    return () => {
        window.removeEventListener('touchstart', handleTouchStart);
        window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleInput]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        handleInput();
      } else if (e.code === 'ArrowUp') {
        handleInput('up');
      } else if (e.code === 'ArrowDown') {
        handleInput('down');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleInput]);

  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    gameState.current = {
      playerRow: 1,
      obstacles: [],
      lastTick: 0,
      tickRate: 20,
      score: 0,
      powerMode: false,
      powerTimer: 0
    };
  };

  const stopGame = () => {
    setIsPlaying(false);
    setGameOver(false);
    phase.current = 'chase'; // Reset to chase animation
    frameCount.current = 0;
  };

  const handleScreenClick = (e: any) => {
      e.stopPropagation();
      if (!isPlaying && phase.current === 'text_play') {
          startGame();
      } else if (isPlaying && gameOver) {
          stopGame(); // Click to exit game over
      } else if (isPlaying && !gameOver) {
          // Tap to toggle row on mobile/desktop click if not swiping
          handleInput();
      }
  };

  useFrame(() => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear background (LCD Green)
    ctx.fillStyle = '#76c926';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid (pixel effect)
    ctx.fillStyle = 'rgba(0,0,0,0.1)';
    for(let i=0; i<canvas.width; i+=4) {
        ctx.fillRect(i, 0, 1, canvas.height);
    }
    for(let i=0; i<canvas.height; i+=4) {
        ctx.fillRect(0, i, canvas.width, 1);
    }

    if (isPlaying) {
        updateGame(ctx);
    } else {
        updateIdleAnimation(ctx);
    }

    texture.needsUpdate = true;
  });

  const updateIdleAnimation = (ctx: CanvasRenderingContext2D) => {
    if (phase.current === 'chase') {
        // ... (existing chase logic) ...
        // Update positions
        ghostX.current -= 2;
        pacmanX.current -= 2;

        const gy = 20;
        
        // Draw Ghost 1
        drawGhost(ctx, ghostX.current, gy, '#ff0000'); 
        
        // Draw Ghost 2
        drawGhost(ctx, ghostX.current - 25, gy, '#ffb8ff'); 

        // Draw Pacman
        ctx.fillStyle = '#000'; 
        const px = pacmanX.current;
        const py = 30; 
        const mouthOpen = Math.abs(Math.sin(frameCount.current * 0.2)) * 0.5;
        
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.arc(px, py, 12, Math.PI + mouthOpen, Math.PI - mouthOpen);
        ctx.lineTo(px, py);
        ctx.fill();

        if (pacmanX.current < -30) {
            phase.current = 'text_embedded';
            textOpacity.current = 0;
            frameCount.current = 0;
        }
    } else if (phase.current === 'text_embedded') {
        if (textOpacity.current < 1) textOpacity.current += 0.05;
        
        ctx.fillStyle = `rgba(0, 0, 0, ${textOpacity.current})`;
        ctx.font = 'bold 24px "Courier New", monospace'; 
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Embedded EG', canvas.width / 2, canvas.height / 2);
        
        if (frameCount.current > 150) {
             phase.current = 'text_play';
             textOpacity.current = 0;
             frameCount.current = 0;
        }
    } else if (phase.current === 'text_play') {
        if (textOpacity.current < 1) textOpacity.current += 0.05;
        
        // Blink effect
        const blink = Math.floor(frameCount.current / 30) % 2 === 0;
        
        if (blink) {
            ctx.fillStyle = `rgba(0, 0, 0, ${textOpacity.current})`;
            ctx.font = 'bold 24px "Courier New", monospace'; 
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(t('lcd.game.play_now'), canvas.width / 2, canvas.height / 2);
        }

        if (frameCount.current > 200) {
            phase.current = 'chase';
            ghostX.current = 280;
            pacmanX.current = 340;
        }
    }
    frameCount.current++;
  };

  const updateGame = (ctx: CanvasRenderingContext2D) => {
      const state = gameState.current;
      
      if (gameOver) {
          ctx.fillStyle = '#000';
          ctx.font = 'bold 20px "Courier New", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(t('lcd.game.game_over'), canvas.width/2, 25);
          ctx.font = '16px "Courier New", monospace';
          ctx.fillText(`${t('lcd.game.score')}: ${score}`, canvas.width/2, 45);
          return;
      }

      // Power Mode Timer
      if (state.powerMode) {
          state.powerTimer--;
          if (state.powerTimer <= 0) {
              state.powerMode = false;
          }
      }

      // Game Loop Logic
      if (frameCount.current - state.lastTick > state.tickRate) {
          state.lastTick = frameCount.current;
          state.score++;
          setScore(state.score);

          // Speed up
          if (state.score % 100 === 0 && state.tickRate > 5) {
              state.tickRate -= 1;
          }

          // Move obstacles
          state.obstacles.forEach(obs => obs.col -= 1);
          // Remove off-screen
          state.obstacles = state.obstacles.filter(obs => obs.col > -2);

          // Spawn Logic
          if (state.obstacles.every(o => o.col < 13)) {
              const rand = Math.random();
              // 5% chance for pellet, 25% for ghost
              if (rand < 0.05) {
                  state.obstacles.push({
                      col: 16,
                      row: Math.random() > 0.5 ? 0 : 1,
                      type: 'pellet'
                  });
              } else if (rand < 0.3) {
                   state.obstacles.push({
                      col: 16,
                      row: Math.random() > 0.5 ? 0 : 1,
                      type: 'ghost'
                  });
              }
          }

          // Collision Detection
          const playerCol = 1; 
          
          // Check collisions
          for (let i = state.obstacles.length - 1; i >= 0; i--) {
              const obs = state.obstacles[i];
              if (obs.col === playerCol && obs.row === state.playerRow) {
                  if (obs.type === 'pellet') {
                      // Eat Pellet
                      state.powerMode = true;
                      state.powerTimer = 60 * 5; // 5 seconds approx (assuming 60fps)
                      state.score += 50; // Bonus score
                      state.obstacles.splice(i, 1); // Remove pellet
                  } else if (obs.type === 'ghost') {
                      if (state.powerMode) {
                          // Eat Ghost
                          state.score += 100; // Big bonus
                          state.obstacles.splice(i, 1); // Remove ghost
                      } else {
                          // Die
                          setGameOver(true);
                      }
                  }
              }
          }
      }
      frameCount.current++;

      // Render Game
      const cellW = 16;
      const cellH = 32;

      // Draw Player
      const playerX = 1 * cellW + 8;
      const playerY = state.playerRow * cellH + 16;
      
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.moveTo(playerX, playerY);
      const mouth = (frameCount.current % 10) * 0.1;
      ctx.arc(playerX, playerY, 10, mouth, Math.PI * 2 - mouth);
      ctx.fill();

      // Draw Power Mode Indicator (Aura or Text)
      if (state.powerMode) {
           ctx.strokeStyle = '#000';
           ctx.lineWidth = 1;
           ctx.beginPath();
           ctx.arc(playerX, playerY, 14, 0, Math.PI * 2);
           ctx.stroke();
      }

      // Draw Obstacles
      state.obstacles.forEach(obs => {
          const x = obs.col * cellW;
          const y = obs.row * cellH;
          
          if (obs.type === 'ghost') {
              if (state.powerMode) {
                  // Scared Ghost (Hollow)
                  ctx.strokeStyle = '#000';
                  ctx.lineWidth = 2;
                  ctx.beginPath();
                  ctx.arc(x + 10, y + 10, 8, Math.PI, 0);
                  ctx.lineTo(x + 18, y + 25);
                  ctx.lineTo(x + 2, y + 25);
                  ctx.lineTo(x + 2, y + 10);
                  ctx.stroke();
              } else {
                  // Normal Ghost
                  drawGhost(ctx, x, y + 5, '#000');
              }
          } else if (obs.type === 'pellet') {
              // Power Pellet (Circle)
              ctx.fillStyle = '#000';
              ctx.beginPath();
              ctx.arc(x + 8, y + 16, 6, 0, Math.PI * 2);
              ctx.fill();
              // Inner dot for detail
              ctx.fillStyle = '#76c926';
              ctx.beginPath();
              ctx.arc(x + 8, y + 16, 2, 0, Math.PI * 2);
              ctx.fill();
          }
      });

      // Draw Score
      ctx.font = '10px monospace';
      ctx.fillStyle = '#000';
      ctx.textAlign = 'right';
      ctx.fillText(`${state.score}`, canvas.width - 2, 10);
      
      // Draw Timer Bar if powered
      if (state.powerMode) {
          const barWidth = (state.powerTimer / (60 * 5)) * 50;
          ctx.fillRect(canvas.width - 55, 12, barWidth, 4);
      }
  };

  // Helper function to draw a ghost
  const drawGhost = (ctx: CanvasRenderingContext2D, x: number, y: number, color: string) => {
      // Body (Black for LCD contrast, or use color if we want color LCD)
      // Standard 16x2 LCD is monochrome (black pixels on green bg). 
      // But let's stick to black for visibility or dark grey.
      ctx.fillStyle = '#000'; 
      
      ctx.beginPath();
      ctx.arc(x + 10, y + 10, 10, Math.PI, 0);
      ctx.lineTo(x + 20, y + 25);
      ctx.lineTo(x + 15, y + 20);
      ctx.lineTo(x + 10, y + 25);
      ctx.lineTo(x + 5, y + 20);
      ctx.lineTo(x, y + 25);
      ctx.fill();
      
      // Eyes (Green to match bg)
      ctx.fillStyle = '#76c926';
      ctx.beginPath();
      ctx.arc(x + 6, y + 8, 2, 0, Math.PI * 2);
      ctx.arc(x + 14, y + 8, 2, 0, Math.PI * 2);
      ctx.fill();
  };

  return (
    <group dispose={null}>
      {/* PCB Board */}
      <mesh position={[0, 0, 0]} onClick={(e) => { e.stopPropagation(); setSelectedComponent('lcd_pcb'); }}>
        <boxGeometry args={[3.2, 1.6, 0.1]} />
        <meshStandardMaterial color="#004400" roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Screen Bezel */}
      <mesh position={[0, 0.1, 0.1]} onClick={(e) => { e.stopPropagation(); setSelectedComponent('lcd_bezel'); }}>
        <boxGeometry args={[2.8, 1.0, 0.1]} />
        <meshStandardMaterial color="#111" roughness={0.2} metalness={0.5} />
      </mesh>

      {/* Screen Area */}
      <mesh position={[0, 0.1, 0.16]} onClick={handleScreenClick}>
        <planeGeometry args={[2.4, 0.8]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      {/* I2C Backpack Module */}
      <group position={[-0.1, 0.6, -0.15]}>
         {/* Backpack PCB (Black) */}
         <mesh position={[0, 0, 0]} onClick={(e) => { e.stopPropagation(); setSelectedComponent('lcd_i2c'); }}>
            <boxGeometry args={[2.8, 0.6, 0.1]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.5} />
         </mesh>

         {/* PCF8574 Chip (Black IC) */}
         <mesh position={[0.5, 0, -0.08]}>
            <boxGeometry args={[0.8, 0.3, 0.05]} />
            <meshStandardMaterial color="#111" roughness={0.2} />
         </mesh>

         {/* Potentiometer (Blue Box) */}
         <group position={[-0.8, 0, -0.1]}>
             <mesh>
                <boxGeometry args={[0.3, 0.3, 0.15]} />
                <meshStandardMaterial color="#0066cc" />
             </mesh>
             {/* Screw head */}
             <mesh position={[0, 0, -0.08]} rotation={[0, 0, 0.5]}>
                <cylinderGeometry args={[0.1, 0.1, 0.02]} />
                <meshStandardMaterial color="#silver" metalness={0.8} />
             </mesh>
             <mesh position={[0, 0, -0.09]} rotation={[0, 0, 0.5]}>
                <boxGeometry args={[0.15, 0.02, 0.02]} />
                <meshStandardMaterial color="#333" />
             </mesh>
         </group>

         {/* 4-Pin Header (Sticking out side) */}
         <group position={[1.6, 0, 0]}>
             {/* Plastic header base */}
             <mesh position={[-0.1, 0, 0]}>
                 <boxGeometry args={[0.2, 0.5, 0.15]} />
                 <meshStandardMaterial color="#111" />
             </mesh>
             {/* Pins */}
             {Array.from({ length: 4 }).map((_, i) => (
                 <mesh key={i} position={[0.1, 0.15 - (i * 0.1), 0]} rotation={[0, 0, -Math.PI/2]}>
                     <cylinderGeometry args={[0.015, 0.015, 0.4]} />
                     <meshStandardMaterial color="#gold" metalness={1} roughness={0.2} />
                 </mesh>
             ))}
         </group>

         {/* Solder joints connecting to main LCD */}
         {Array.from({ length: 16 }).map((_, i) => (
             <mesh key={i} position={[-1.3 + (i * 0.18), 0, 0.05]} rotation={[Math.PI/2, 0, 0]}>
                 <cylinderGeometry args={[0.02, 0.02, 0.1]} />
                 <meshStandardMaterial color="#silver" metalness={1} />
             </mesh>
         ))}
      </group>
      
      {/* Mounting Holes */}
      {[[ -1.45, -0.65], [1.45, -0.65], [-1.45, 0.65], [1.45, 0.65]].map((pos, i) => (
          <mesh key={i} position={[pos[0], pos[1], 0]} rotation={[Math.PI/2, 0, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.12]} />
              <meshStandardMaterial color="#003300" />
          </mesh>
      ))}

    </group>
  );
}
