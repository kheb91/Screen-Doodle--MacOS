
import React from 'react';

type IconProps = {
  className?: string;
};

export const BrushIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9.06 11.9 3.42 17.53a2.83 2.83 0 0 0 4 4L13.1 15.8" />
    <path d="M22 7.04c-1.25-1.25-2.75-2-4-2-2.22 0-4 1.78-4 4 0 1.25.75 2.75 2 4 .5.5.97.97 1.41 1.41L19 12l2.82-2.82c.56-.56.9-1.3.9-2.12Z" />
  </svg>
);

export const EraserIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" />
    <path d="M22 21H7" />
    <path d="m5 12 5 5" />
  </svg>
);

export const TrashIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 6h18" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

export const XIcon: React.FC<IconProps> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className={className} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

export const PaletteIcon: React.FC<IconProps> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.47-1.125-.29-.289-.68-.469-1.09-.469-.53 0-1.02.203-1.38.562-.36.36-.85.563-1.38.563-.53 0-1.02-.203-1.38-.562-.36-.36-.85-.563-1.38.563s-.85.203-1.38-.562c-.36-.36-.85-.563-1.38-.563-.53 0-1.02.203-1.38.562-.36.36-.85.563-1.38.563s-.85.203-1.38-.562C3.1 16.2 3.1 15 3.1 13.8c0-.53.203-1.02.562-1.38.36-.36.563-.85.563-1.38s-.203-1.02-.562-1.38c-.36-.36-.563-.85-.563-1.38C3.1 8.2 3.1 7 4.3 5.8c1.2-1.2 2.4-1.2 3.6-1.2.53 0 1.02.203 1.38.562.36.36.85.563 1.38.563s1.02-.203 1.38-.562c.36-.36.85-.563 1.38-.563s1.02.203 1.38-.562c.36-.36.85-.563 1.38-.563.926 0 1.648.746 1.648 1.688 0 .437-.18.835-.47 1.125-.29.289-.68.469-1.09.469-.53 0-1.02.203-1.38.562-.36.36-.85.563-1.38.563-.53 0-1.02.203-1.38.562s-.85.203-1.38-.562c-.36-.36-.85-.563-1.38-.563"/>
  </svg>
);
