import { Leaf, Droplets, Sun, Recycle, Wind, TreePine } from 'lucide-react';

const initiatives = [
  {
    icon: TreePine,
    title: 'Reforestation',
    description: 'Planting millions of trees to restore forests and combat climate change.',
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    icon: Sun,
    title: 'Renewable Energy',
    description: 'Transitioning communities to clean, sustainable energy sources.',
    color: 'bg-amber-100 text-amber-600',
  },
  {
    icon: Droplets,
    title: 'Water Conservation',
    description: 'Protecting water resources and ensuring access to clean water for all.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Recycle,
    title: 'Zero Waste',
    description: 'Promoting circular economy practices and reducing waste to landfills.',
    color: 'bg-teal-100 text-teal-600',
  },
  {
    icon: Wind,
    title: 'Clean Air',
    description: 'Reducing emissions and improving air quality in urban areas.',
    color: 'bg-sky-100 text-sky-600',
  },
  {
    icon: Leaf,
    title: 'Biodiversity',
    description: 'Protecting endangered species and preserving natural ecosystems.',
    color: 'bg-green-100 text-green-600',
  },
];

export function Initiatives() {
  return (
    <section id="initiatives" className="py-20 md:py-32 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
            Our Initiatives
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Making a Difference Together
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're tackling environmental challenges through comprehensive initiatives that address 
            the most pressing issues facing our planet.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initiatives.map((initiative, index) => {
            const Icon = initiative.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className={`w-16 h-16 ${initiative.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {initiative.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {initiative.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
