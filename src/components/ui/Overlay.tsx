import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../../store';
import { useTranslation } from 'react-i18next';
import { Globe, Cpu, BookOpen, Rocket, ChevronRight, X, Facebook, Linkedin } from 'lucide-react';

// Custom Icons for WhatsApp and TikTok since they might not be in the current Lucide version or we want specific styling
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
  </svg>
);

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const SocialLink = ({ href, icon: Icon, color }: { href: string, icon: any, color: string }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="bg-black/50 p-3 rounded-full border border-white/10 hover:border-white/50 hover:bg-white/10 transition-all duration-300 group relative overflow-hidden"
  >
    <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 ${color}`} />
    <Icon className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
  </a>
);

// Reusable Draggable Window Component
const DraggableWindow = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  className = "",
  titleColor = "text-white",
  borderColor = "border-white/20",
  shadowColor = "shadow-white/10"
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  title: React.ReactNode; 
  children: React.ReactNode; 
  className?: string;
  titleColor?: string;
  borderColor?: string;
  shadowColor?: string;
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          drag
          dragMomentum={false}
          // On mobile, we want it fixed and full screen. On desktop, absolute and draggable.
          className={`
            fixed inset-0 md:absolute md:inset-auto md:top-20 md:left-6 md:w-96 
            z-50 flex flex-col
            bg-black/90 backdrop-blur-xl border ${borderColor} rounded-none md:rounded-2xl 
            pointer-events-auto ${shadowColor} 
            ${className}
          `}
        >
          {/* Window Header */}
          <div className="flex justify-between items-center p-4 border-b border-white/10 cursor-move" onPointerDown={(e) => e.stopPropagation()}>
             <div className={`text-xl font-display font-bold ${titleColor}`}>{title}</div>
             <div className="flex gap-2">
                {/* Mobile Minimize/Close indicator could go here if needed */}
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
             </div>
          </div>
          
          {/* Window Content - Scrollable */}
          <div className="flex-1 overflow-y-auto p-6 custom-scrollbar" onPointerDown={(e) => e.stopPropagation()}>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Toggle Button Component
const ToggleButton = ({ onClick, label, icon: Icon, colorClass = "bg-cyan-500" }: { onClick: () => void, label: string, icon: any, colorClass?: string }) => (
  <motion.button
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    onClick={onClick}
    className={`absolute top-24 left-4 md:left-6 ${colorClass} text-black font-bold py-2 px-4 rounded-full shadow-lg hover:brightness-110 transition-all pointer-events-auto z-40 flex items-center gap-2`}
  >
    <Icon size={18} />
    {label}
  </motion.button>
);

export function Overlay() {
  const { t, i18n } = useTranslation();
  const { 
    currentSection, 
    setSection, 
    language, 
    setLanguage, 
    selectedComponent, 
    setSelectedComponent,
    isLoaded,
    setIsLoaded,
    isCircuitBuilt,
    setCircuitBuilt,
    ledColor,
    setLedColor,
    resistorBands,
    setResistorBands,
    resistorBandCount,
    setResistorBandCount,
    isResistorCalculatorOpen,
    setResistorCalculatorOpen,
    isLedOpen,
    setLedOpen,
    isBreadboardOpen,
    setBreadboardOpen,
    isExplorerOpen,
    setExplorerOpen,
    isSpecsOpen,
    setSpecsOpen,
    isLcdOpen,
    setLcdOpen
  } = useStore();

  // Resistor Calculation Logic
  const calculateResistance = () => {
    const colorValues: Record<string, number> = {
        black: 0, brown: 1, red: 2, orange: 3, yellow: 4, 
        green: 5, blue: 6, violet: 7, grey: 8, white: 9
    };
    const multiplierValues: Record<string, number> = {
        black: 1, brown: 10, red: 100, orange: 1000, yellow: 10000,
        green: 100000, blue: 1000000, violet: 10000000, 
        gold: 0.1, silver: 0.01
    };
    const toleranceValues: Record<string, string> = {
        brown: '1%', red: '2%', green: '0.5%', blue: '0.25%', 
        violet: '0.1%', grey: '0.05%', gold: '5%', silver: '10%'
    };

    let value = 0;
    let multiplier = 1;
    let tolerance = '5%';

    if (resistorBandCount === 4) {
        const d1 = colorValues[resistorBands[0]] || 0;
        const d2 = colorValues[resistorBands[1]] || 0;
        multiplier = multiplierValues[resistorBands[2]] || 1;
        tolerance = toleranceValues[resistorBands[3]] || '20%';
        value = (d1 * 10 + d2) * multiplier;
    } else {
        const d1 = colorValues[resistorBands[0]] || 0;
        const d2 = colorValues[resistorBands[1]] || 0;
        const d3 = colorValues[resistorBands[2]] || 0;
        multiplier = multiplierValues[resistorBands[3]] || 1;
        tolerance = toleranceValues[resistorBands[4]] || '20%';
        value = (d1 * 100 + d2 * 10 + d3) * multiplier;
    }

    // Format value
    let formattedValue = '';
    if (value >= 1000000) {
        formattedValue = `${(value / 1000000).toFixed(2).replace(/\.00$/, '')}MΩ`;
    } else if (value >= 1000) {
        formattedValue = `${(value / 1000).toFixed(2).replace(/\.00$/, '')}kΩ`;
    } else {
        formattedValue = `${value.toFixed(2).replace(/\.00$/, '')}Ω`;
    }

    return { value: formattedValue, tolerance };
  };

  const resistanceResult = calculateResistance();

  // Helper for LED colors
  const getLedColorClasses = (color: string) => {
    switch (color) {
      case 'red': return {
        text: 'text-red-500',
        border: 'border-red-500/30',
        shadow: 'shadow-[0_0_30px_rgba(255,0,0,0.1)]',
        bg: 'bg-red-500',
        glow: 'shadow-[0_0_10px_red]'
      };
      case 'yellow': return {
        text: 'text-yellow-400',
        border: 'border-yellow-400/30',
        shadow: 'shadow-[0_0_30px_rgba(250,204,21,0.1)]',
        bg: 'bg-yellow-400',
        glow: 'shadow-[0_0_10px_yellow]'
      };
      case 'blue': return {
        text: 'text-blue-500',
        border: 'border-blue-500/30',
        shadow: 'shadow-[0_0_30px_rgba(59,130,246,0.1)]',
        bg: 'bg-blue-500',
        glow: 'shadow-[0_0_10px_blue]'
      };
      case 'green': return {
        text: 'text-green-500',
        border: 'border-green-500/30',
        shadow: 'shadow-[0_0_30px_rgba(34,197,94,0.1)]',
        bg: 'bg-green-500',
        glow: 'shadow-[0_0_10px_green]'
      };
      default: return {
        text: 'text-red-500',
        border: 'border-red-500/30',
        shadow: 'shadow-[0_0_30px_rgba(255,0,0,0.1)]',
        bg: 'bg-red-500',
        glow: 'shadow-[0_0_10px_red]'
      };
    }
  };

  const ledClasses = getLedColorClasses(ledColor);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
    i18n.changeLanguage(newLang);
    document.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return (
      <div className="absolute inset-0 z-50 bg-black flex flex-col items-center justify-center text-cyan-400">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Rocket size={48} />
        </motion.div>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
          className="mt-4 font-pixel text-xl"
        >
          {t('loading')}
        </motion.p>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-6">
      {/* Header */}
      <header className="flex justify-between items-start pointer-events-auto">
        <div className="flex items-center gap-2">
           <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(255,107,0,0.5)]">
              <Cpu className="text-white" />
           </div>
           <div>
             <h1 className="font-display text-2xl font-bold tracking-wider text-white">
               EMBEDDED <span className="text-[#ff6b00]">EG</span>
             </h1>
             <p className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase">Academy</p>
           </div>
        </div>

        <button 
          onClick={toggleLanguage}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 transition-all group"
        >
          <Globe size={16} className="text-cyan-400 group-hover:rotate-180 transition-transform duration-500" />
          <span className="font-mono text-sm">{language === 'en' ? 'AR' : 'EN'}</span>
        </button>
      </header>

      {/* Main Content Areas */}
      <main className="flex-1 relative">
        <AnimatePresence mode="wait">
          {/* Hero Section */}
          {currentSection === 'hero' && (
            <motion.div 
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-1/2 -translate-y-1/2 left-0 w-full max-w-2xl pointer-events-auto"
            >
              <h2 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]">
                {t('title')}
              </h2>
              <TypewriterText text={t('subtitle')} className="text-xl md:text-2xl text-gray-300 font-mono mb-8 block" />
              
              <div className="flex gap-4">
                <button 
                  onClick={() => setSection('explorer')}
                  className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-8 rounded-none skew-x-[-10deg] border-r-4 border-b-4 border-cyan-700 active:border-0 active:translate-y-1 transition-all flex items-center gap-2 group"
                >
                  <span className="skew-x-[10deg] inline-block">{t('start_journey')}</span>
                  <ChevronRight className="skew-x-[10deg] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {/* Breadboard Section */}
          {currentSection === 'breadboard' && (
            <>
              {!isBreadboardOpen && (
                <ToggleButton 
                  onClick={() => setBreadboardOpen(true)} 
                  label={t('resistor.open_lab')} 
                  icon={Cpu} 
                  colorClass="bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                />
              )}
              
              <DraggableWindow
                isOpen={isBreadboardOpen}
                onClose={() => setBreadboardOpen(false)}
                title={t('breadboard.title')}
                titleColor="text-purple-400"
                borderColor="border-purple-500/30"
                shadowColor="shadow-[0_0_30px_rgba(126,34,206,0.1)]"
              >
                <p className="text-gray-300 font-mono text-sm mb-6">{t('breadboard.subtitle')}</p>
                
                <button 
                  onClick={() => setCircuitBuilt(!isCircuitBuilt)}
                  className={`w-full py-3 font-bold font-mono rounded border transition-all ${
                    isCircuitBuilt 
                      ? 'bg-red-500/20 border-red-500 text-red-400 hover:bg-red-500/40' 
                      : 'bg-cyan-500/20 border-cyan-500 text-cyan-400 hover:bg-cyan-500/40'
                  }`}
                >
                  {isCircuitBuilt ? t('breadboard.reset_circuit') : t('breadboard.build_circuit')}
                </button>

                {selectedComponent && (
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <h4 className="text-lg font-display text-orange-400 mb-2">{t(`breadboard.parts.${selectedComponent}`)}</h4>
                    <p className="text-sm text-gray-400 font-mono leading-relaxed">
                      {t(`breadboard.parts.${selectedComponent}_desc`)}
                    </p>
                  </div>
                )}
              </DraggableWindow>
            </>
          )}

          {/* Resistor Section */}
          {currentSection === 'resistor' && (
            <>
                {!isResistorCalculatorOpen && (
                  <ToggleButton 
                    onClick={() => setResistorCalculatorOpen(true)} 
                    label={t('resistor.open_calculator')} 
                    icon={Cpu} 
                    colorClass="bg-orange-500 shadow-[0_0_15px_rgba(255,165,0,0.5)]"
                  />
                )}

                <DraggableWindow
                  isOpen={isResistorCalculatorOpen}
                  onClose={() => setResistorCalculatorOpen(false)}
                  title={t('resistor.title')}
                  titleColor="text-orange-500"
                  borderColor="border-orange-500/30"
                  shadowColor="shadow-[0_0_30px_rgba(255,165,0,0.1)]"
                >
                    <p className="text-gray-300 font-mono text-sm mb-6">{t('resistor.subtitle')}</p>
                    
                    {/* Band Count Selector */}
                    <div className="flex gap-4 mb-6">
                        <button 
                          onClick={() => setResistorBandCount(4)}
                          className={`flex-1 py-2 rounded font-mono text-sm border ${resistorBandCount === 4 ? 'bg-orange-500 text-black border-orange-500 font-bold' : 'bg-transparent border-white/20 text-gray-400'}`}
                        >
                          4 {t('resistor.bands')}
                        </button>
                        <button 
                          onClick={() => setResistorBandCount(5)}
                          className={`flex-1 py-2 rounded font-mono text-sm border ${resistorBandCount === 5 ? 'bg-orange-500 text-black border-orange-500 font-bold' : 'bg-transparent border-white/20 text-gray-400'}`}
                        >
                          5 {t('resistor.bands')}
                        </button>
                    </div>

                    {/* Band Color Selectors */}
                    <div className="space-y-4 mb-8">
                        {resistorBands.map((color, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <span className="text-xs font-mono text-gray-400 w-12">Band {index + 1}</span>
                                <div className="flex-1 flex gap-1 flex-wrap">
                                    {/* Available colors based on band position */}
                                    {['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white', 'gold', 'silver'].map((c) => {
                                        // Filter invalid colors for certain positions
                                        // 1st band cannot be black
                                        if (index === 0 && c === 'black') return null;
                                        // Digits cannot be gold/silver
                                        if ((index < (resistorBandCount === 4 ? 2 : 3)) && (c === 'gold' || c === 'silver')) return null;
                                        // Multiplier (3rd in 4-band, 4th in 5-band) can be any
                                        // Tolerance (last band) usually brown, red, green, blue, violet, grey, gold, silver
                                        if (index === resistorBands.length - 1 && ['black', 'orange', 'yellow', 'white'].includes(c)) return null;

                                        return (
                                            <button
                                              key={c}
                                              onClick={() => {
                                                  const newBands = [...resistorBands];
                                                  newBands[index] = c;
                                                  setResistorBands(newBands);
                                              }}
                                              className={`w-6 h-6 rounded-full border transition-all ${color === c ? 'scale-125 border-white shadow-lg z-10' : 'border-transparent opacity-50 hover:opacity-100'}`}
                                              style={{ backgroundColor: c === 'gold' ? '#ffd700' : c === 'silver' ? '#c0c0c0' : c }}
                                              title={t(`resistor.colors.${c}`)}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Result Display */}
                    <div className="bg-white/10 p-4 rounded-xl border border-white/20 text-center">
                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">{t('resistor.value')}</p>
                        <div className="text-4xl font-display text-white mb-2">{resistanceResult.value}</div>
                        <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs font-mono text-orange-300">
                            ± {resistanceResult.tolerance}
                        </div>
                    </div>
                </DraggableWindow>
            </>
          )}

          {/* LED Section */}
          {currentSection === 'led' && (
            <>
              {!isLedOpen && (
                <ToggleButton 
                  onClick={() => setLedOpen(true)} 
                  label={t('resistor.open_guide')} 
                  icon={BookOpen} 
                  colorClass={`${ledClasses.bg} ${ledClasses.glow}`}
                />
              )}

              <DraggableWindow
                isOpen={isLedOpen}
                onClose={() => setLedOpen(false)}
                title={t('led.title')}
                titleColor={ledClasses.text}
                borderColor={ledClasses.border}
                shadowColor={ledClasses.shadow}
              >
                <p className="text-gray-300 font-mono text-sm mb-6">{t('led.subtitle')}</p>
                
                {/* Color Picker */}
                <div className="mb-6">
                  <h4 className="text-sm font-mono text-gray-400 mb-2 uppercase tracking-wider">{t('led.choose_color')}</h4>
                  <div className="flex gap-3">
                    {(['red', 'yellow', 'blue', 'green'] as const).map((color) => (
                      <button
                        key={color}
                        onClick={() => setLedColor(color)}
                        className={`w-8 h-8 rounded-full border-2 transition-all transform hover:scale-110 ${
                          ledColor === color 
                            ? 'border-white shadow-[0_0_10px_white]' 
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                        style={{ 
                          backgroundColor: color === 'yellow' ? '#ffff00' : color === 'blue' ? '#0000ff' : color === 'green' ? '#00ff00' : '#ff0000',
                          boxShadow: ledColor === color ? `0 0 15px ${color === 'yellow' ? '#ffff00' : color === 'blue' ? '#0000ff' : color === 'green' ? '#00ff00' : '#ff0000'}` : 'none'
                        }}
                        title={t(`led.colors.${color}`)}
                      />
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 p-4 rounded-lg mb-4">
                   <div className="flex items-center gap-2 mb-2">
                      <div className={`w-3 h-3 rounded-full ${ledClasses.bg} ${ledClasses.glow}`}></div>
                      <span className={`font-bold ${ledClasses.text}`}>{t('led.parts.anode')}</span>
                   </div>
                   <p className="text-xs text-gray-400">{t('led.parts.anode_desc')}</p>
                </div>

                <div className="bg-white/5 p-4 rounded-lg">
                   <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-gray-500"></div>
                      <span className="text-white font-bold">{t('led.parts.cathode')}</span>
                   </div>
                   <p className="text-xs text-gray-400">{t('led.parts.cathode_desc')}</p>
                </div>

                {selectedComponent && (
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <h4 className={`text-lg font-display mb-2 ${ledClasses.text}`}>{t(`led.parts.${selectedComponent}`)}</h4>
                    <p className={`text-sm font-mono leading-relaxed ${ledClasses.text} opacity-90`}>
                      {t(`led.parts.${selectedComponent}_desc`)}
                    </p>
                  </div>
                )}
              </DraggableWindow>
            </>
          )}

          {/* LCD Section */}
          {currentSection === 'lcd' && (
            <>
              {!isLcdOpen && (
                <ToggleButton 
                  onClick={() => setLcdOpen(true)} 
                  label={t('resistor.open_lcd')} 
                  icon={BookOpen} 
                  colorClass="bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]"
                />
              )}

              <DraggableWindow
                isOpen={isLcdOpen}
                onClose={() => setLcdOpen(false)}
                title={t('lcd.title')}
                titleColor="text-green-400"
                borderColor="border-green-500/30"
                shadowColor="shadow-[0_0_30px_rgba(34,197,94,0.1)]"
              >
                <p className="text-gray-300 font-mono text-sm mb-6">{t('lcd.subtitle')}</p>
                
                <div className="bg-white/5 p-4 rounded-lg mb-4">
                   <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_5px_#22c55e]"></div>
                      <span className="font-bold text-green-400">{t('lcd.parts.screen')}</span>
                   </div>
                   <p className="text-xs text-gray-400">{t('lcd.parts.screen_desc')}</p>
                </div>

                <div className="bg-white/5 p-4 rounded-lg">
                   <div className="flex items-center gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <span className="text-white font-bold">{t('lcd.parts.pins')}</span>
                   </div>
                   <p className="text-xs text-gray-400">{t('lcd.parts.pins_desc')}</p>
                </div>
              </DraggableWindow>
            </>
          )}

          {/* Explorer Section - Component Details */}
          {currentSection === 'explorer' && selectedComponent && (
            <DraggableWindow
                isOpen={!!selectedComponent}
                onClose={() => setSelectedComponent(null)}
                title={t(`components.${selectedComponent}`)}
                titleColor="text-cyan-400"
                borderColor="border-cyan-500/30"
                shadowColor="shadow-[0_0_30px_rgba(0,243,255,0.1)]"
            >
              <p className="text-gray-300 font-mono leading-relaxed">
                {t(`components.${selectedComponent}_desc`)}
              </p>
              <div className="mt-4 h-1 w-full bg-gray-800 rounded overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  animate={{ width: '100%' }} 
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500" 
                />
              </div>
            </DraggableWindow>
          )}

          {/* Explorer Section - Specs Card (Visible when no component selected) */}
          {currentSection === 'explorer' && !selectedComponent && (
             <>
               {!isSpecsOpen && (
                 <ToggleButton 
                   onClick={() => setSpecsOpen(true)} 
                   label={t('resistor.open_specs')} 
                   icon={BookOpen} 
                   colorClass="bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
                 />
               )}

               <DraggableWindow
                 isOpen={isSpecsOpen}
                 onClose={() => setSpecsOpen(false)}
                 title={
                   <span className="flex items-center gap-2">
                     <BookOpen size={20} /> {t('specs_card.title')}
                   </span>
                 }
                 titleColor="text-orange-500"
                 borderColor="border-white/10"
                 shadowColor="shadow-[0_0_30px_rgba(255,165,0,0.1)]"
               >
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2 font-mono text-sm text-gray-300">
                     <p>{t('specs_card.microcontroller')}</p>
                     <p>{t('specs_card.voltage')}</p>
                     <p>{t('specs_card.flash')}</p>
                     <p>{t('specs_card.clock')}</p>
                  </div>
               </DraggableWindow>
             </>
          )}
        </AnimatePresence>
      </main>

      {/* Social Media & Navigation Footer */}
      <footer className="pointer-events-auto flex flex-col md:flex-row justify-between items-end gap-4 border-t border-white/10 pt-4 bg-gradient-to-t from-black via-black/80 to-transparent">
        
        {/* Social Icons */}
        <div className="flex gap-3 mb-2 md:mb-0">
          <SocialLink href="#" icon={Facebook} color="bg-blue-600" />
          <SocialLink href="#" icon={WhatsAppIcon} color="bg-green-500" />
          <SocialLink href="#" icon={Linkedin} color="bg-blue-700" />
          <SocialLink href="#" icon={TikTokIcon} color="bg-pink-500" />
        </div>

        <div className="flex flex-col items-end gap-2 w-full md:w-auto max-w-full">
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto flex-nowrap pb-4 md:pb-0 justify-start md:justify-end [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] px-1 touch-pan-x pointer-events-auto">
             {['hero', 'explorer', 'breadboard', 'led', 'resistor', 'lcd'].map((s) => (
               <button
                 key={s}
                 onClick={() => setSection(s as any)}
                 className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest transition-all whitespace-nowrap flex-shrink-0 ${
                   currentSection === s 
                     ? 'bg-cyan-500 text-black font-bold shadow-[0_0_10px_rgba(0,243,255,0.5)]' 
                     : 'bg-white/5 text-gray-400 hover:bg-white/10'
                 }`}
               >
                 {t(`sections.${s}` === 'sections.hero' ? 'title' : `sections.${s}`)}
               </button>
             ))}
          </div>
          <p className="text-[10px] text-gray-500 font-mono text-center md:text-right w-full md:w-auto">
            {t('footer')}
          </p>
        </div>
      </footer>
    </div>
  );
}

// Typewriter Effect Component
function TypewriterText({ text, className }: { text: string, className?: string }) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [text]);

  return <span className={className}>{displayedText}<span className="animate-pulse">_</span></span>;
}
