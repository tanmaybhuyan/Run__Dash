import { useState, useEffect } from 'react';
import { Trophy, Medal, Crown, Star, TrendingUp, Globe } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface LeaderboardEntry {
  rank: number;
  userId: string;
  score: number;
  difficulty: string;
  completedAt: string;
}

interface UserStats {
  totalGames: number;
  averageScore: number;
  highScore: number;
  gamesByType: Record<string, number>;
}

interface GameLeaderboardProps {
  gameType?: string;
  showGlobal?: boolean;
}

export function GameLeaderboard({ gameType, showGlobal = true }: GameLeaderboardProps) {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [globalLeaderboard, setGlobalLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGame, setSelectedGame] = useState(gameType || 'all');

  const gameTypes = [
    { id: 'all', name: 'All Games', icon: Globe },
    { id: 'rhythm-reactor', name: 'Rhythm Reactor', icon: Star },
    { id: 'word-warrior', name: 'Word Warrior', icon: Trophy },
    { id: 'world-explorer', name: 'World Explorer', icon: Globe },
    { id: 'memory-maze', name: 'Memory Maze', icon: Trophy },
    { id: 'number-rush', name: 'Number Rush', icon: TrendingUp },
    { id: 'logic-legends', name: 'Logic Legends', icon: Crown },
    { id: 'color-chaos', name: 'Color Chaos', icon: Star },
  ];

  useEffect(() => {
    fetchLeaderboard();
    if (user) {
      fetchUserStats();
    }
    if (showGlobal) {
      fetchGlobalLeaderboard();
    }
  }, [selectedGame, user]);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const url = selectedGame === 'all' 
        ? 'http://localhost:4000/api/leaderboard'
        : `http://localhost:4000/api/leaderboard/${selectedGame}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (selectedGame === 'all') {
        // Transform global leaderboard format
        const transformed = data.slice(0, 10).map((entry: any, index: number) => ({
          rank: index + 1,
          userId: entry.name,
          score: entry.score,
          difficulty: 'mixed',
          completedAt: new Date().toISOString()
        }));
        setLeaderboard(transformed);
      } else {
        setLeaderboard(data);
      }
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    }
    setLoading(false);
  };

  const fetchUserStats = async () => {
    try {
      const response = await fetch(`http://localhost:4000/api/stats/${user?.id}`);
      const data = await response.json();
      setUserStats(data);
    } catch (error) {
      console.error('Failed to fetch user stats:', error);
    }
  };

  const fetchGlobalLeaderboard = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/leaderboard');
      const data = await response.json();
      setGlobalLeaderboard(data.slice(0, 5));
    } catch (error) {
      console.error('Failed to fetch global leaderboard:', error);
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-400" />;
      case 2:
        return <Medal className="w-5 h-5 text-gray-300" />;
      case 3:
        return <Medal className="w-5 h-5 text-orange-600" />;
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-gray-400">#{rank}</span>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'border-yellow-400/30 bg-gradient-to-r from-yellow-400/10 to-orange-400/10';
      case 2:
        return 'border-gray-400/30 bg-gradient-to-r from-gray-400/10 to-slate-400/10';
      case 3:
        return 'border-orange-400/30 bg-gradient-to-r from-orange-400/10 to-red-400/10';
      default:
        return 'border-slate-700/30 bg-slate-800/50';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'hard': return 'text-red-400';
      case 'extreme': return 'text-purple-400';
      default: return 'text-gray-400';
    }
  };

  if (loading) {
    return (
      <div className="bg-slate-950/80 border border-cyan-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
        <div className="text-center py-8">
          <div className="animate-spin w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-400">Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-950/80 border border-cyan-400/40 rounded-3xl p-6 md:p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
              Leaderboard
            </h2>
            <p className="text-xs text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              Top players worldwide
            </p>
          </div>
        </div>
      </div>

      {/* Game Type Selector */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {gameTypes.map(game => {
            const Icon = game.icon;
            return (
              <button
                key={game.id}
                onClick={() => setSelectedGame(game.id)}
                className={`px-3 py-2 rounded-full font-semibold transition-all flex items-center gap-2 ${
                  selectedGame === game.id
                    ? 'bg-gradient-to-r from-cyan-400 to-purple-500 text-white'
                    : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                }`}
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                <Icon className="w-4 h-4" />
                {game.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* User Stats */}
      {userStats && user && (
        <div className="mb-6 p-4 bg-gradient-to-r from-cyan-400/10 to-purple-500/10 border border-cyan-400/30 rounded-xl">
          <h3 className="text-lg font-bold text-white mb-3" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Your Statistics
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-300">{userStats.totalGames}</p>
              <p className="text-xs text-gray-400">Games Played</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-300">{userStats.averageScore}</p>
              <p className="text-xs text-gray-400">Average Score</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-emerald-300">{userStats.highScore}</p>
              <p className="text-xs text-gray-400">High Score</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-yellow-300">{Object.keys(userStats.gamesByType).length}</p>
              <p className="text-xs text-gray-400">Game Types</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Leaderboard */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          {selectedGame === 'all' ? 'Global Rankings' : `${gameTypes.find(g => g.id === selectedGame)?.name} Rankings`}
        </h3>
        <div className="space-y-3">
          {leaderboard.map((entry) => (
            <div
              key={`${entry.userId}-${entry.rank}`}
              className={`p-4 rounded-xl border transition-all hover:scale-[1.02] ${getRankColor(entry.rank)}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8">
                    {getRankIcon(entry.rank)}
                  </div>
                  <div>
                    <p className="text-white font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                      {entry.userId}
                    </p>
                    <p className="text-sm text-gray-400">
                      {entry.difficulty !== 'mixed' && (
                        <span className={`capitalize ${getDifficultyColor(entry.difficulty)}`}>
                          {entry.difficulty}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-emerald-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {entry.score.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400">
                    {new Date(entry.completedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global Mini Leaderboard */}
      {showGlobal && selectedGame !== 'all' && globalLeaderboard.length > 0 && (
        <div className="border-t border-slate-700 pt-6">
          <h3 className="text-lg font-bold text-white mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Global Top 5
          </h3>
          <div className="space-y-2">
            {globalLeaderboard.map((entry, index) => (
              <div key={entry.rank} className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gray-400">#{entry.rank}</span>
                  <span className="text-sm text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {entry.name}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">{entry.country}</span>
                  <span className="text-sm font-bold text-emerald-300">{entry.score.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
