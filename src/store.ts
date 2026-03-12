import { create } from 'zustand';

interface AppState {
  language: 'en' | 'ar';
  setLanguage: (lang: 'en' | 'ar') => void;
  selectedComponent: string | null;
  setSelectedComponent: (component: string | null) => void;
  isLoaded: boolean;
  setIsLoaded: (loaded: boolean) => void;
  isCircuitBuilt: boolean;
  setCircuitBuilt: (built: boolean) => void;
  ledColor: 'red' | 'yellow' | 'blue' | 'green';
  setLedColor: (color: 'red' | 'yellow' | 'blue' | 'green') => void;
  currentSection: 'hero' | 'explorer' | 'breadboard' | 'led' | 'resistor' | 'lcd';
  setSection: (section: 'hero' | 'explorer' | 'breadboard' | 'led' | 'resistor' | 'lcd') => void;
  resistorBands: string[];
  setResistorBands: (bands: string[]) => void;
  resistorBandCount: 4 | 5;
  setResistorBandCount: (count: 4 | 5) => void;
  isResistorCalculatorOpen: boolean;
  setResistorCalculatorOpen: (isOpen: boolean) => void;
  isLedOpen: boolean;
  setLedOpen: (isOpen: boolean) => void;
  isBreadboardOpen: boolean;
  setBreadboardOpen: (isOpen: boolean) => void;
  isExplorerOpen: boolean;
  setExplorerOpen: (isOpen: boolean) => void;
  isSpecsOpen: boolean;
  setSpecsOpen: (isOpen: boolean) => void;
  isLcdOpen: boolean;
  setLcdOpen: (isOpen: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  language: 'en',
  setLanguage: (lang) => set({ language: lang }),
  currentSection: 'hero',
  setSection: (section) => set({ 
    currentSection: section, 
    selectedComponent: null, 
    isCircuitBuilt: false, 
    isResistorCalculatorOpen: false, // Default closed
    isLedOpen: false, // Default closed
    isBreadboardOpen: false, // Default closed
    isExplorerOpen: false, // Default closed
    isSpecsOpen: false, // Default closed
    isLcdOpen: false // Default closed
  }),
  selectedComponent: null,
  setSelectedComponent: (component) => set({ selectedComponent: component, isExplorerOpen: !!component }), // Auto-open explorer if component selected
  isLoaded: false,
  setIsLoaded: (loaded) => set({ isLoaded: loaded }),
  isCircuitBuilt: false,
  setCircuitBuilt: (built) => set({ isCircuitBuilt: built }),
  ledColor: 'red',
  setLedColor: (color) => set({ ledColor: color }),
  resistorBands: ['brown', 'black', 'red', 'gold'], // Default 1k Ohm 5%
  setResistorBands: (bands) => set({ resistorBands: bands }),
  resistorBandCount: 4,
  setResistorBandCount: (count) => {
      // Reset to defaults when switching count
      const defaults = count === 4 
        ? ['brown', 'black', 'red', 'gold'] 
        : ['brown', 'black', 'black', 'brown', 'brown'];
      set({ resistorBandCount: count, resistorBands: defaults });
  },
  isResistorCalculatorOpen: false,
  setResistorCalculatorOpen: (isOpen) => set({ isResistorCalculatorOpen: isOpen }),
  isLedOpen: false,
  setLedOpen: (isOpen) => set({ isLedOpen: isOpen }),
  isBreadboardOpen: false,
  setBreadboardOpen: (isOpen) => set({ isBreadboardOpen: isOpen }),
  isExplorerOpen: false,
  setExplorerOpen: (isOpen) => set({ isExplorerOpen: isOpen }),
  isSpecsOpen: false,
  setSpecsOpen: (isOpen) => set({ isSpecsOpen: isOpen }),
  isLcdOpen: false,
  setLcdOpen: (isOpen) => set({ isLcdOpen: isOpen }),
}));
