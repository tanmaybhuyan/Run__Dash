import { useParams, Link, useNavigate } from 'react-router';
import { useState } from 'react';
import { ArrowLeft, Play, Star, Users, Trophy, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Brain, Calculator, Globe, BookOpen, Palette, Music2, Puzzle } from 'lucide-react';

const gamesData = {
  'memory-maze': {
    id: 1,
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
    rules: [
      'Memorize the path shown at the beginning of each level',
      'Navigate through the maze using arrow keys or swipe gestures',
      'Collect all memory crystals to complete the level',
      'Avoid obstacles and wrong turns that reduce your score',
      'Complete within time limit for bonus points',
    ],
    doList: [
      'Study the pattern carefully before starting',
      'Collect power-ups to slow down time',
      'Practice shorter levels first to build memory',
    ],
    dontList: [
      'Don\'t rush - accuracy is more important than speed',
      'Don\'t skip the pattern preview phase',
      'Avoid touching the maze walls',
    ],
    tips: [
      'Use visual landmarks to remember the path',
      'Break complex patterns into smaller chunks',
      'Take breaks between levels to refresh your memory',
    ],
  },
  'number-rush': {
    id: 2,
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
    rules: [
      'Solve arithmetic problems as quickly as possible',
      'Answer correctly to build your combo multiplier',
      'Wrong answers break your combo streak',
      'Each level increases in difficulty and speed',
      'Reach target score to unlock next level',
    ],
    doList: [
      'Focus on mental calculation techniques',
      'Use the calculator power-up when stuck',
      'Practice basic arithmetic daily',
    ],
    dontList: [
      'Don\'t guess randomly - it breaks your combo',
      'Don\'t skip the tutorial levels',
      'Avoid playing when tired or distracted',
    ],
    tips: [
      'Start with addition and subtraction before harder operations',
      'Look for patterns in numbers to solve faster',
      'Use estimation to verify your answers quickly',
    ],
  },
  'world-explorer': {
    id: 3,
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
    rules: [
      'Explore different countries and learn their capitals',
      'Answer geography quizzes correctly to earn travel points',
      'Discover cultural facts about each region',
      'Complete all continent challenges to win',
      'Unlock new destinations by scoring high',
    ],
    doList: [
      'Read the cultural information carefully',
      'Use the map to understand locations better',
      'Revisit countries to improve your knowledge',
    ],
    dontList: [
      'Don\'t skip the educational content',
      'Don\'t rush through the cultural facts',
      'Avoid skipping continents - follow the journey',
    ],
    tips: [
      'Associate countries with their famous landmarks',
      'Learn regions continent by continent',
      'Use mnemonic devices for remembering capitals',
    ],
  },
  'word-warrior': {
    id: 4,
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
    rules: [
      'Form valid words from given letters within time limit',
      'Longer words earn more points',
      'Use all letters for a perfect score bonus',
      'Learn new vocabulary with each puzzle',
      'Progress through increasing difficulty levels',
    ],
    doList: [
      'Start with common 3-4 letter words',
      'Look for common prefixes and suffixes',
      'Use the hint system wisely',
    ],
    dontList: [
      'Don\'t waste time on impossible combinations',
      'Don\'t ignore the word definitions shown',
      'Avoid using hints too early',
    ],
    tips: [
      'Think of word families and variations',
      'Rearrange letters to see new patterns',
      'Build your vocabulary by learning shown words',
    ],
  },
  'logic-legends': {
    id: 5,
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
    rules: [
      'Analyze patterns and sequences carefully',
      'Solve each puzzle using logical deduction',
      'No guessing - every answer must be reasoned',
      'Complete puzzles to unlock harder challenges',
      'Earn stars based on solving speed and accuracy',
    ],
    doList: [
      'Take your time to understand the puzzle',
      'Write down your deductions if needed',
      'Practice different types of logic puzzles',
    ],
    dontList: [
      'Don\'t make random guesses',
      'Don\'t skip the tutorial for new puzzle types',
      'Avoid frustration - take breaks if stuck',
    ],
    tips: [
      'Use process of elimination strategically',
      'Look for patterns in the given information',
      'Break complex puzzles into smaller parts',
    ],
  },
  'rhythm-reactor': {
    id: 6,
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
    rules: [
      'Hit the notes in perfect sync with the music',
      'Perfect timing gives maximum points',
      'Miss too many notes and you fail the song',
      'Chain combos for score multipliers',
      'Unlock new songs by completing levels',
    ],
    doList: [
      'Use headphones for better timing',
      'Calibrate audio delay in settings',
      'Start with slower songs to build rhythm',
    ],
    dontList: [
      'Don\'t play without audio!',
      'Don\'t mash buttons randomly',
      'Avoid difficult songs before practicing basics',
    ],
    tips: [
      'Focus on the beat, not just visual cues',
      'Practice the same song to memorize patterns',
      'Relax your hands to improve accuracy',
    ],
  },
  'color-chaos': {
    id: 7,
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
    rules: [
      'Match 3 or more colors to clear them',
      'Create special combos for power-ups',
      'Clear the target number of colors to win',
      'Game ends when colors reach the top',
      'Each level has different objectives',
    ],
    doList: [
      'Plan your moves ahead',
      'Create cascading combos for high scores',
      'Use power-ups strategically',
    ],
    dontList: [
      'Don\'t make random matches',
      'Don\'t waste power-ups on easy levels',
      'Avoid letting colors stack too high',
    ],
    tips: [
      'Look for potential chain reactions',
      'Save power-ups for difficult situations',
      'Focus on clearing colors from the bottom',
    ],
  },
};

