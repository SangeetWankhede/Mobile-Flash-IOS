import React, { useState, useEffect } from 'react';
import { Settings, Info } from 'lucide-react';
import { Footer } from './components/Footer';
import { MainControls } from './components/MainControls';
import { SettingsModal } from './components/SettingsModal';
import { getTroubleshootingAdvice } from './services/geminiService';
import { DeviceState } from './types';

const App: React.FC = () => {
  // Application State
  const [deviceState, setDeviceState] = useState<DeviceState>({
    isConnected: false,
    isFlashing: false,
    progress: 0,
  });
  
  const [categoriesSelected, setCategoriesSelected] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Handlers
  const handleConnect = () => {
    // Simulate connection delay
    setDeviceState(prev => ({ ...prev, isConnected: !prev.isConnected }));
  };

  const handleFlash = () => {
    if (!deviceState.isConnected || !categoriesSelected) return;

    setDeviceState(prev => ({ ...prev, isFlashing: true, progress: 0 }));

    // Simulate flashing progress
    const interval = setInterval(() => {
      setDeviceState(prev => {
        if (prev.progress >= 100) {
          clearInterval(interval);
          return { ...prev, isFlashing: false, progress: 100 };
        }
        return { ...prev, progress: prev.progress + 5 };
      });
    }, 200);
  };

  const handleAskAI = async (errorMsg: string) => {
    setIsAiLoading(true);
    const advice = await getTroubleshootingAdvice(errorMsg);
    setAiAdvice(advice);
    setIsAiLoading(false);
    
    // Auto-hide advice after 10 seconds
    setTimeout(() => setAiAdvice(null), 10000);
  };

  // derived state
  const canFlash = deviceState.isConnected && categoriesSelected;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-0 sm:p-4">
      {/* Mobile Frame Container */}
      <div className="w-full max-w-md h-[100dvh] sm:h-[850px] bg-white sm:rounded-[3rem] sm:shadow-2xl sm:border-[8px] sm:border-gray-900 overflow-hidden flex flex-col relative">
        
        {/* Dynamic Notch (Desktop Only Aesthetic) */}
        <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 h-7 w-32 bg-gray-900 rounded-b-2xl z-50"></div>

        {/* Header */}
        <header className="pt-12 pb-4 px-6 bg-white z-10">
          <div className="flex items-center justify-between">
            <button className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full">
              {/* Using a generic 'Back' arrow or menu styling if needed, but screenshot implies a root view */}
              {/* <ArrowLeft size={24} /> */}
            </button>
            <h1 className="text-lg font-bold text-gray-900">Mobile Flash V2</h1>
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 -mr-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Settings size={24} />
            </button>
          </div>
        </header>

        {/* Status Bar */}
        <div className="bg-blue-600 w-full py-3 px-6 shadow-md z-10">
          <p className="text-white font-medium text-center text-sm tracking-wide">
            {deviceState.isConnected ? 'Device Ready' : 'Connect Device'}
          </p>
        </div>

        {/* AI Notification Toast */}
        {aiAdvice && (
            <div className="absolute top-32 left-4 right-4 bg-indigo-900 text-white text-sm p-4 rounded-xl shadow-xl z-40 animate-slide-in-top flex gap-3">
              <div className="bg-indigo-700 p-2 rounded-full h-fit">
                <Info size={16} />
              </div>
              <div>
                <p className="font-bold mb-1">AI Assistant</p>
                <p>{aiAdvice}</p>
              </div>
            </div>
        )}
        {isAiLoading && (
           <div className="absolute top-32 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-xs z-40">
             Consulting Gemini...
           </div>
        )}

        {/* Main Content */}
        <MainControls 
          deviceState={deviceState}
          onConnect={handleConnect}
          onFlash={handleFlash}
          canFlash={canFlash}
        />

        {/* Footer */}
        <Footer 
          categoriesSelected={categoriesSelected}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onAskAI={handleAskAI}
        />

        {/* Settings Modal */}
        <SettingsModal 
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          categoriesSelected={categoriesSelected}
          setCategoriesSelected={setCategoriesSelected}
        />

      </div>
    </div>
  );
};

export default App;