import { Sparkles, Play, Trophy } from 'lucide-react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  const navigate = useNavigate();
  return (
    <section className="relative py-20 md:py-32 px-6 overflow-hidden">
      {/* Animated Background with Neon Glow */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-20 left-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Cyberpunk Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.15)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/40 rounded-full backdrop-blur-sm shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-sm font-bold text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>NEXT-GEN GAMING EXPERIENCE</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              ENTER THE{' '}
              <span 
                className="block mt-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]" 
              >
                𝕰𝖓𝖉𝖑𝖊𝖘𝖘 𝕰𝖘𝖈𝖆𝖕𝖊
              </span>
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed" style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 500 }}>
              Test your reflexes and strategy in the ultimate survival challenge. 
              Navigate through infinite procedurally-generated neon worlds and escape the chaos.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/games')}
                className="group px-8 py-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-white rounded-full font-bold flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-pink-500/60 transition-all hover:scale-105"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
                START PLAYING
              </button>
              <button
                onClick={() => navigate('/leaderboard')}
                className="px-8 py-4 bg-slate-900/50 border-2 border-cyan-400/60 text-cyan-300 rounded-full font-bold flex items-center justify-center gap-2 hover:border-cyan-400 hover:bg-cyan-400/10 transition-all backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-400/50"
                style={{ fontFamily: 'Rajdhani, sans-serif' }}
              >
                <Trophy className="w-5 h-5" />
                LEADERBOARD
              </button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>500K+</div>
                <div className="text-sm text-gray-400 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Active Players</div>
              </div>
              <div className="w-px h-12 bg-gradient-to-b from-cyan-400/0 via-cyan-400/50 to-cyan-400/0"></div>
              <div>
                <div className="text-3xl font-black bg-gradient-to-r from-purple-400 to-purple-300 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>1M+</div>
                <div className="text-sm text-gray-400 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Games Played</div>
              </div>
              <div className="w-px h-12 bg-gradient-to-b from-pink-400/0 via-pink-400/50 to-pink-400/0"></div>
              <div>
                <div className="text-3xl font-black bg-gradient-to-r from-pink-400 to-pink-300 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, sans-serif' }}>∞</div>
                <div className="text-sm text-gray-400 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Possibilities</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/40 border-2 border-cyan-400/30 hover:border-pink-400/50 transition-all duration-500">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758404196311-70c62a445e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwY2l0eSUyMGZ1dHVyaXN0aWMlMjBjeWJlcnB1bmslMjBuaWdodHxlbnwxfHx8fDE3NzE5MzI4ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Endless Escape Gameplay"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-purple-950/50 to-transparent"></div>
              
              {/* Neon Glow Border Effect */}
              <div className="absolute inset-0 rounded-3xl border-2 border-cyan-400/20 shadow-[inset_0_0_60px_rgba(6,182,212,0.2)]"></div>
            </div>
            
            {/* Floating Stats Card with Neon Glow */}
            <div className="absolute -bottom-6 -left-6 bg-slate-950/95 backdrop-blur-md border-2 border-cyan-400/60 rounded-2xl shadow-2xl shadow-cyan-500/50 p-4 max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/50 animate-pulse">
                  <span className="text-2xl">🎮</span>
                </div>
                <div>
                  <div className="font-black text-cyan-400" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Level 247 Cleared!</div>
                  <div className="text-sm text-purple-400 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>New World Record</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}