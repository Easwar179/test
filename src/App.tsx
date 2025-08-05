import React, { useState, useEffect } from 'react';
import { Sparkles, Trophy, User, Mail, Play, Zap, Star } from 'lucide-react';
import GameInterface from './components/GameInterface';
import LoginForm from './components/LoginForm';
import { GameState, UserProfile } from './types/game';

function App() {
  const [gameState, setGameState] = useState<GameState>({
    isLoggedIn: false,
    userProfile: null,
    discoveredElements: [],
    gameStarted: false
  });

  const handleLogin = (name: string, email: string) => {
    const userProfile: UserProfile = { name, email };
    
    // Load existing progress
    const savedProgress = localStorage.getItem(`gcc-fusion-${email}`);
    const discoveredElements = savedProgress ? JSON.parse(savedProgress) : [];
    
    setGameState({
      isLoggedIn: true,
      userProfile,
      discoveredElements,
      gameStarted: true
    });
  };

  const updateDiscoveredElements = (elements: string[]) => {
    if (gameState.userProfile) {
      localStorage.setItem(`gcc-fusion-${gameState.userProfile.email}`, JSON.stringify(elements));
      setGameState(prev => ({
        ...prev,
        discoveredElements: elements
      }));
    }
  };

  if (!gameState.isLoggedIn) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <GameInterface 
        userProfile={gameState.userProfile!}
        discoveredElements={gameState.discoveredElements}
        onUpdateDiscoveredElements={updateDiscoveredElements}
      />
    </div>
  );
}

export default App;