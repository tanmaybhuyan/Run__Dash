import { ArrowRight, Mail } from 'lucide-react';

export function CallToAction() {
  return (
    <section className="py-20 md:py-32 px-6 bg-gradient-to-br from-green-600 to-emerald-700">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Join the Movement
        </h2>
        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          Be part of the solution. Subscribe to our newsletter and stay updated on how you 
          can make a difference in your community.
        </p>
        
        <div className="bg-white rounded-2xl p-3 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto mb-12">
          <div className="flex-1 flex items-center gap-3 px-4">
            <Mail className="w-5 h-5 text-gray-400" />
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 outline-none text-gray-900 placeholder-gray-400"
            />
          </div>
          <button className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl flex items-center justify-center gap-2 transition-colors">
            Subscribe
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <span>100% Privacy Protected</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <span>Unsubscribe Anytime</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <span>Weekly Updates</span>
          </div>
        </div>
      </div>
    </section>
  );
}
