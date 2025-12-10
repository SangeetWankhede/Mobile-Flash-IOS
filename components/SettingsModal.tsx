import React from 'react';
import { X, Check } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  categoriesSelected: boolean;
  setCategoriesSelected: (val: boolean) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ 
  isOpen, 
  onClose, 
  categoriesSelected, 
  setCategoriesSelected 
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-[90%] max-w-sm rounded-xl shadow-2xl overflow-hidden animate-scale-up">
        <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 flex justify-between items-center">
          <h3 className="font-semibold text-gray-800">Settings</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6 space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Firmware Category</label>
            <div 
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all flex items-center justify-between ${
                categoriesSelected 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:border-blue-300'
              }`}
              onClick={() => setCategoriesSelected(!categoriesSelected)}
            >
              <div>
                <p className="font-medium text-gray-900">ECU Firmware v2.4</p>
                <p className="text-xs text-gray-500">Essential Engine Updates</p>
              </div>
              {categoriesSelected && <div className="bg-blue-500 text-white p-1 rounded-full"><Check size={12} /></div>}
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};