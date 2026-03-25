import { Swords, Target, Crown, Heart, Shield, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Link } from 'react-router';

const gameModes = [
  {
    icon: Swords,
    title: 'Survival Mode',
    difficulty: 'Medium',
    description: 'Fight to survive as long as possible against endless waves of challenges.',
    image: 'https://images.unsplash.com/photo-1771014817844-327a14245bd1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZ2FtaW5nJTIwc2V0dXAlMjBuZW9uJTIwbGlnaHRzfGVufDF8fHx8MTc3MTkzMjM3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-400/10',
    borderColor: 'border-cyan-400/30',
    details: [
      { icon: Heart, text: '3 Lives System' },
      { icon: Shield, text: 'Power-ups Available' },
      { icon: Zap, text: 'Progressive Difficulty' },
    ],
    features: [
      'Waves get progressively harder every 5 levels',
      'Collect coins to unlock power-ups and shields',
      'Educational challenges mixed with action sequences',
      'Global leaderboard tracking',
    ],
  },
  {
    icon: Target,
    title: 'Time Trial',
    difficulty: 'Hard',
    description: 'Race against time through challenging levels. Every second counts!',
    image: 'https://images.unsplash.com/photo-1759701547201-04a7366e3439?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3BvcnRzJTIwZ2FtZXIlMjBwbGF5aW5nJTIwY29tcGV0aXRpdmV8ZW58MXx8fHwxNzcxOTMyMzc0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-blue-400 to-purple-500',
    bgColor: 'bg-blue-400/10',
    borderColor: 'border-blue-400/30',
    details: [
      { icon: Target, text: 'Precision Required' },
      { icon: Zap, text: 'Speed Bonuses' },
      { icon: Crown, text: 'World Records' },
    ],
    features: [
      'Complete levels before time runs out',
      'Bonus time for perfect answers and quick reflexes',
      'Compete for fastest completion times globally',
      'Unlock special rewards for beating records',
    ],
  },
  {
    icon: Crown,
    title: 'Nightmare Mode',
    difficulty: 'Extreme',
    description: 'Only for the elite. Insane difficulty with permadeath. Can you conquer it?',
    image: 'https://images.unsplash.com/photo-1640823127518-65e1ad563576?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMFZSJTIwZ2FtaW5nfGVufDF8fHx8MTc3MTkzMjM3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'from-purple-400 to-pink-500',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/30',
    details: [
      { icon: Crown, text: 'Permadeath Active' },
      { icon: Zap, text: 'Maximum Speed' },
      { icon: Shield, text: 'No Power-ups' },
    ],
    features: [
      'One life only - no continues or checkpoints',
      'Extreme difficulty from the very first level',
      'Advanced educational challenges requiring mastery',
      'Elite leaderboard for only the best players',
    ],
  },
];

export function AgeGroups() {
  return (
    <section id="modes" className="py-20 md:py-32 px-6 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-2 border-purple-400/40 rounded-full mb-4 backdrop-blur-sm shadow-lg shadow-purple-500/20">
            <span className="text-sm font-bold text-purple-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>CHOOSE YOUR CHALLENGE</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            MULTIPLE GAME MODES
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            From learning-focused challenges to hardcore survival - there's a mode for every skill level.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {gameModes.map((mode, index) => {
            const Icon = mode.icon;
            return (
              <div
                key={index}
                className={`group bg-slate-950/80 backdrop-blur-sm rounded-3xl overflow-hidden border-2 ${mode.borderColor} hover:border-opacity-80 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all hover:scale-105`}
              >
                {/* Mode Image */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={mode.image}
                    alt={mode.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent"></div>
                  
                  {/* Icon Badge */}
                  <div className={`absolute top-4 right-4 w-14 h-14 ${mode.bgColor} backdrop-blur-md rounded-xl flex items-center justify-center border-2 ${mode.borderColor} shadow-lg`}>
                    <div className={`w-10 h-10 bg-gradient-to-br ${mode.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Difficulty Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-slate-950/90 backdrop-blur-sm border-2 border-cyan-400/30 rounded-full shadow-lg">
                    <span className="text-xs font-bold text-cyan-400" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{mode.difficulty}</span>
                  </div>
                </div>

                {/* Mode Content */}
                <div className="p-6">
                  <h3 className={`text-2xl font-black mb-3 bg-gradient-to-r ${mode.color} bg-clip-text text-transparent`} style={{ fontFamily: 'Orbitron, sans-serif' }}>
                    {mode.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {mode.description}
                  </p>

                  {/* Details Icons */}
                  <div className="flex gap-2 mb-6 flex-wrap">
                    {mode.details.map((detail, idx) => {
                      const DetailIcon = detail.icon;
                      return (
                        <div key={idx} className={`flex items-center gap-1.5 px-3 py-1.5 ${mode.bgColor} border ${mode.borderColor} rounded-lg`}>
                          <DetailIcon className="w-3.5 h-3.5 text-cyan-400" />
                          <span className="text-xs text-gray-300 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{detail.text}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Features List */}
                  <div className="space-y-2 mb-6">
                    {mode.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-gray-400 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link to={"/mode/" + (index === 0 ? 'survival' : index === 1 ? 'time-trial' : 'nightmare')}>
                    <button 
                      className={`w-full py-3 bg-gradient-to-r ${mode.color} text-white rounded-xl font-bold hover:shadow-lg transition-all`} 
                      style={{ fontFamily: 'Rajdhani, sans-serif' }}
                      onClick={() => console.log('Navigating to mode:', index === 0 ? 'survival' : index === 1 ? 'time-trial' : 'nightmare')}
                    >
                      SELECT MODE
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}