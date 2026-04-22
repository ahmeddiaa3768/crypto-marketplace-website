import { useState, useEffect } from 'react';
import { TrendingUp, Zap, Shield, Globe } from 'lucide-react';

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const parallaxX = (mousePosition.x - window.innerWidth / 2) * 0.02;
  const parallaxY = (mousePosition.y - window.innerHeight / 2) * 0.02;

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div
          className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${parallaxX * 2}px, ${parallaxY * 2 - scrollY * 0.5}px)`,
          }}
        />
        <div
          className="absolute top-40 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${-parallaxX * 1.5}px, ${-parallaxY * 1.5 - scrollY * 0.3}px)`,
            animationDelay: '1s',
          }}
        />
        <div
          className="absolute bottom-20 left-1/2 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${parallaxX}px, ${parallaxY - scrollY * 0.4}px)`,
            animationDelay: '2s',
          }}
        />
      </div>

      {/* Floating 3D elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium mb-8 backdrop-blur-sm">
            <Zap className="w-4 h-4" />
            Trade with Lightning Speed
          </div>

          {/* Main heading */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent animate-gradient">
            The Future of
            <br />
            Crypto Trading
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience the most advanced cryptocurrency marketplace with real-time insights,
            professional trading tools, and institutional-grade security.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl font-semibold text-white overflow-hidden transition-all hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105">
              <span className="relative z-10">Start Trading Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl font-semibold text-white hover:bg-white/10 transition-all hover:scale-105">
              View Markets
            </button>
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: TrendingUp, title: 'Real-Time Analytics', desc: 'Advanced market insights' },
              { icon: Shield, title: 'Bank-Level Security', desc: 'Your assets are protected' },
              { icon: Globe, title: 'Global Markets', desc: 'Trade 24/7 worldwide' },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-all hover:scale-105 hover:border-cyan-500/50"
                style={{
                  transform: `translateY(${scrollY * 0.1}px)`,
                }}
              >
                <feature.icon className="w-8 h-8 text-cyan-400 mb-4 mx-auto group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-24 md:h-32"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C300,100 900,0 1200,50 L1200,120 L0,120 Z"
            fill="rgb(15, 23, 42)"
            opacity="0.5"
          />
        </svg>
      </div>
    </div>
  );
}
