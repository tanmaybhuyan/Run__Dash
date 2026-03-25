import { useState, useEffect } from 'react';
import { User, Trophy, Target, Clock, Star, TrendingUp, Award, Gamepad2, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router';

interface PlayerStats {
  totalGamesPlayed: number;
  totalScore: number;
  averageScore: number;
  bestScore: number;
  gamesWon: number;
  playTime: number;
  favoriteGame: string;
  level: number;
  experience: number;
  achievements: Array<{
    id: string;
    name: string;
    description: string;
    icon: string;
    unlocked: boolean;
    unlockedAt?: string;
  }>;
  recentGames: Array<{
    gameName: string;
    score: number;
    playedAt: string;
    duration: number;
    result: 'win' | 'loss' | 'draw';
  }>;
  gameStats: Record<string, {
    gamesPlayed: number;
    bestScore: number;
    averageScore: number;
    totalPlayTime: number;
  }>;
}

export function PlayerProfile() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState<PlayerStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'history'>('overview');

  useEffect(() => {
    fetchPlayerStats();
  }, [user]);

  // Always use fallback data for now
  useEffect(() => {
    setStats(getDefaultStats());
    setLoading(false);
  }, []);

  const fetchPlayerStats = async () => {
    if (!user) return;

    try {
      console.log('Fetching stats for user:', user.id);
      const response = await fetch(`http://localhost:4000/api/player/stats/${user.id}`);
      console.log('API response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('API data received:', data);
        setStats(data);
      } else {
        console.log('API failed, using fallback stats');
        setStats(getDefaultStats());
      }
    } catch (error) {
      console.error('Failed to fetch player stats:', error);
      console.log('Using fallback stats due to error');
      setStats(getDefaultStats());
    } finally {
      setLoading(false);
    }
  };

  const getDefaultStats = (): PlayerStats => ({
    totalGamesPlayed: 0,
    totalScore: 0,
    averageScore: 0,
    bestScore: 0,
    gamesWon: 0,
    playTime: 0,
    favoriteGame: 'None',
    level: 1,
    experience: 0,
    achievements: [
      {
        id: 'first_game',
        name: 'First Steps',
        description: 'Play your first game',
        icon: '🎮',
        unlocked: false
      },
      {
        id: 'score_100',
        name: 'Century',
        description: 'Score 100 points in any game',
        icon: '💯',
        unlocked: false
      },
      {
        id: 'explorer',
        name: 'World Explorer',
        description: 'Complete World Explorer',
        icon: '🌍',
        unlocked: false
      },
      {
        id: 'speed_demon',
        name: 'Speed Demon',
        description: 'Complete a game in under 2 minutes',
        icon: '⚡',
        unlocked: false
      }
    ],
    recentGames: [],
    gameStats: {}
  });

  const getLevelColor = (level: number) => {
    if (level >= 50) return 'text-purple-400';
    if (level >= 25) return 'text-blue-400';
    if (level >= 10) return 'text-green-400';
    return 'text-gray-400';
  };

  const getProgressPercentage = (exp: number, level: number) => {
    const expNeeded = level * 100;
    return Math.min((exp / expNeeded) * 100, 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-purple-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-white">Loading profile...</p>
          <p className="text-gray-400 text-sm mt-2">User: {user ? user.id : 'Not logged in'}</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <User className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Please log in to view your profile</h2>
          <Link
            to="/login"
            className="px-6 py-3 bg-purple-400 text-slate-950 rounded-full font-bold hover:bg-purple-300"
          >
            Log In
          </Link>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white">No stats available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Debug Info */}
      <div className="fixed top-4 right-4 bg-slate-800 p-2 rounded text-xs text-white">
        <p>Loading: {loading.toString()}</p>
        <p>User: {user ? 'Yes' : 'No'}</p>
        <p>Stats: {stats ? 'Yes' : 'No'}</p>
        {user && <p>User ID: {user.id}</p>}
      </div>
      
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                {user.playerTag || 'Player'}
              </h1>
              <p className="text-gray-300">{user.email}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className={`font-bold ${getLevelColor(stats.level)}`}>
                  Level {stats.level}
                </span>
                <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-400 to-pink-400 transition-all"
                    style={{ width: `${getProgressPercentage(stats.experience, stats.level)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 bg-red-400/20 text-red-400 rounded-lg hover:bg-red-400/30"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-900/50 border border-purple-400/30 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Gamepad2 className="w-5 h-5 text-purple-400" />
              <span className="text-gray-300 text-sm">Games Played</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalGamesPlayed}</p>
          </div>
          
          <div className="bg-slate-900/50 border border-emerald-400/30 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Trophy className="w-5 h-5 text-emerald-400" />
              <span className="text-gray-300 text-sm">Total Score</span>
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalScore.toLocaleString()}</p>
          </div>
          
          <div className="bg-slate-900/50 border border-blue-400/30 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-5 h-5 text-blue-400" />
              <span className="text-gray-300 text-sm">Win Rate</span>
            </div>
            <p className="text-2xl font-bold text-white">
              {stats.totalGamesPlayed > 0 ? Math.round((stats.gamesWon / stats.totalGamesPlayed) * 100) : 0}%
            </p>
          </div>
          
          <div className="bg-slate-900/50 border border-yellow-400/30 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-yellow-400" />
              <span className="text-gray-300 text-sm">Play Time</span>
            </div>
            <p className="text-2xl font-bold text-white">{Math.round(stats.playTime / 60)}h</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(['overview', 'achievements', 'history'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-purple-400 text-slate-950'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-slate-900/50 border border-purple-400/30 rounded-xl p-6">
          {activeTab === 'overview' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Performance Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-300 mb-3">Recent Performance</h3>
                  <div className="space-y-2">
                    {stats.recentGames.length > 0 ? (
                      stats.recentGames.slice(0, 5).map((game, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                          <div>
                            <p className="text-white font-semibold">{game.gameName}</p>
                            <p className="text-gray-400 text-sm">{new Date(game.playedAt).toLocaleDateString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-emerald-300 font-bold">{game.score}</p>
                            <p className={`text-sm ${game.result === 'win' ? 'text-green-400' : game.result === 'loss' ? 'text-red-400' : 'text-yellow-400'}`}>
                              {game.result}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-400">No games played yet</p>
                    )}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-300 mb-3">Game Statistics</h3>
                  <div className="space-y-2">
                    {Object.entries(stats.gameStats).map(([gameName, gameStats]) => (
                      <div key={gameName} className="p-3 bg-slate-800/50 rounded-lg">
                        <p className="text-white font-semibold mb-1">{gameName}</p>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Games: {gameStats.gamesPlayed}</span>
                          <span className="text-emerald-300">Best: {gameStats.bestScore}</span>
                          <span className="text-blue-300">Avg: {Math.round(gameStats.averageScore)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stats.achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-lg border ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-purple-400/10 to-pink-400/10 border-purple-400/30'
                        : 'bg-slate-800/30 border-slate-600/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`text-2xl ${!achievement.unlocked && 'opacity-30 grayscale'}`}>
                        {achievement.icon}
                      </div>
                      <div>
                        <h3 className={`font-bold ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`}>
                          {achievement.name}
                        </h3>
                        <p className={`text-sm ${achievement.unlocked ? 'text-gray-300' : 'text-gray-500'}`}>
                          {achievement.description}
                        </p>
                        {achievement.unlocked && achievement.unlockedAt && (
                          <p className="text-xs text-purple-300 mt-1">
                            Unlocked: {new Date(achievement.unlockedAt).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Game History</h2>
              {stats.recentGames.length > 0 ? (
                <div className="space-y-2">
                  {stats.recentGames.map((game, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          game.result === 'win' ? 'bg-green-400/20' : game.result === 'loss' ? 'bg-red-400/20' : 'bg-yellow-400/20'
                        }`}>
                          <Trophy className={`w-5 h-5 ${
                            game.result === 'win' ? 'text-green-400' : game.result === 'loss' ? 'text-red-400' : 'text-yellow-400'
                          }`} />
                        </div>
                        <div>
                          <p className="text-white font-semibold">{game.gameName}</p>
                          <p className="text-gray-400 text-sm">
                            {new Date(game.playedAt).toLocaleDateString()} • {Math.round(game.duration / 60)}min
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-emerald-300 font-bold text-lg">{game.score}</p>
                        <p className={`text-sm ${game.result === 'win' ? 'text-green-400' : game.result === 'loss' ? 'text-red-400' : 'text-yellow-400'}`}>
                          {game.result}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Gamepad2 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-300">No games played yet</p>
                  <Link
                    to="/games"
                    className="inline-block mt-4 px-6 py-2 bg-purple-400 text-slate-950 rounded-full font-bold hover:bg-purple-300"
                  >
                    Start Playing
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
