import { Download, Smartphone, Monitor, Gamepad } from 'lucide-react';

export function UploadSection() {
  return (
    <section className="py-20 md:py-32 px-6 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-4 backdrop-blur-sm">
            <span className="text-sm font-medium text-cyan-300">Available Now</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Download on Your Platform
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Play Endless Escape on any device. Cross-platform support with cloud save sync.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* PC Download */}
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/20 transition-all hover:scale-105">
            <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-6 border border-cyan-500/20 mx-auto">
              <Monitor className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 text-center">PC / Mac</h3>
            <p className="text-gray-400 text-center mb-6">Windows 10+, macOS 11+</p>
            <button className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              Download
            </button>
          </div>

          {/* Console */}
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/20 transition-all hover:scale-105">
            <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 border border-purple-500/20 mx-auto">
              <Gamepad className="w-8 h-8 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 text-center">Console</h3>
            <p className="text-gray-400 text-center mb-6">PS5, Xbox Series X/S</p>
            <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              Get on Console
            </button>
          </div>

          {/* Mobile */}
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/20 transition-all hover:scale-105">
            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20 mx-auto">
              <Smartphone className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 text-center">Mobile</h3>
            <p className="text-gray-400 text-center mb-6">iOS 14+, Android 10+</p>
            <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              Download App
            </button>
          </div>
        </div>

        {/* System Requirements */}
        <div className="mt-16 bg-slate-900/30 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/20 max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-white mb-6 text-center">Minimum System Requirements</h3>
          <div className="grid md:grid-cols-2 gap-8 text-sm">
            <div>
              <h4 className="text-cyan-400 font-semibold mb-3">PC Requirements</h4>
              <ul className="space-y-2 text-gray-400">
                <li>• OS: Windows 10 64-bit</li>
                <li>• Processor: Intel Core i5-7400</li>
                <li>• Memory: 8 GB RAM</li>
                <li>• Graphics: NVIDIA GTX 1050</li>
                <li>• Storage: 15 GB available space</li>
              </ul>
            </div>
            <div>
              <h4 className="text-cyan-400 font-semibold mb-3">Recommended</h4>
              <ul className="space-y-2 text-gray-400">
                <li>• OS: Windows 11 64-bit</li>
                <li>• Processor: Intel Core i7-9700K</li>
                <li>• Memory: 16 GB RAM</li>
                <li>• Graphics: NVIDIA RTX 2060</li>
                <li>• Storage: 15 GB SSD</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
