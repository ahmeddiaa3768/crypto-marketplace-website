import { useState } from 'react';
import { Mail, Send, TrendingUp, Bell, Newspaper, CheckCircle } from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  const benefits = [
    { icon: TrendingUp, text: 'Daily market analysis and insights' },
    { icon: Bell, text: 'Real-time price alerts and notifications' },
    { icon: Newspaper, text: 'Exclusive trading tips and strategies' },
  ];

  return (
    <div className="bg-slate-950 py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Main CTA */}
        <div className="relative overflow-hidden bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-slate-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-3xl p-12 md:p-16 mb-12">
          {/* Animated background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium mb-6">
              <Mail className="w-4 h-4" />
              Join Our Community
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Stay Ahead of the Market
            </h2>

            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Get exclusive insights, market analysis, and trading signals delivered straight to your inbox
            </p>

            {/* Newsletter Form */}
            <form onSubmit={handleSubmit} className="max-w-xl mx-auto mb-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={subscribed}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  {subscribed ? (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Subscribed!
                    </>
                  ) : (
                    <>
                      Subscribe
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 text-slate-300 bg-slate-900/50 backdrop-blur-sm rounded-xl p-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <span className="text-sm">{benefit.text}</span>
                </div>
              ))}
            </div>

            <p className="text-slate-500 text-sm mt-6">
              Join 500,000+ traders. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Final CTA Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Get Started Card */}
          <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 md:p-10">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Start Trading?
            </h3>
            <p className="text-slate-400 mb-6 text-lg">
              Create your account in minutes and join millions of traders worldwide
            </p>
            <ul className="space-y-3 mb-8">
              {[
                'No minimum deposit required',
                'Instant account verification',
                'Free demo account available',
                'Withdraw funds anytime',
              ].map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            <button className="w-full py-4 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-emerald-500/50 transition-all hover:scale-105">
              Create Free Account
            </button>
          </div>

          {/* App Download Card */}
          <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 md:p-10">
            <h3 className="text-3xl font-bold text-white mb-4">
              Trade on the Go
            </h3>
            <p className="text-slate-400 mb-6 text-lg">
              Download our mobile app and trade anywhere, anytime
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-slate-400 text-sm">Download on the</div>
                  <div className="text-white font-semibold text-lg">App Store</div>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-slate-400 text-sm">Get it on</div>
                  <div className="text-white font-semibold text-lg">Google Play</div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              Rated 4.9 stars with 500K+ downloads
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
