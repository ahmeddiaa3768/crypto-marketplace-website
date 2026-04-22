import { useState } from 'react';
import { Menu, X, TrendingUp, User } from 'lucide-react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">CryptoMarket</span>
          </div>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
              Markets
            </a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
              Trade
            </a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
              Insights
            </a>
            <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium">
              About
            </a>
          </div>

          {/* Desktop actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2 text-white hover:text-cyan-400 transition-colors font-medium">
              Sign In
            </button>
            <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-white/5">
            <div className="flex flex-col gap-4">
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium py-2">
                Markets
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium py-2">
                Trade
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium py-2">
                Insights
              </a>
              <a href="#" className="text-slate-300 hover:text-white transition-colors font-medium py-2">
                About
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-white/5">
                <button className="px-6 py-3 text-white hover:bg-white/5 rounded-lg transition-colors font-medium">
                  Sign In
                </button>
                <button className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg text-white font-semibold">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
