import React from 'react';
import { Power, Smartphone, Loader2 } from 'lucide-react';
import { DeviceState } from '../types';

interface MainControlsProps {
  deviceState: DeviceState;
  onConnect: () => void;
  onFlash: () => void;
  canFlash: boolean;
}

export const MainControls: React.FC<MainControlsProps> = ({ 
  deviceState, 
  onConnect, 
  onFlash,
  canFlash
}) => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center space-y-16 py-10">
      {/* Connect Button */}
      <div className="flex flex-col items-center gap-4">
        <button 
          onClick={onConnect}
          className={`relative group rounded-full w-24 h-24 flex items-center justify-center shadow-lg transition-all duration-300 ${
            deviceState.isConnected 
              ? 'bg-green-500 shadow-green-200' 
              : 'bg-blue-600 shadow-blue-200 hover:scale-105 active:scale-95'
          }`}
        >
          {deviceState.isConnected ? (
             <div className="absolute inset-0 rounded-full border-4 border-white/30 animate-pulse"></div>
          ) : null}
          <Power size={36} className="text-white" />
        </button>
        <span className="text-sm font-medium text-gray-700">
          {deviceState.isConnected ? 'Connected' : 'Connect'}
        </span>
      </div>

      {/* Flash Button */}
      <div className="flex flex-col items-center gap-4">
        <button 
          onClick={onFlash}
          disabled={!canFlash || deviceState.isFlashing}
          className={`rounded-xl p-4 transition-all duration-300 ${
            canFlash 
              ? 'text-blue-600 bg-blue-50 hover:bg-blue-100 ring-2 ring-blue-100' 
              : 'text-gray-300 bg-transparent cursor-not-allowed'
          }`}
        >
          {deviceState.isFlashing ? (
            <Loader2 size={32} className="animate-spin" />
          ) : (
            <Smartphone size={32} strokeWidth={1.5} />
          )}
        </button>
        <span className={`text-sm ${canFlash ? 'text-blue-600 font-medium' : 'text-gray-400'}`}>
          {deviceState.isFlashing ? 'Flashing...' : 'Flash'}
        </span>
      </div>
      
      {/* Progress Bar (Visible only when flashing) */}
      {deviceState.isFlashing && (
        <div className="w-64 h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-300 ease-out"
            style={{ width: `${deviceState.progress}%` }}
          />
        </div>
      )}
    </div>
  );
};