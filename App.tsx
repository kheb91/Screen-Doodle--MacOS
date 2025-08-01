
import React, { useState, useCallback, useRef, useEffect } from 'react';
import DoodleCanvas from './components/DoodleCanvas';
import Toolbar from './components/Toolbar';
import type { DoodleCanvasRef } from './components/DoodleCanvas';

const App: React.FC = () => {
  const [doodleActive, setDoodleActive] = useState(false);
  const [color, setColor] = useState('#EF4444'); // default red
  const [lineWidth, setLineWidth] = useState(5);
  const [isErasing, setIsErasing] = useState(false);
  const [isElectron, setIsElectron] = useState(false);

  const canvasRef = useRef<DoodleCanvasRef>(null);

  useEffect(() => {
    // Check if running in Electron
    const electronCheck = typeof window !== 'undefined' && (window as any).electronAPI;
    setIsElectron(!!electronCheck);
    
    // In Electron, auto-activate doodle mode
    if (electronCheck) {
      setDoodleActive(true);
    }
  }, []);

  // Handle click-through when not drawing
  useEffect(() => {
    if (isElectron && typeof window !== 'undefined' && (window as any).electronAPI) {
      // For now, always allow interaction during development
      (window as any).electronAPI.setClickThrough(false);
    }
  }, [doodleActive, isElectron]);

  const handleClearCanvas = useCallback(() => {
    canvasRef.current?.clearCanvas();
  }, []);

  const handleToggleDoodle = () => {
    setDoodleActive((prev: boolean) => !prev);
  }

  const handleToggleDoodleAndClear = () => {
    if (doodleActive) {
      handleClearCanvas();
    }
    setDoodleActive((prev: boolean) => !prev);
  }

  return (
    <div className={`w-full h-full font-sans ${isElectron ? 'electron-overlay' : ''} ${doodleActive ? 'drawing-active' : ''}`}>
      {/* The sample page content has been removed to make the app a transparent overlay. */}
      
      <DoodleCanvas 
        ref={canvasRef}
        color={color}
        lineWidth={lineWidth}
        isErasing={isErasing}
        isVisible={doodleActive}
      />
      
      <div style={{ pointerEvents: 'auto' }}>
        <Toolbar
          doodleActive={doodleActive}
          onToggleDoodle={handleToggleDoodle}
          color={color}
          setColor={setColor}
          lineWidth={lineWidth}
          setLineWidth={setLineWidth}
          isErasing={isErasing}
          setIsErasing={setIsErasing}
          onClear={handleClearCanvas}
        />
      </div>
    </div>
  );
};

export default App;
