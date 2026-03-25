import { Brain, Calculator, Globe, BookOpen, Palette, Music2, Puzzle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Link } from 'react-router';

const games = [
  {
    id: 1,
    slug: 'memory-maze',
    icon: Brain,
    title: 'Memory Maze',
    category: 'Educational',
    description: 'Navigate through complex mazes while memorizing patterns and sequences. Enhances spatial memory and recall.',
    players: '1.2K',
    rating: 4.8,
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-400/10',
    borderColor: 'border-cyan-400/40',
    image: 'https://images.unsplash.com/photo-1769762831308-bd5e5248de3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwbGlnaHRzJTIwdHVubmVsJTIwc3BlZWQlMjBtb3Rpb258ZW58MXx8fHwxNzcxOTMyODg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 2,
    slug: 'number-rush',
    icon: Calculator,
    title: 'Number Rush',
    category: 'Educational',
    description: 'Fast-paced arithmetic challenges with increasing difficulty. Master mental math while racing against time.',
    players: '2.5K',
    rating: 4.9,
    color: 'from-blue-400 to-purple-500',
    bgColor: 'bg-blue-400/10',
    borderColor: 'border-blue-400/40',
    image: 'https://images.unsplash.com/photo-1758404196311-70c62a445e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwY2l0eSUyMGZ1dHVyaXN0aWMlMjBjeWJlcnB1bmslMjBuaWdodHxlbnwxfHx8fDE3NzE5MzI4ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 3,
    slug: 'world-explorer',
    icon: Globe,
    title: 'World Explorer',
    category: 'Educational',
    description: 'Travel the globe, learn geography, capitals, and cultures. Explore landmarks in immersive 3D environments.',
    players: '1.8K',
    rating: 4.7,
    color: 'from-purple-400 to-pink-500',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/40',
    image: 'https://images.unsplash.com/photo-1633701899715-be64b730ef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBnYW1lJTIwZW52aXJvbm1lbnQlMjBjaXR5fGVufDF8fHx8MTc3MTkzMjM3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 4,
    slug: 'word-warrior',
    icon: BookOpen,
    title: 'Word Warrior',
    category: 'Educational',
    description: 'Build vocabulary, learn new languages, and battle through word puzzles in multiple difficulty levels.',
    players: '3.1K',
    rating: 4.9,
    color: 'from-pink-400 to-red-500',
    bgColor: 'bg-pink-400/10',
    borderColor: 'border-pink-400/40',
    image: 'https://images.unsplash.com/photo-1771014817844-327a14245bd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZ2FtaW5nJTIwc2V0dXAlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc3MTkzMjM3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 5,
    slug: 'logic-legends',
    icon: Puzzle,
    title: 'Logic Legends',
    category: 'Educational',
    description: 'Solve complex logic puzzles and brain teasers. Develop critical thinking and problem-solving skills.',
    players: '1.6K',
    rating: 4.8,
    color: 'from-cyan-400 to-teal-400',
    bgColor: 'bg-teal-400/10',
    borderColor: 'border-teal-400/40',
    image: 'https://images.unsplash.com/photo-1759701547201-04a7366e3439?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwZ2FtZXIlMjBwbGF5aW5nJTIwY29tcGV0aXRpdmV8ZW58MXx8fHwxNzcxOTMyMzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 6,
    slug: 'rhythm-reactor',
    icon: Music2,
    title: 'Rhythm Reactor',
    category: 'Fun',
    description: 'Sync with electrifying beats in this fast-paced rhythm game. Pure entertainment with epic soundtracks.',
    players: '4.2K',
    rating: 5.0,
    color: 'from-green-400 to-emerald-500',
    bgColor: 'bg-green-400/10',
    borderColor: 'border-green-400/40',
    image: 'https://images.unsplash.com/photo-1640823127518-65e1ad563576?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMFZSJTIwZ2FtaW5nfGVufDF8fHx8MTc3MTkzMjM3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 7,
    slug: 'color-chaos',
    icon: Palette,
    title: 'Color Chaos',
    category: 'Fun',
    description: 'A vibrant, fast-paced color-matching game with stunning visuals. Addictive arcade-style gameplay.',
    players: '3.7K',
    rating: 4.9,
    color: 'from-purple-500 to-pink-600',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/40',
    image: 'https://images.unsplash.com/photo-1665041974623-d398d035023e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb250cm9sbGVyJTIwY29uc29sZSUyMHNldHVwfGVufDF8fHx8MTc3MTkzMjM3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

export default function Games() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/40 rounded-full mb-6 backdrop-blur-sm shadow-lg shadow-cyan-500/20">
            <span className="text-sm font-bold text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>SELECT YOUR GAME</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            GAME LIBRARY
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Choose from our collection of educational and entertainment games. Start your adventure now!
          </p>
        </div>

        {/* Animated eco-city strip with moving cars */}
        <div className="relative mb-14 overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-slate-900/80 via-slate-900/90 to-slate-900/80">
          <div className="px-6 pt-4 pb-2 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                LIVE TRAFFIC SIM
              </p>
              <p className="text-sm text-gray-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Watch cars drive through a neon eco‑city while you pick a game.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Real‑time animation
              </span>
            </div>
          </div>
          {/* City skyline */}
          <div className="h-16 bg-gradient-to-t from-slate-900 via-slate-900 to-slate-800/80 flex items-end gap-2 px-4 pb-2">
            <div className="w-6 h-10 bg-slate-700/80 rounded-sm" />
            <div className="w-8 h-14 bg-slate-700/90 rounded-sm" />
            <div className="w-10 h-8 bg-slate-700/70 rounded-sm" />
            <div className="w-7 h-12 bg-slate-700/85 rounded-sm" />
            <div className="w-6 h-9 bg-slate-700/75 rounded-sm" />
          </div>
          {/* Road with moving cars */}
          <div className="relative h-16 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800 overflow-hidden">
            <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-slate-500/70 to-transparent border-dashed" />
            {/* Car lane 1 */}
            <div className="absolute inset-y-0 flex items-center">
              <div className="animate-[carMove_8s_linear_infinite] flex items-center">
                <div className="ml-[-120px] w-16 h-7 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 shadow-lg shadow-emerald-500/50 flex items-center justify-center text-xs font-bold text-slate-950" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  EV
                </div>
              </div>
            </div>
            {/* Car lane 2 */}
            <div className="absolute inset-y-0 flex items-center justify-end">
              <div className="animate-[carMoveReverse_10s_linear_infinite] flex items-center">
                <div className="mr-[-120px] w-14 h-6 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 shadow-md shadow-cyan-500/40 flex items-center justify-center text-[10px] font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  TAXI
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {games.map((game) => {
            const Icon = game.icon;
            return (
              <div
                key={game.id}
                className={`group bg-slate-950/80 backdrop-blur-sm rounded-3xl overflow-hidden border-2 ${game.borderColor} hover:shadow-2xl hover:shadow-cyan-400/30 transition-all hover:scale-105`}
              >
                {/* Game Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-slate-950/90 backdrop-blur-sm border-2 border-cyan-400/40 rounded-full shadow-lg">
                    <span className="text-xs font-bold text-cyan-400" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                      {game.category}
                    </span>
                  </div>

                  {/* Icon Badge */}
                  <div className={`absolute top-4 right-4 w-12 h-12 ${game.bgColor} backdrop-blur-md rounded-xl flex items-center justify-center border-2 ${game.borderColor} shadow-lg`}>
                    <div className={`w-8 h-8 bg-gradient-to-br ${game.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Game Info */}
                <div className="p-6">
                  <h3 className={`text-2xl font-black mb-3 bg-gradient-to-r ${game.color} bg-clip-text text-transparent`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {game.title}
                  </h3>
                  
                  <p className="text-gray-400 leading-relaxed mb-6 font-medium text-sm" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {game.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-cyan-400/20">
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-4 h-4 ${i < Math.floor(game.rating) ? 'text-yellow-400' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm font-bold text-cyan-400" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{game.rating}</span>
                    </div>
                    <div className="text-sm text-gray-400 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                      {game.players} playing
                    </div>
                  </div>

                  <Link to={`/games/${game.slug}`}>
                    <button
                      className="relative w-full py-3 rounded-2xl font-black text-sm tracking-[0.2em] text-white transition-all transform hover:-translate-y-0.5 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400/80"
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                    >
                      <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-pink-400 blur-lg opacity-70 group-hover:opacity-100 transition-opacity" />
                      <span className="relative flex items-center justify-center gap-2 px-2 py-1 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-pink-400 shadow-[0_0_30px_rgba(236,72,153,0.9)]">
                        <span>▶</span>
                        <span>PLAY&nbsp;NOW</span>
                      </span>
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Link to="/" className="inline-block px-8 py-3 bg-slate-900/50 border-2 border-cyan-400/60 text-cyan-300 rounded-full font-bold hover:border-cyan-400 hover:bg-cyan-400/10 transition-all backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-400/50" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            ← BACK TO HOME
          </Link>
        </div>
      </div>
      <style>{`
        @keyframes carMove {
          0% { transform: translateX(0); }
          100% { transform: translateX(140%); }
        }
        @keyframes carMoveReverse {
          0% { transform: translateX(0); }
          100% { transform: translateX(-140%); }
        }
      `}</style>
    </div>
  );
}