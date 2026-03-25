import { Quote } from 'lucide-react';

const quotes = [
  {
    text: "The greatest gaming experience of 2026",
    author: "IGN",
    rating: "10/10",
  },
  {
    text: "Endless Escape redefines the survival genre",
    author: "GameSpot",
    rating: "9.5/10",
  },
  {
    text: "Addictive, challenging, and beautifully designed",
    author: "PC Gamer",
    rating: "95/100",
  },
];

export function Quotes() {
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Critics' Choice
          </h2>
          <p className="text-gray-400">What the gaming press is saying</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 transition-all"
            >
              <Quote className="w-10 h-10 text-cyan-400/30 mb-4" />
              <p className="text-lg text-gray-300 mb-6 italic">"{quote.text}"</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">— {quote.author}</span>
                <span className="text-cyan-400 font-bold">{quote.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
