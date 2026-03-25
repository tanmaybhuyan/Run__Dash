import { ImageWithFallback } from './figma/ImageWithFallback';

export function Impact() {
  return (
    <section id="impact" className="py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1628206554160-63e8c921e398?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMHJlbmV3YWJsZSUyMGVuZXJneXxlbnwxfHx8fDE3NzA4NDg5NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Solar panels"
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="bg-green-500 rounded-2xl p-6 text-white">
                  <div className="text-4xl font-bold mb-2">85%</div>
                  <div className="text-green-100">Carbon Reduction</div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-emerald-500 rounded-2xl p-6 text-white">
                  <div className="text-4xl font-bold mb-2">100K+</div>
                  <div className="text-emerald-100">Volunteers</div>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1612150980845-499487ad24c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMGNsZWFuJTIwd2F0ZXIlMjBlbnZpcm9ubWVudHxlbnwxfHx8fDE3NzA4Njc2NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Clean ocean"
                    className="w-full h-64 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 space-y-6">
            <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              Our Impact
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Real Results, Lasting Change
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Every action counts, and together we're creating measurable impact across the globe. 
              Our data-driven approach ensures that every initiative delivers real, sustainable results.
            </p>
            
            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Environmental Restoration</h4>
                  <p className="text-gray-600">Restored over 50,000 acres of degraded ecosystems worldwide.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Community Empowerment</h4>
                  <p className="text-gray-600">Trained 25,000+ individuals in sustainable practices and green jobs.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Carbon Offsetting</h4>
                  <p className="text-gray-600">Offset 1.5 million tons of CO₂ through our reforestation programs.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
