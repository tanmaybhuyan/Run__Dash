import { ImageWithFallback } from './figma/ImageWithFallback';

export function Mission() {
  return (
    <section id="mission" className="py-20 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
              Our Mission
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Nurturing Nature, Empowering Communities
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We believe that sustainability isn't just about protecting the environment—it's about 
              creating a harmonious relationship between people and planet. Our mission is to inspire 
              and enable communities worldwide to adopt eco-friendly practices that make a real difference.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Through education, innovation, and collaboration, we're working to build a world where 
              environmental stewardship is not just a choice, but a way of life.
            </p>
            <div className="flex gap-12 pt-4">
              <div>
                <div className="text-4xl font-bold text-green-600">500K+</div>
                <div className="text-gray-600">Trees Planted</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600">150+</div>
                <div className="text-gray-600">Communities</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-green-600">2M+</div>
                <div className="text-gray-600">Lives Impacted</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1762920685336-42bc59bbe700?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFudCUyMGhhbmRzJTIwbmF0dXJlJTIwY2FyZXxlbnwxfHx8fDE3NzA4Njc2NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Hands caring for plants"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-green-500 rounded-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
