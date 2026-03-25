import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Arjun Patel',
    level: '127',
    role: 'Pro Gamer',
    content: 'The most addictive game I\'ve played in years. The procedural generation keeps every run fresh and exciting!',
    rating: 5,
    avatar: '🎮',
  },
  {
    name: 'Priya Sharma',
    level: '89',
    role: 'Speedrunner',
    content: 'Time Trial mode is absolutely insane! The competition is fierce and the mechanics are perfectly polished.',
    rating: 5,
    avatar: '⚡',
  },
  {
    name: 'Vikram Singh',
    level: '203',
    role: 'Content Creator',
    content: 'My viewers can\'t get enough of Endless Escape streams. The Nightmare mode keeps them on the edge of their seats.',
    rating: 5,
    avatar: '👑',
  },
  {
    name: 'Kavita Reddy',
    level: '56',
    role: 'Casual Player',
    content: 'Even as a casual player, I can enjoy Survival mode. The progression system is rewarding and never feels grindy.',
    rating: 5,
    avatar: '🌟',
  },
  {
    name: 'Rajesh Kumar',
    level: '145',
    role: 'Tournament Winner',
    content: 'Won my first esports tournament playing this. The skill ceiling is incredibly high and it rewards practice.',
    rating: 5,
    avatar: '🏆',
  },
  {
    name: 'Lakshmi Iyer',
    level: '78',
    role: 'Co-op Enthusiast',
    content: 'Playing with friends in multiplayer mode is a blast! The teamwork mechanics are brilliant.',
    rating: 5,
    avatar: '🎯',
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-4 backdrop-blur-sm">
            <span className="text-sm font-medium text-cyan-300">Player Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            What Players Are Saying
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join thousands of satisfied players in the ultimate escape challenge.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20 transition-all hover:scale-105"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-cyan-400 text-cyan-400" />
                ))}
              </div>

              {/* Review Content */}
              <p className="text-gray-300 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Player Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-cyan-500/20">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.role} • Level {testimonial.level}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Stats */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              4.9/5
            </div>
            <div className="text-gray-400">Average Rating</div>
          </div>
          <div className="text-center bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              50K+
            </div>
            <div className="text-gray-400">Reviews</div>
          </div>
          <div className="text-center bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-cyan-500/20">
            <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-2">
              98%
            </div>
            <div className="text-gray-400">Would Recommend</div>
          </div>
        </div>
      </div>
    </section>
  );
}
