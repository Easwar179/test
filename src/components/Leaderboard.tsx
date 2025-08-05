import React, { useState, useEffect } from 'react';
import { Trophy, X, Medal, Crown, Award } from 'lucide-react';
import { UserProfile } from '../types/game';

interface LeaderboardEntry {
  name: string;
  email: string;
  discoveries: number;
}

interface LeaderboardProps {
  currentUser: UserProfile;
  onClose: () => void;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ currentUser, onClose }) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    // Get all user progress from localStorage
    const entries: LeaderboardEntry[] = [];
    
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('gcc-fusion-')) {
        const email = key.replace('gcc-fusion-', '');
        const progress = JSON.parse(localStorage.getItem(key) || '[]');
        const discoveries = progress.length;
        
        // For this demo, we'll use the email as name if we don't have the actual name
        // In a real app, you'd store user profiles separately
        entries.push({
          name: email === currentUser.email ? currentUser.name : email.split('@')[0],
          email,
          discoveries
        });
      }
    }

    // Sort by discoveries (descending) and take top 5
    const sortedEntries = entries
      .sort((a, b) => b.discoveries - a.discoveries)
      .slice(0, 5);

    setLeaderboard(sortedEntries);
  }, [currentUser]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-400" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-300" />;
      case 3:
        return <Award className="w-5 h-5 text-amber-600" />;
      default:
        return <Trophy className="w-5 h-5 text-gray-500" />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
      case 2:
        return 'text-gray-300 bg-gray-300/10 border-gray-300/30';
      case 3:
        return 'text-amber-600 bg-amber-600/10 border-amber-600/30';
      default:
        return 'text-gray-400 bg-gray-400/10 border-gray-400/30';
    }
  };

  return (
    <div className="bg-gray-900/90 backdrop-blur-lg rounded-2xl p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-yellow-400" />
          <h3 className="text-xl font-semibold">Leaderboard</h3>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-800 rounded-lg transition-colors duration-200"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {leaderboard.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <Trophy className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No discoveries yet!</p>
            <p className="text-sm">Be the first to make a fusion.</p>
          </div>
        ) : (
          leaderboard.map((entry, index) => {
            const rank = index + 1;
            const isCurrentUser = entry.email === currentUser.email;
            
            return (
              <div
                key={entry.email}
                className={`
                  flex items-center justify-between p-4 rounded-lg border transition-all duration-300
                  ${isCurrentUser ? 'bg-pink-500/10 border-pink-500/30 ring-1 ring-pink-500/20' : 'bg-gray-800/50 border-gray-700'}
                  ${getRankColor(rank)}
                `}
              >
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-700">
                    {getRankIcon(rank)}
                  </div>
                  <div>
                    <div className="font-medium">
                      {entry.name}
                      {isCurrentUser && (
                        <span className="ml-2 text-xs text-pink-400 font-normal">(You)</span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400">Rank #{rank}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold">{entry.discoveries}</div>
                  <div className="text-xs text-gray-400">discoveries</div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {leaderboard.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-700">
          <p className="text-xs text-gray-400 text-center">
            Keep discovering elements to climb the ranks!
          </p>
        </div>
      )}
    </div>
  );
};

export default Leaderboard;