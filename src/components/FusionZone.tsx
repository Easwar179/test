import React, { useState, useRef } from 'react';
import { Zap, Sparkles, Eye, MapPin, Users, Target, Building, Shield } from 'lucide-react';
import ElementCard from './ElementCard';

interface FusionZoneProps {
  availableElements: string[];
  onFusion: (element1: string, element2: string) => void;
  fusionAnimation: boolean;
  errorAnimation: boolean;
  fusionResult: { element: string; explanation: string } | null;
}

const getElementIcon = (element: string) => {
  const iconMap: { [key: string]: React.ComponentType<any> } = {
    'Vision': Eye,
    'India': MapPin,
    'Talent': Users,
    'Strategy': Target,
    'Infrastructure': Building,
    'Compliance': Shield,
  };
  
  return iconMap[element] || Sparkles;
};
const FusionZone: React.FC<FusionZoneProps> = ({
  availableElements,
  onFusion,
  fusionAnimation,
  errorAnimation,
  fusionResult,
}) => {
  const [dropZone1, setDropZone1] = useState<string | null>(null);
  const [dropZone2, setDropZone2] = useState<string | null>(null);
  const [dropZone3, setDropZone3] = useState<string | null>(null);
  const [dragOver1, setDragOver1] = useState(false);
  const [dragOver2, setDragOver2] = useState(false);
  const [dragOver3, setDragOver3] = useState(false);
  const fusionZoneRef = useRef<HTMLDivElement>(null);

  const handleDragOver = (e: React.DragEvent, zone: number) => {
    e.preventDefault();
    if (zone === 1) {
      setDragOver1(true);
    } else if (zone === 2) {
      setDragOver2(true);
    } else {
      setDragOver3(true);
    }
  };

  const handleDragLeave = (zone: number) => {
    if (zone === 1) {
      setDragOver1(false);
    } else if (zone === 2) {
      setDragOver2(false);
    } else {
      setDragOver3(false);
    }
  };

  const handleDrop = (e: React.DragEvent, zone: number) => {
    e.preventDefault();
    const element = e.dataTransfer.getData('text/plain');
    
    if (zone === 1) {
      setDropZone1(element);
      setDragOver1(false);
    } else if (zone === 2) {
      setDropZone2(element);
      setDragOver2(false);
    } else {
      setDropZone3(element);
      setDragOver3(false);
    }
  };

  const handleFusionAttempt = () => {
    const zones = [dropZone1, dropZone2, dropZone3].filter(Boolean);
    const uniqueZones = [...new Set(zones)];
    
    if (uniqueZones.length >= 2 && uniqueZones.length === zones.length) {
      onFusion(uniqueZones[0]!, uniqueZones[1]!, uniqueZones[2] || undefined);
    }
  };

  const clearZones = () => {
    setDropZone1(null);
    setDropZone2(null);
    setDropZone3(null);
    setDragOver1(false);
    setDragOver2(false);
    setDragOver3(false);
  };

  return (
    <div className="space-y-6">
      {/* Fusion Zone */}
      <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 relative min-h-[400px]">
        <h2 className="text-2xl font-bold text-center mb-12 flex items-center justify-center space-x-2">
          <Zap className="w-6 h-6 text-yellow-400" />
          <span>Fusion Zone</span>
          <Zap className="w-6 h-6 text-yellow-400" />
        </h2>

        <div 
          ref={fusionZoneRef}
          className={`flex items-center justify-center space-x-8 mb-12 transition-all duration-500 ${
            fusionAnimation ? 'transform scale-110' : ''
          } ${errorAnimation ? 'animate-shake' : ''}`}
        >
          {/* Drop Zone 1 */}
          <div className="flex flex-col items-center space-y-4">
            <div 
              className={`w-32 h-20 border-2 border-dashed rounded-xl flex items-center justify-center transition-all duration-300 ${
                dragOver1 
                  ? 'border-pink-400 bg-pink-400/20 scale-105' 
                  : dropZone1 
                    ? 'border-green-400 bg-green-400/10' 
                    : 'border-gray-600 bg-gray-800/30 hover:border-pink-400'
              }`}
              onDragOver={(e) => handleDragOver(e, 1)}
              onDragLeave={() => handleDragLeave(1)}
              onDrop={(e) => handleDrop(e, 1)}
            >
              {dropZone1 ? (
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    {React.createElement(getElementIcon(dropZone1), { className: "w-4 h-4 text-white" })}
                    <span className="text-xs font-medium text-white">{dropZone1}</span>
                  </div>
                  <div className="text-xs text-gray-400">Ready</div>
                </div>
              ) : (
                <div className="text-center">
                  <Sparkles className="w-4 h-4 text-gray-500 mx-auto mb-1" />
                  <span className="text-gray-500 text-xs">Element 1</span>
                </div>
              )}
            </div>
          </div>

          {/* Plus Symbol */}
          <div className="text-3xl font-bold text-gray-400 animate-pulse">+</div>

          {/* Drop Zone 2 */}
          <div className="flex flex-col items-center space-y-4">
            <div 
              className={`w-32 h-20 border-2 border-dashed rounded-xl flex items-center justify-center transition-all duration-300 ${
                dragOver2 
                  ? 'border-pink-400 bg-pink-400/20 scale-105' 
                  : dropZone2 
                    ? 'border-green-400 bg-green-400/10' 
                    : 'border-gray-600 bg-gray-800/30 hover:border-pink-400'
              }`}
              onDragOver={(e) => handleDragOver(e, 2)}
              onDragLeave={() => handleDragLeave(2)}
              onDrop={(e) => handleDrop(e, 2)}
            >
              {dropZone2 ? (
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    {React.createElement(getElementIcon(dropZone2), { className: "w-4 h-4 text-white" })}
                    <span className="text-xs font-medium text-white">{dropZone2}</span>
                  </div>
                  <div className="text-xs text-gray-400">Ready</div>
                </div>
              ) : (
                <div className="text-center">
                  <Sparkles className="w-4 h-4 text-gray-500 mx-auto mb-1" />
                  <span className="text-gray-500 text-xs">Element 2</span>
                </div>
              )}
            </div>
          </div>

          {/* Plus Symbol */}
          <div className="text-3xl font-bold text-gray-400 animate-pulse">+</div>

          {/* Drop Zone 3 (Optional) */}
          <div className="flex flex-col items-center space-y-4">
            <div 
              className={`w-32 h-20 border-2 border-dashed rounded-xl flex items-center justify-center transition-all duration-300 ${
                dragOver3 
                  ? 'border-pink-400 bg-pink-400/20 scale-105' 
                  : dropZone3 
                    ? 'border-green-400 bg-green-400/10' 
                    : 'border-gray-600 bg-gray-800/30 hover:border-pink-400 opacity-60'
              }`}
              onDragOver={(e) => handleDragOver(e, 3)}
              onDragLeave={() => handleDragLeave(3)}
              onDrop={(e) => handleDrop(e, 3)}
            >
              {dropZone3 ? (
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 mb-1">
                    {React.createElement(getElementIcon(dropZone3), { className: "w-4 h-4 text-white" })}
                    <span className="text-xs font-medium text-white">{dropZone3}</span>
                  </div>
                  <div className="text-xs text-gray-400">Ready</div>
                </div>
              ) : (
                <div className="text-center">
                  <Sparkles className="w-4 h-4 text-gray-500 mx-auto mb-1" />
                  <span className="text-gray-500 text-xs">Element 3</span>
                  <div className="text-xs text-gray-500">(Optional)</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Fusion Button */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleFusionAttempt}
            disabled={
              !dropZone1 || !dropZone2 || 
              (dropZone1 === dropZone2) || 
              (dropZone1 === dropZone3) || 
              (dropZone2 === dropZone3)
            }
            className="px-10 py-4 bg-gradient-to-r from-pink-500 to-blue-500 text-white font-semibold rounded-xl hover:from-pink-600 hover:to-blue-600 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 shadow-lg text-lg"
          >
            <span className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Fuse Elements</span>
            </span>
          </button>
          
          <button
            onClick={clearZones}
            className="px-8 py-4 bg-gray-700 hover:bg-gray-600 text-white rounded-xl transition-all duration-300 text-lg"
          >
            Clear
          </button>
        </div>

        {/* Fusion Animation Overlay */}
        {fusionAnimation && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-2xl">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-pulse mb-4 mx-auto">
                <Sparkles className="w-12 h-12 text-white animate-spin" />
              </div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-2">Discovery!</h3>
              <p className="text-lg text-white">{fusionResult?.element}</p>
            </div>
          </div>
        )}
      </div>

      {/* Fusion Result Popup */}
      {fusionResult && (
        <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 backdrop-blur-sm rounded-2xl p-6 border border-yellow-600/50 animate-pulse">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-yellow-400 mb-2">{fusionResult.element}</h3>
              <p className="text-gray-200 leading-relaxed">{fusionResult.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {errorAnimation && (
        <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-red-900/90 backdrop-blur-sm text-white px-6 py-3 rounded-lg border border-red-600 animate-bounce">
          No synergy detected. Try different combinations!
        </div>
      )}
    </div>
  );
};

export default FusionZone;