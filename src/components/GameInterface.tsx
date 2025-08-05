import React, { useState, useRef, useEffect } from 'react';
import { Trophy, Sparkles, Package, RotateCcw, Star } from 'lucide-react';
import FusionZone from './FusionZone';
import ElementCard from './ElementCard';
import ElementInventory from './ElementInventory';
import Leaderboard from './Leaderboard';
import WelcomeMessage from './WelcomeMessage';
import { UserProfile } from '../types/game';
import { INITIAL_ELEMENTS, FUSION_COMBINATIONS } from '../data/gameData';
import { playSuccessSound, playErrorSound } from '../utils/audio';

interface GameInterfaceProps {
  userProfile: UserProfile;
  discoveredElements: string[];
  onUpdateDiscoveredElements: (elements: string[]) => void;
}

const GameInterface: React.FC<GameInterfaceProps> = ({
  userProfile,
  discoveredElements,
  onUpdateDiscoveredElements,
}) => {
  const [showWelcome, setShowWelcome] = useState(true);
  const [inventoryOpen, setInventoryOpen] = useState(false);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [fusionResult, setFusionResult] = useState<{ element: string; explanation: string } | null>(null);
  const [fusionAnimation, setFusionAnimation] = useState(false);
  const [errorAnimation, setErrorAnimation] = useState(false);

  const allAvailableElements = [...INITIAL_ELEMENTS, ...discoveredElements];

  useEffect(() => {
    if (showWelcome) {
      const timer = setTimeout(() => setShowWelcome(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showWelcome]);

  const handleFusion = (element1: string, element2: string, element3?: string) => {
    const inputElements = element3 ? [element1, element2, element3] : [element1, element2];
    
    const combination = FUSION_COMBINATIONS.find(
      combo => 
        combo.inputs.length === inputElements.length &&
        combo.inputs.every(input => inputElements.includes(input)) &&
        inputElements.every(input => combo.inputs.includes(input))
    );

    if (combination && !discoveredElements.includes(combination.result)) {
      // Success
      setFusionAnimation(true);
      setFusionResult({
        element: combination.result,
        explanation: combination.explanation
      });
      
      const newDiscoveredElements = [...discoveredElements, combination.result];
      onUpdateDiscoveredElements(newDiscoveredElements);
      
      playSuccessSound();
      
      setTimeout(() => {
        setFusionAnimation(false);
        setFusionResult(null);
      }, 4000);
    } else {
      // Failure
      setErrorAnimation(true);
      playErrorSound();
      
      setTimeout(() => {
        setErrorAnimation(false);
      }, 600);
    }
  };

  if (showWelcome) {
    return <WelcomeMessage userName={userProfile.name} />;
  }

  return (
    <div className="min-h-screen bg-black text-white p-4">
      {/* Header */}
      <header className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Star className="w-6 h-6 text-pink-400" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-blue-400 bg-clip-text text-transparent">
              GCC Alchemist
            </h1>
          </div>
          <div className="text-gray-400">
            Welcome, {userProfile.name}!
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-400">
            Discovered: {discoveredElements.length}/100
          </div>
          <button
            onClick={() => setInventoryOpen(!inventoryOpen)}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-blue-500 rounded-lg hover:from-pink-600 hover:to-blue-600 transition-all duration-300"
          >
            <Package className="w-4 h-4" />
            <span>Inventory</span>
          </button>
          <button
            onClick={() => setLeaderboardOpen(!leaderboardOpen)}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-all duration-300"
          >
            <Trophy className="w-4 h-4" />
            <span>Leaderboard</span>
          </button>
        </div>
      </header>

      <div className="flex gap-6">
        {/* Left Side - Foundational Elements */}
        <div className="w-80">
          <div className="bg-gray-900/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto">
            <h2 className="text-xl font-semibold mb-6 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-pink-400" />
              <span>Foundational Elements</span>
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {INITIAL_ELEMENTS.map((element) => (
                <ElementCard
                  key={element}
                  element={element}
                  isDraggable={true}
                />
              ))}
            </div>
            
            {/* Discovered Elements Preview */}
            {discoveredElements.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm font-medium text-green-400 mb-3">
                  Discovered Elements ({discoveredElements.length})
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {discoveredElements.map((element) => (
                    <ElementCard
                      key={element}
                      element={element}
                      isDraggable={true}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Fusion Zone */}
        <div className="flex-1">
          <FusionZone
            availableElements={allAvailableElements}
            onFusion={handleFusion}
            fusionAnimation={fusionAnimation}
            errorAnimation={errorAnimation}
            fusionResult={fusionResult}
          />
        </div>

        {/* Far Right - Sidebar */}
        <div className="w-72 space-y-4">
          {inventoryOpen && (
            <ElementInventory
              discoveredElements={discoveredElements}
              totalElements={50}
              onClose={() => setInventoryOpen(false)}
            />
          )}
          
          {leaderboardOpen && (
            <Leaderboard
              currentUser={userProfile}
              onClose={() => setLeaderboardOpen(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default GameInterface;