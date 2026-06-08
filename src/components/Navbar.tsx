import { LogOut, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  user: { email: string } | null;
  onLogout: () => void;
  onAuthClick: () => void;
}

export function Navbar({ user, onLogout, onAuthClick }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-cyan-500/20">H</div>
            <span className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">HrazHub</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">Features</a>
            <a href="#" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">Pricing</a>
            <a href="#" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">Solutions</a>
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 rounded-full border border-slate-800">
                  <User size={16} className="text-cyan-400" />
                  <span className="text-sm font-medium">{user.email.split('@')[0]}</span>
                </div>
                <button 
                  onClick={onLogout}
                  className="p-2 hover:bg-red-500/10 hover:text-red-400 rounded-full transition-all text-slate-400"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button 
                onClick={onAuthClick}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-6 py-2 rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/20"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-400"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 p-4 space-y-4">
          <a href="#" className="block text-slate-300 px-4 py-2">Features</a>
          <a href="#" className="block text-slate-300 px-4 py-2">Pricing</a>
          {user ? (
            <button onClick={onLogout} className="w-full text-left text-red-400 px-4 py-2">Sign Out</button>
          ) : (
            <button onClick={onAuthClick} className="w-full bg-cyan-500 text-slate-950 px-4 py-2 rounded-lg font-bold">Sign In</button>
          )}
        </div>
      )}
    </nav>
  );
}
