import React from 'react';
import { AlertCircle, Wand2 } from 'lucide-react';

interface FooterProps {
  categoriesSelected: boolean;
  onOpenSettings: () => void;
  onAskAI: (error: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ categoriesSelected, onOpenSettings, onAskAI }) => {
  const errorMsg = "No Category selected. Go to Settings and select categories.";

  return (
    <div className="w-full mt-auto">
      {!categoriesSelected && (
        <div className="w-full bg-red-100 text-red-600 px-4 py-2 flex items-center justify-between text-xs sm:text-sm border-t border-red-200">
          <div className="flex items-center gap-2">
            <AlertCircle size={16} />
            <span onClick={onOpenSettings} className="cursor-pointer underline decoration-dotted">
              {errorMsg}
            </span>
          </div>
          <button 
            onClick={() => onAskAI(errorMsg)}
            className="p-1 hover:bg-red-200 rounded-full transition-colors"
            title="Ask AI Assistant"
          >
            <Wand2 size={14} />
          </button>
        </div>
      )}
      
      <div className="w-full bg-white px-6 py-4 flex justify-between items-end text-[10px] text-gray-400 border-t border-gray-100">
        <span>powered by SEDEMAC</span>
        <span>App version: 2.0.0</span>
      </div>
    </div>
  );
};