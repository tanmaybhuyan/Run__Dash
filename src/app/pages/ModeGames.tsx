import { useParams, Link } from 'react-router';
import { Brain, Calculator, Globe, BookOpen, Palette, Music2, Puzzle, ArrowLeft } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const allGames = [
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
    modes: ['survival', 'time-trial'],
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
    modes: ['survival', 'time-trial', 'nightmare'],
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
    modes: ['survival'],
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
    modes: ['time-trial', 'nightmare'],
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
    modes: ['nightmare'],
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
    modes: ['survival', 'time-trial'],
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
    modes: ['time-trial', 'nightmare'],
  },
];

const modeInfo = {
  'survival': {
    title: 'Survival Mode',
    description: 'Endure endless waves with 3 lives. Collect power-ups and survive as long as possible!',
    color: 'from-cyan-400 to-blue-500',
    difficulty: 'Medium',
  },
  'time-trial': {
    title: 'Time Trial Mode',
    description: 'Race against the clock! Complete challenges before time runs out for maximum scores.',
    color: 'from-blue-400 to-purple-500',
    difficulty: 'Hard',
  },
  'nightmare': {
    title: 'Nightmare Mode',
    description: 'Ultimate challenge with permadeath. Only the most skilled players survive this extreme difficulty!',
    color: 'from-purple-400 to-pink-500',
    difficulty: 'Extreme',
  },
};

export default function ModeGames() {
  const { mode } = useParams();
  
  console.log('ModeGames loaded with mode:', mode);
  
  const currentMode = modeInfo[mode as keyof typeof modeInfo];
  
  console.log('Current mode info:', currentMode);
  
  if (!currentMode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            MODE NOT FOUND
          </h1>
          <Link to="/" className="text-cyan-400 hover:text-cyan-300 font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const filteredGames = allGames.filter(game => game.modes.includes(mode as string));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 mb-8 transition-colors font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          <ArrowLeft className="w-5 h-5" />
          BACK TO HOME
        </Link>

        {/* Mode Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/40 rounded-full mb-6 backdrop-blur-sm shadow-lg shadow-cyan-500/20">
            <span className="text-sm font-bold text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{currentMode.difficulty.toUpperCase()} DIFFICULTY</span>
          </div>
          
          <h1 className={`text-5xl md:text-6xl font-black mb-6 bg-gradient-to-r ${currentMode.color} bg-clip-text text-transparent`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
            {currentMode.title.toUpperCase()}
          </h1>
          
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium mb-8" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            {currentMode.description}
          </p>

          <div className={`inline-block px-6 py-3 bg-gradient-to-r ${currentMode.color} bg-opacity-10 border-2 border-opacity-40 rounded-2xl backdrop-blur-sm`} style={{ borderColor: currentMode.color.split(' ')[1] }}>
            <span className="text-lg font-black text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {filteredGames.length} GAMES AVAILABLE
            </span>
          </div>
        </div>

        {/* Games Grid */}
        {filteredGames.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredGames.map((game) => {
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

                    {/* Mode Badge */}
                    <div className="absolute bottom-4 left-4 px-3 py-1 bg-gradient-to-r from-purple-500/90 to-pink-500/90 backdrop-blur-sm border-2 border-purple-400/40 rounded-full shadow-lg">
                      <span className="text-xs font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                        {currentMode.title}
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
                      <button className={`w-full py-3 bg-gradient-to-r ${game.color} text-white rounded-xl font-bold hover:shadow-xl transition-all`} style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                        PLAY NOW
                      </button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400 font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              No games available for this mode yet.
            </p>
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-12 bg-slate-950/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-cyan-400/40">
          <h2 className="text-2xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            ABOUT {currentMode.title.toUpperCase()}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-lg font-bold text-cyan-400 mb-2" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Difficulty</h3>
              <p className="text-gray-300 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{currentMode.difficulty}</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-purple-400 mb-2" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Games Available</h3>
              <p className="text-gray-300 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{filteredGames.length} unique experiences</p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-pink-400 mb-2" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Recommended For</h3>
              <p className="text-gray-300 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                {mode === 'survival' && 'Casual & Learning Players'}
                {mode === 'time-trial' && 'Competitive Players'}
                {mode === 'nightmare' && 'Expert Players Only'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}