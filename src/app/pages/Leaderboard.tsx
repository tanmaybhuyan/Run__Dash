import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { GameLeaderboard } from '../components/games/GameLeaderboard';

export default function Leaderboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-8">
          <Link
            to="/games"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-cyan-400 mb-6 text-sm font-bold"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            <ArrowLeft className="w-4 h-4" />
            BACK TO GAMES
          </Link>
          
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-400/40 rounded-full mb-4 backdrop-blur-sm">
              <span className="text-sm font-semibold text-emerald-200" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                GLOBAL ECO LEADERBOARD
              </span>
            </div>
            <h1
              className="text-4xl md:text-5xl font-black text-white mb-4"
              style={{ fontFamily: 'Orbitron, sans-serif' }}
            >
              Top Planet Protectors
            </h1>
            <p
              className="text-lg text-gray-300 max-w-2xl mx-auto"
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              See who is leading the ecofriendly challenges by saving energy, cutting waste, and protecting nature.
            </p>
          </div>
        </div>

        <GameLeaderboard showGlobal={true} />
      </div>
    </div>
  );
}

