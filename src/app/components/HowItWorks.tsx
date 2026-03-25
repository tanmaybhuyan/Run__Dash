import { Download, UserPlus, Gamepad2, Trophy } from 'lucide-react';

const steps = [
  {
    icon: Download,
    title: 'Download',
    description: 'Get Endless Escape for free on your platform of choice.',
    step: '01',
  },
  {
    icon: UserPlus,
    title: 'Create Account',
    description: 'Sign up and customize your player profile with unique avatars.',
    step: '02',
  },
  {
    icon: Gamepad2,
    title: 'Start Playing',
    description: 'Jump into your first level and master the controls.',
    step: '03',
  },
  {
    icon: Trophy,
    title: 'Compete & Win',
    description: 'Climb the leaderboards and earn exclusive rewards.',
    step: '04',
  },
];

export function HowItWorks() {
  return (
    <section id="gameplay" className="py-20 md:py-32 px-6 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:30px_30px]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-4 backdrop-blur-sm">
            <span className="text-sm font-medium text-cyan-300">Getting Started</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            How to Play
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get started in 4 simple steps and join millions of players worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative group"
              >
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-cyan-500/50 to-blue-500/50"></div>
                )}

                <div className="relative bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20 transition-all hover:scale-105">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/50 border-4 border-slate-900">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6 border border-cyan-500/20 group-hover:bg-cyan-500/20 transition-colors">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full font-medium hover:shadow-xl hover:shadow-cyan-500/50 transition-all hover:scale-105">
            Download Now - Free to Play
          </button>
        </div>
      </div>
    </section>
  );
}
