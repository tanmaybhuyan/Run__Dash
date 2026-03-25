import { Play, Grid3X3, Trophy } from 'lucide-react';
import { Link } from 'react-router';

export function StartPlayingSection() {
  return (
    <section id="start-playing" className="py-16 md:py-24 px-6 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2
            className="text-3xl md:text-4xl font-black text-white mb-3"
            style={{ fontFamily: 'Orbitron, sans-serif' }}
          >
            Ready To Start Playing?
          </h2>
          <p
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            Choose how you want to jump into Endless Escape — pick a mode, browse all games, or check the leaderboard.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/games" className="group">
            <div className="h-full bg-slate-950/80 border border-cyan-400/40 rounded-2xl p-6 flex flex-col justify-between hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
                  <Play className="w-5 h-5 text-white" />
                </div>
                <h3
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  Start Playing
                </h3>
              </div>
              <p
                className="text-sm text-gray-300 mb-4"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                Jump straight into the full game library and pick any challenge you like.
              </p>
              <span
                className="text-sm font-semibold text-cyan-300 group-hover:text-cyan-200"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                Browse games →
              </span>
            </div>
          </Link>

          <div className="space-y-4">
            <Link to="/mode/survival" className="group block">
              <div className="bg-slate-950/80 border border-purple-400/40 rounded-2xl p-5 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/30 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Grid3X3 className="w-4 h-4 text-white" />
                    </div>
                    <span
                      className="text-sm font-bold text-white"
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    >
                      Survival Mode
                    </span>
                  </div>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-200 font-semibold"
                    style={{ fontFamily: 'Rajdhani, sans-serif' }}
                  >
                    Medium
                  </span>
                </div>
                <p
                  className="text-xs text-gray-300"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  Endless waves, 3 lives. See how long you can last.
                </p>
              </div>
            </Link>

            <Link to="/mode/time-trial" className="group block">
              <div className="bg-slate-950/80 border border-blue-400/40 rounded-2xl p-5 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/30 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Grid3X3 className="w-4 h-4 text-white" />
                    </div>
                    <span
                      className="text-sm font-bold text-white"
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    >
                      Time Trial
                    </span>
                  </div>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-200 font-semibold"
                    style={{ fontFamily: 'Rajdhani, sans-serif' }}
                  >
                    Hard
                  </span>
                </div>
                <p
                  className="text-xs text-gray-300"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  Beat the clock and climb the speedrunner charts.
                </p>
              </div>
            </Link>

            <Link to="/mode/nightmare" className="group block">
              <div className="bg-slate-950/80 border border-pink-500/40 rounded-2xl p-5 hover:border-pink-300 hover:shadow-lg hover:shadow-pink-500/30 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-red-500 flex items-center justify-center">
                      <Grid3X3 className="w-4 h-4 text-white" />
                    </div>
                    <span
                      className="text-sm font-bold text-white"
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    >
                      Nightmare
                    </span>
                  </div>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-200 font-semibold"
                    style={{ fontFamily: 'Rajdhani, sans-serif' }}
                  >
                    Extreme
                  </span>
                </div>
                <p
                  className="text-xs text-gray-300"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  One life. No mistakes. For expert players only.
                </p>
              </div>
            </Link>
          </div>

          <Link to="/leaderboard" className="group">
            <div className="h-full bg-slate-950/80 border border-emerald-400/40 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-500/30 transition-all">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-slate-950" />
                </div>
                <h3
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  View Leaderboard
                </h3>
              </div>
              <p
                className="text-sm text-gray-300 mb-4"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                Check the top scores and see how your runs compare to other players.
              </p>
              <span
                className="text-sm font-semibold text-emerald-300 group-hover:text-emerald-200"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                See top players →
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