export default function GameDetails() {
  const { gameId } = useParams();
  const game = gamesData[gameId as keyof typeof gamesData];
  const navigate = useNavigate();
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);

  if (!game) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black text-white mb-4" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            GAME NOT FOUND
          </h1>
          <Link to="/games" className="text-cyan-400 hover:text-cyan-300 font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            ← Back to Games
          </Link>
        </div>
      </div>
    );
  }

  const Icon = game.icon;

  const handleStartPlaying = async () => {
    if (!gameId) return;
    setStarting(true);
    setStartError(null);
    try {
      const res = await fetch(`/api/games/${gameId}/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (res.ok) {
        const data = await res.json();
        setSessionId(data.sessionId);
        navigate(`/play/${gameId}?sessionId=${encodeURIComponent(data.sessionId)}`);
      } else {
        // Backend not available or error: still let the player continue
        navigate(`/play/${gameId}?sessionId=offline-session`);
      }
    } catch (err) {
      // If backend call fails (e.g. server not running), still navigate so game works
      navigate(`/play/${gameId}?sessionId=offline-session`);
    } finally {
      setStarting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Back Button */}
        <Link to="/games" className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 mb-8 transition-colors font-bold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
          <ArrowLeft className="w-5 h-5" />
          BACK TO GAMES
        </Link>

        {/* Game Header */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Left - Image */}
          <div className="relative group">
            <div className={`relative rounded-3xl overflow-hidden border-2 ${game.borderColor} shadow-2xl hover:shadow-cyan-400/30 transition-all`}>
              <ImageWithFallback
                src={game.image}
                alt={game.title}
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
              
              {/* Floating Icon - Animated */}
              <div className={`absolute top-6 right-6 w-20 h-20 ${game.bgColor} backdrop-blur-md rounded-2xl flex items-center justify-center border-2 ${game.borderColor} shadow-2xl animate-bounce`}>
                <div className={`w-14 h-14 bg-gradient-to-br ${game.color} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Right - Info */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/40 rounded-full backdrop-blur-sm shadow-lg shadow-cyan-500/20 animate-pulse">
              <span className="text-sm font-bold text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{game.category.toUpperCase()}</span>
            </div>

            <h1 className={`text-5xl md:text-6xl font-black bg-gradient-to-r ${game.color} bg-clip-text text-transparent`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
              {game.title}
            </h1>

            <p className="text-xl text-gray-300 leading-relaxed font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              {game.description}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-8 py-6 border-y border-cyan-400/20">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-2xl font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>{game.rating}</span>
                <span className="text-gray-400 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>/5.0</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-400" />
                <span className="text-xl font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{game.players}</span>
                <span className="text-gray-400 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>playing</span>
              </div>
            </div>

            {/* Play Button - Animated */}
            <button
              onClick={handleStartPlaying}
              disabled={starting}
              className={`w-full py-4 bg-gradient-to-r ${game.color} text-white rounded-2xl font-black text-lg hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center gap-3 animate-pulse disabled:opacity-60 disabled:hover:scale-100`}
              style={{ fontFamily: 'Rajdhani, sans-serif' }}
            >
              <Play className="w-6 h-6" />
              {starting ? 'STARTING...' : 'START PLAYING NOW'}
            </button>

            {sessionId && (
              <div className="mt-2 text-sm text-emerald-300 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                Session ready. Enjoy your run!
              </div>
            )}
          </div>
        </div>

        {/* Rules & Regulations */}
        <div className="space-y-8">
          {/* Game Rules */}
          <div className={`bg-slate-950/80 backdrop-blur-sm rounded-3xl p-8 border-2 ${game.borderColor} hover:shadow-2xl hover:shadow-cyan-400/20 transition-all`}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 bg-gradient-to-br ${game.color} rounded-xl flex items-center justify-center shadow-lg`}>
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-black text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                GAME RULES
              </h2>
            </div>
            <div className="space-y-3">
              {game.rules.map((rule, index) => (
                <div key={index} className="flex items-start gap-3 group animate-slide-in" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className={`w-8 h-8 bg-gradient-to-br ${game.color} rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform`}>
                    <span className="text-white font-black text-sm" style={{ fontFamily: 'Orbitron, sans-serif' }}>{index + 1}</span>
                  </div>
                  <p className="text-gray-300 font-medium leading-relaxed" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {rule}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Do's and Don'ts */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Do's */}
            <div className="bg-slate-950/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-green-400/40 hover:shadow-2xl hover:shadow-green-400/20 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg animate-bounce">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-black text-green-400" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  DO'S ✓
                </h2>
              </div>
              <div className="space-y-3">
                {game.doList.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 animate-slide-in" style={{ animationDelay: `${index * 150}ms` }}>
                    <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-300 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Don'ts */}
            <div className="bg-slate-950/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-red-400/40 hover:shadow-2xl hover:shadow-red-400/20 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-pink-500 rounded-xl flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '200ms' }}>
                  <XCircle className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-black text-red-400" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                  DON'TS ✗
                </h2>
              </div>
              <div className="space-y-3">
                {game.dontList.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 animate-slide-in" style={{ animationDelay: `${index * 150 + 300}ms` }}>
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <p className="text-gray-300 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pro Tips */}
          <div className="bg-slate-950/80 backdrop-blur-sm rounded-3xl p-8 border-2 border-yellow-400/40 hover:shadow-2xl hover:shadow-yellow-400/20 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg animate-pulse">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-black text-yellow-400" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                PRO TIPS 💡
              </h2>
            </div>
            <div className="space-y-3">
              {game.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-3 animate-slide-in" style={{ animationDelay: `${index * 150}ms` }}>
                  <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white font-black text-xs">💡</span>
                  </div>
                  <p className="text-gray-300 font-medium leading-relaxed" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {tip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center space-y-4">
          <button
            onClick={handleStartPlaying}
            disabled={starting}
            className={`px-12 py-5 bg-gradient-to-r ${game.color} text-white rounded-2xl font-black text-xl hover:shadow-2xl transition-all hover:scale-105 inline-flex items-center gap-3 disabled:opacity-60 disabled:hover:scale-100`}
            style={{ fontFamily: 'Rajdhani, sans-serif' }}
          >
            <Play className="w-7 h-7" />
            {starting ? 'STARTING...' : 'READY TO PLAY? START NOW!'}
          </button>
          <p className="text-gray-400 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Good luck and have fun! 🎮✨
          </p>
        </div>
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
