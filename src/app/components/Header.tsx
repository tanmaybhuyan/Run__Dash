import { Gamepad2, Menu, X, LogOut, User } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isGamesPage = location.pathname === '/games' || location.pathname.startsWith('/games/') || location.pathname.startsWith('/mode/');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-cyan-400/30 shadow-lg shadow-cyan-500/10">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/50 group-hover:shadow-cyan-400/70 transition-all">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-black bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                𝕰𝖓𝖉𝖑𝖊𝖘𝖘 𝕰𝖘𝖈𝖆𝖕𝖊
              </h1>
              <p className="text-xs text-cyan-400/80" style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 500 }}>The Ultimate Challenge</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {!user ? (
              <>
                {!isGamesPage ? (
                  <>
                    <a href="#features" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Features</a>
                    <a href="#gameplay" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Gameplay</a>
                    <a href="#modes" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Game Modes</a>
                  </>
                ) : (
                  <Link to="/" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Home</Link>
                )}
                <Link to="/login" className="px-5 py-2 text-cyan-400 border-2 border-cyan-400/50 rounded-full hover:bg-cyan-400/10 hover:border-cyan-400 transition-all font-semibold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Login
                </Link>
                <Link to="/signup" className="px-5 py-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg hover:shadow-pink-500/50 transition-all font-semibold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                {!isGamesPage && <Link to="/games" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Games</Link>}
                {isGamesPage && <Link to="/" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Home</Link>}
                <Link to="/profile" className="text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Profile</Link>
                <div className="flex items-center gap-3 px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 rounded-full">
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                      {user.firstName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-cyan-400" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {user.firstName}
                  </span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-5 py-2 text-pink-400 border-2 border-pink-400/50 rounded-full hover:bg-pink-400/10 hover:border-pink-400 transition-all font-semibold" 
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </>
            )}
          </div>

          <button 
            className="md:hidden text-cyan-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 border-t border-cyan-400/20 pt-4">
            {!user ? (
              <>
                {!isGamesPage ? (
                  <>
                    <a href="#features" className="block text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Features</a>
                    <a href="#gameplay" className="block text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Gameplay</a>
                    <a href="#modes" className="block text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Game Modes</a>
                  </>
                ) : (
                  <Link to="/" className="block text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Home</Link>
                )}
                <Link to="/login" className="block w-full text-center px-5 py-2 text-cyan-400 border-2 border-cyan-400/50 rounded-full hover:bg-cyan-400/10 transition-all font-semibold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Login
                </Link>
                <Link to="/signup" className="block w-full text-center px-5 py-2 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 text-white rounded-full hover:shadow-lg hover:shadow-pink-500/50 transition-all font-semibold" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                {!isGamesPage && <Link to="/games" className="block text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Games</Link>}
                {isGamesPage && <Link to="/" className="block text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Home</Link>}
                <Link to="/profile" className="block text-gray-300 hover:text-cyan-400 transition-colors font-medium" style={{ fontFamily: 'Rajdhani, sans-serif' }}>Profile</Link>
                <div className="flex items-center gap-3 px-4 py-2 bg-cyan-400/10 border border-cyan-400/30 rounded-full">
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-white" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                      {user.firstName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-sm font-bold text-cyan-400" style={{ fontFamily: 'Rajdhani, sans-serif' }}>
                    {user.firstName}
                  </span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-5 py-2 text-pink-400 border-2 border-pink-400/50 rounded-full hover:bg-pink-400/10 hover:border-pink-400 transition-all font-semibold" 
                  style={{ fontFamily: 'Rajdhani, sans-serif' }}
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}