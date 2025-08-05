export interface UserProfile {
  name: string;
  email: string;
}

export interface GameState {
  isLoggedIn: boolean;
  userProfile: UserProfile | null;
  discoveredElements: string[];
  gameStarted: boolean;
}

export interface FusionCombination {
  inputs: string[];
  result: string;
  explanation: string;
}