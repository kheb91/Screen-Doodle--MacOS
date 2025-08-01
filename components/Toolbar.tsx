
import React from 'react';
import { BrushIcon, EraserIcon, TrashIcon, XIcon, PaletteIcon } from './icons';

interface ToolbarProps {
  doodleActive: boolean;
  onToggleDoodle: () => void;
  color: string;
  setColor: (color: string) => void;
  lineWidth: number;
  setLineWidth: (width: number) => void;
  isErasing: boolean;
  setIsErasing: (erasing: boolean) => void;
  onClear: () => void;
}

const COLORS = ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#3B82F6', '#8B5CF6', '#EC4899', '#1F2937'];

const Toolbar: React.FC<ToolbarProps> = ({
  doodleActive,
  onToggleDoodle,
  color,
  setColor,
  lineWidth,
  setLineWidth,
  isErasing,
  setIsErasing,
  onClear,
}) => {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 bg-white/80 backdrop-blur-md shadow-2xl rounded-full p-2 transition-all duration-300 ease-in-out">
        <button
          onClick={onToggleDoodle}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
            doodleActive ? 'bg-blue-500 text-white shadow-lg scale-110' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
          }`}
          aria-label={doodleActive ? 'Deactivate Doodle Mode' : 'Activate Doodle Mode'}
        >
          {doodleActive ? <XIcon className="w-7 h-7" /> : <BrushIcon className="w-7 h-7" />}
        </button>

        {doodleActive && (
          <div className="flex items-center gap-3 pr-4 pl-2 animate-fade-in">
            {/* Color Palette */}
            <div className="flex items-center gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setColor(c);
                    setIsErasing(false);
                  }}
                  className={`w-8 h-8 rounded-full transition-transform duration-150 ${
                    color === c && !isErasing ? 'ring-2 ring-offset-2 ring-blue-500 scale-110' : 'hover:scale-110'
                  }`}
                  style={{ backgroundColor: c }}
                  aria-label={`Set color to ${c}`}
                />
              ))}
            </div>

            {/* Separator */}
            <div className="w-px h-8 bg-slate-300"></div>

            {/* Brush Size Slider */}
            <div className="flex items-center gap-2 group">
              <BrushIcon className={`w-6 h-6 ${isErasing ? 'text-slate-400' : 'text-blue-500'}`} />
              <input
                type="range"
                min="1"
                max="50"
                value={lineWidth}
                onChange={(e) => setLineWidth(Number(e.target.value))}
                className="w-24 cursor-pointer"
                aria-label="Brush size"
              />
            </div>

            {/* Separator */}
            <div className="w-px h-8 bg-slate-300"></div>
            
            {/* Eraser and Clear Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsErasing(!isErasing)}
                className={`p-2 rounded-full transition-colors ${
                  isErasing ? 'bg-blue-500 text-white' : 'hover:bg-slate-200 text-slate-600'
                }`}
                aria-label="Toggle eraser"
              >
                <EraserIcon className="w-6 h-6" />
              </button>
              <button
                onClick={onClear}
                className="p-2 rounded-full hover:bg-slate-200 text-slate-600 transition-colors"
                aria-label="Clear canvas"
              >
                <TrashIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Toolbar;
