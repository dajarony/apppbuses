
import React from 'react';
import { MicIcon } from './icons';

interface MicButtonProps {
  isListening: boolean;
  onStart: () => void;
  onStop: () => void;
  disabled?: boolean;
}

export const MicButton: React.FC<MicButtonProps> = ({ isListening, onStart, onStop, disabled }) => {
  const handleClick = () => {
    if (isListening) {
      onStop();
    } else {
      onStart();
    }
  };

  const buttonClasses = `
    p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900
    ${isListening 
      ? 'bg-red-500 hover:bg-red-600 text-white focus:ring-red-400' 
      : 'bg-gray-600 hover:bg-gray-500 text-gray-200 focus:ring-cyan-500'
    }
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
  `;

  return (
    <button
      type="button"
      onClick={handleClick}
      className={buttonClasses}
      disabled={disabled}
      aria-label={isListening ? 'Stop listening' : 'Start listening'}
    >
      <MicIcon className={`h-5 w-5 ${isListening ? 'animate-pulse' : ''}`} />
    </button>
  );
};
