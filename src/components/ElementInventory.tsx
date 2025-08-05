import React from 'react';
import { Package, X, Lock } from 'lucide-react';
import ElementCard from './ElementCard';

interface ElementInventoryProps {
  discoveredElements: string[];
  totalElements: number;
  onClose: () => void;
}

const ElementInventory: React.FC<ElementInventoryProps> = ({
  discoveredElements,
  totalElements,
  onClose,
}) => {
  const lockedCount = totalElements - discoveredElements.length;

  return (
    <div className="bg-gray-900/90 backdrop-blur-lg rounded-2xl p-6 border border-gray-700 max-h-96 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Package className="w-5 h-5 text-pink-400" />
          <h3 className="text-xl font-semibold">Element Inventory</h3>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-800 rounded-lg transition-colors duration-200"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
          <span>Progress</span>
          <span>{discoveredElements.length}/{totalElements}</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-pink-500 to-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(discoveredElements.length / totalElements) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-medium text-green-400 mb-2">
            Discovered Elements ({discoveredElements.length})
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {discoveredElements.map((element) => (
              <ElementCard
                key={element}
                element={element}
                isDraggable={false}
              />
            ))}
          </div>
        </div>

        {discoveredElements.length < 100 && (
          <div>
            <h4 className="text-sm font-medium text-gray-500 mb-2">
              Undiscovered Elements ({100 - discoveredElements.length})
            </h4>
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: Math.min(12, 100 - discoveredElements.length) }).map((_, index) => (
                <ElementCard
                  key={`locked-${index}`}
                  element=""
                  isDraggable={false}
                  isLocked={true}
                />
              ))}
              {100 - discoveredElements.length > 12 && (
                <div className="col-span-4 text-center text-xs text-gray-500 mt-2">
                  ...and {100 - discoveredElements.length - 12} more to discover!
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ElementInventory;