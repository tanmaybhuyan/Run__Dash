import { Palette, Music, Headphones, Star } from 'lucide-react';

const additionalFeatures = [
  {
    icon: Palette,
    title: 'Custom Skins',
    description: 'Unlock hundreds of unique character skins and customize your look',
    color: 'from-pink-500 to-purple-500',
  },
  {
    icon: Music,
    title: 'Epic Soundtrack',
    description: 'Immersive music by award-winning composers enhances every moment',
    color: 'from-purple-500 to-blue-500',
  },
  {
    icon: Headphones,
    title: 'Voice Chat',
    description: 'Built-in voice communication for seamless team coordination',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Star,
    title: 'Battle Pass',
    description: 'Seasonal content with exclusive rewards and challenges',
    color: 'from-cyan-500 to-green-500',
  },
];

export function AdditionalFeatures() {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-4 backdrop-blur-sm">
            <span className="text-sm font-medium text-purple-300">And Much More</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Endless Customization
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Express yourself with deep customization options and exclusive content.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {additionalFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20 transition-all hover:scale-105 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center shadow-lg">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className={`text-lg font-bold mb-2 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
