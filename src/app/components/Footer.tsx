import { Gamepad2, Twitter, Youtube, Twitch, Instagram } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t-2 border-cyan-400/30 py-16 px-6 shadow-[0_-10px_40px_rgba(6,182,212,0.1)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/50">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-black text-lg bg-gradient-to-r from-cyan-400 to-pink-400 bg-clip-text text-transparent">
                  𝕰𝖓𝖉𝖑𝖊𝖘𝖘 𝕰𝖘𝖈𝖆𝖕𝖊
                </h3>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
              The ultimate survival challenge that tests your reflexes and strategy. Are you ready to escape?
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-black text-cyan-400 mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>GAME</h4>
            <ul className="space-y-2">
              <li><a href="#features" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Features</a></li>
              <li><a href="#gameplay" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>How to Play</a></li>
              <li><a href="#modes" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Game Modes</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Leaderboard</a></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-black text-purple-400 mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>COMMUNITY</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Discord</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Forums</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Tournaments</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Fan Content</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-black text-pink-400 mb-4" style={{ fontFamily: 'Rajdhani, sans-serif' }}>SUPPORT</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Report a Bug</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t-2 border-cyan-400/20">
          <p className="text-gray-400 text-sm mb-4 md:mb-0 font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
            © 2026 ENDLESS ESCAPE. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-slate-900 border-2 border-cyan-400/40 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/50 transition-all">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-slate-900 border-2 border-purple-400/40 rounded-lg flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-400 hover:shadow-lg hover:shadow-purple-400/50 transition-all">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-slate-900 border-2 border-pink-400/40 rounded-lg flex items-center justify-center text-gray-400 hover:text-pink-400 hover:border-pink-400 hover:shadow-lg hover:shadow-pink-400/50 transition-all">
              <Twitch className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 bg-slate-900 border-2 border-cyan-400/40 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/50 transition-all">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}