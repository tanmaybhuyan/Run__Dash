import { Rocket, Zap, Shield, Trophy } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const features = [
  {
    icon: Rocket,
    title: 'Instant Action',
    description: 'Jump straight into the game with no waiting times',
  },
  {
    icon: Zap,
    title: 'Fast Matchmaking',
    description: 'Find opponents in seconds with smart algorithms',
  },
  {
    icon: Shield,
    title: 'Fair Play',
    description: 'Anti-cheat system ensures competitive integrity',
  },
  {
    icon: Trophy,
    title: 'Seasonal Rewards',
    description: 'Earn exclusive items every season',
  },
];

export function EnhancedUpload() {
  return (
    <section className="py-20 md:py-32 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-cyan-500/20 border border-cyan-500/20">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1665041974623-d398d035023e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb250cm9sbGVyJTIwY29uc29sZSUyMHNldHVwfGVufDF8fHx8MTc3MTkzMjM3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Gaming setup"
                className="w-full h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
            </div>
          </div>

          {/* Right - Features */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-4 backdrop-blur-sm">
                <span className="text-sm font-medium text-cyan-300">Premium Features</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Built for Gamers
              </h2>
              <p className="text-xl text-gray-400 mb-8">
                Everything you need for the ultimate competitive gaming experience.
              </p>
            </div>

            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="flex gap-4 items-start bg-slate-900/30 backdrop-blur-sm rounded-xl p-4 border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1">{feature.title}</h3>
                      <p className="text-gray-400 text-sm">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-medium hover:shadow-xl hover:shadow-cyan-500/50 transition-all hover:scale-105">
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
