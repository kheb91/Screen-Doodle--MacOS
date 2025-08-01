
import React, { useRef, useEffect, useImperativeHandle, forwardRef } from 'react';

interface DoodleCanvasProps {
  color: string;
  lineWidth: number;
  isErasing: boolean;
  isVisible?: boolean;
}

export interface DoodleCanvasRef {
  clearCanvas: () => void;
}

const DoodleCanvas = forwardRef<DoodleCanvasRef, DoodleCanvasProps>((props, ref) => {
  const { color, lineWidth, isErasing, isVisible = true } = props;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  const getCanvasContext = () => {
    return canvasRef.current?.getContext('2d');
  };

  const setCanvasDimensions = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
  };

  const getEventCoordinates = (event: MouseEvent | TouchEvent): { x: number; y: number } | null => {
    if (event instanceof MouseEvent) {
      return { x: event.clientX, y: event.clientY };
    }
    if (event.touches && event.touches.length > 0) {
      return { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }
    return null;
  };
  
  const startDrawing = (event: MouseEvent | TouchEvent) => {
    const coords = getEventCoordinates(event);
    if (!coords) return;
    
    isDrawing.current = true;
    lastPos.current = coords;
    
    // Remove Electron communication for now to debug
    // if (typeof window !== 'undefined' && (window as any).electronAPI) {
    //   (window as any).electronAPI.setClickThrough(false);
    // }
  };

  const draw = (event: MouseEvent | TouchEvent) => {
    if (!isDrawing.current) return;
    
    const coords = getEventCoordinates(event);
    if (!coords) return;

    const ctx = getCanvasContext();
    if (ctx && lastPos.current) {
      ctx.beginPath();
      if (isErasing) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineWidth = lineWidth * 2; // Make eraser bigger
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = color;
        ctx.lineWidth = lineWidth;
      }
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(lastPos.current.x, lastPos.current.y);
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    }
    lastPos.current = coords;
  };

  const stopDrawing = () => {
    isDrawing.current = false;
    lastPos.current = null;
    
    // Remove Electron communication for now to debug
    // if (typeof window !== 'undefined' && (window as any).electronAPI) {
    //   (window as any).electronAPI.setClickThrough(true);
    // }
  };

  useImperativeHandle(ref, () => ({
    clearCanvas: () => {
      const canvas = canvasRef.current;
      const ctx = getCanvasContext();
      if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  }));

  useEffect(() => {
    setCanvasDimensions();
    window.addEventListener('resize', setCanvasDimensions);
    
    const canvas = canvasRef.current;
    if(canvas) {
      canvas.addEventListener('mousedown', startDrawing);
      canvas.addEventListener('mousemove', draw);
      canvas.addEventListener('mouseup', stopDrawing);
      canvas.addEventListener('mouseleave', stopDrawing);

      canvas.addEventListener('touchstart', startDrawing, { passive: false });
      canvas.addEventListener('touchmove', draw, { passive: false });
      canvas.addEventListener('touchend', stopDrawing);
    }

    return () => {
      window.removeEventListener('resize', setCanvasDimensions);
      if(canvas) {
        canvas.removeEventListener('mousedown', startDrawing);
        canvas.removeEventListener('mousemove', draw);
        canvas.removeEventListener('mouseup', stopDrawing);
        canvas.removeEventListener('mouseleave', stopDrawing);

        canvas.removeEventListener('touchstart', startDrawing);
        canvas.removeEventListener('touchmove', draw);
        canvas.removeEventListener('touchend', stopDrawing);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [color, lineWidth, isErasing]);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed top-0 left-0 w-full h-full z-40 cursor-crosshair ${isVisible ? 'block' : 'hidden'}`}
      style={{ touchAction: 'none' }}
    />
  );
});

DoodleCanvas.displayName = 'DoodleCanvas';

export default DoodleCanvas;
