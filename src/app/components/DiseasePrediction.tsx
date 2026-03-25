import { TrendingUp, Users, Globe, Trophy } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '500K+',
    label: 'Active Players',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Globe,
    value: '150+',
    label: 'Countries',
    color: 'from-blue-500 to-purple-500',
  },
  {
    icon: TrendingUp,
    value: '1M+',
    label: 'Daily Plays',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Trophy,
    value: '$100K',
    label: 'Prize Pool',
    color: 'from-pink-500 to-red-500',
  },
];

export function DiseasePrediction() {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-4 backdrop-blur-sm">
            <span className="text-sm font-medium text-cyan-300">Global Community</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join the Movement
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Be part of the fastest-growing gaming community in the world.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20 transition-all hover:scale-105 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center shadow-lg">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className={`text-4xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
