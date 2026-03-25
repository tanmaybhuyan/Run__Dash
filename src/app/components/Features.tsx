import { Zap, Users, Shield, Infinity, Clock, Award, Brain, BookOpen, Calculator, Lightbulb, Globe, Smile, Music } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Cognitive Training',
    description: 'Enhance memory, attention span, and problem-solving skills through challenging puzzles and pattern recognition.',
    color: 'from-cyan-400 to-blue-500',
    bgColor: 'bg-cyan-400/10',
    borderColor: 'border-cyan-400/40',
    category: 'Educational',
  },
  {
    icon: Calculator,
    title: 'Math Mastery',
    description: 'Practice arithmetic, algebra, and logic through fast-paced number challenges integrated into gameplay.',
    color: 'from-blue-400 to-purple-500',
    bgColor: 'bg-blue-400/10',
    borderColor: 'border-blue-400/40',
    category: 'Educational',
  },
  {
    icon: BookOpen,
    title: 'Language Learning',
    description: 'Expand vocabulary and language skills with word puzzles and linguistic challenges in multiple languages.',
    color: 'from-purple-400 to-pink-500',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/40',
    category: 'Educational',
  },
  {
    icon: Lightbulb,
    title: 'Strategic Thinking',
    description: 'Develop critical thinking and decision-making abilities through complex scenarios requiring strategic planning.',
    color: 'from-pink-400 to-red-500',
    bgColor: 'bg-pink-400/10',
    borderColor: 'border-pink-400/40',
    category: 'Educational',
  },
  {
    icon: Globe,
    title: 'Geography & History',
    description: 'Explore world landmarks, historical events, and cultural knowledge through immersive level designs.',
    color: 'from-cyan-400 to-teal-400',
    bgColor: 'bg-teal-400/10',
    borderColor: 'border-teal-400/40',
    category: 'Educational',
  },
  {
    icon: Zap,
    title: 'Reflex Challenge',
    description: 'Lightning-fast action sequences that test your reaction time and hand-eye coordination.',
    color: 'from-green-400 to-emerald-500',
    bgColor: 'bg-green-400/10',
    borderColor: 'border-green-400/40',
    category: 'Fun',
  },
  {
    icon: Music,
    title: 'Rhythm Mode',
    description: 'Sync your movements to epic soundtracks, combining music, timing, and pure entertainment.',
    color: 'from-purple-500 to-pink-600',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/40',
    category: 'Fun',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 px-6 relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.08)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/40 rounded-full mb-4 backdrop-blur-sm shadow-lg shadow-cyan-500/20">
            <span className="text-sm font-bold text-cyan-300" style={{ fontFamily: 'Rajdhani, sans-serif' }}>GAME FEATURES</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            LEARN WHILE YOU PLAY
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            Experience educational gaming like never before. Train your brain while having fun!
          </p>
        </div>

        {/* Educational Features */}
        <div className="mb-12">
          <h3 className="text-2xl font-black text-cyan-400 mb-6 text-center" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            📚 EDUCATIONAL FEATURES
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {features.filter(f => f.category === 'Educational').map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`group bg-slate-950/80 backdrop-blur-sm rounded-2xl p-8 border-2 ${feature.borderColor} hover:shadow-2xl hover:shadow-cyan-400/30 transition-all hover:scale-105`}
                >
                  <div className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 border-2 ${feature.borderColor} shadow-lg`}>
                    <div className={`w-8 h-8 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-black text-white mb-3 group-hover:text-cyan-400 transition-colors" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Fun Features */}
        <div>
          <h3 className="text-2xl font-black text-pink-400 mb-6 text-center" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            🎮 PURE ENTERTAINMENT
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {features.filter(f => f.category === 'Fun').map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className={`group bg-slate-950/80 backdrop-blur-sm rounded-2xl p-8 border-2 ${feature.borderColor} hover:shadow-2xl hover:shadow-pink-400/30 transition-all hover:scale-105`}
                >
                  <div className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 border-2 ${feature.borderColor} shadow-lg`}>
                    <div className={`w-8 h-8 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-black text-white mb-3 group-hover:text-pink-400 transition-colors" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
