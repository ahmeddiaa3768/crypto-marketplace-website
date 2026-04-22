import { Shield, Zap, Lock, Globe, Smartphone, TrendingUp, Clock, Users, Award, DollarSign, BarChart2, Layers } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: 'Bank-Grade Security',
      description: 'Multi-layered security with cold storage, 2FA, and insurance protection for your digital assets.',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Zap,
      title: 'Lightning Fast Trades',
      description: 'Execute trades in milliseconds with our high-performance matching engine.',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: Lock,
      title: 'Private & Secure',
      description: 'End-to-end encryption and strict privacy policies to protect your data.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Globe,
      title: 'Global Access',
      description: 'Trade 24/7 from anywhere in the world with multi-currency support.',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Smartphone,
      title: 'Mobile Trading',
      description: 'Full-featured mobile apps for iOS and Android with real-time notifications.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: TrendingUp,
      title: 'Advanced Analytics',
      description: 'Professional charting tools with 100+ technical indicators.',
      gradient: 'from-red-500 to-orange-500',
    },
    {
      icon: Clock,
      title: 'Instant Deposits',
      description: 'Quick deposits and withdrawals with multiple payment methods.',
      gradient: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Users,
      title: 'Expert Support',
      description: '24/7 customer support from our team of crypto experts.',
      gradient: 'from-pink-500 to-rose-500',
    },
    {
      icon: Award,
      title: 'Industry Leading',
      description: 'Award-winning platform trusted by millions of traders worldwide.',
      gradient: 'from-amber-500 to-yellow-500',
    },
    {
      icon: DollarSign,
      title: 'Low Fees',
      description: 'Competitive trading fees starting from 0.1% with volume discounts.',
      gradient: 'from-emerald-500 to-green-500',
    },
    {
      icon: BarChart2,
      title: 'Real-Time Data',
      description: 'Live market data and price feeds with zero latency.',
      gradient: 'from-violet-500 to-purple-500',
    },
    {
      icon: Layers,
      title: 'Multiple Markets',
      description: 'Access spot, margin, and futures trading all in one platform.',
      gradient: 'from-teal-500 to-cyan-500',
    },
  ];

  return (
    <div className="bg-slate-950 py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium mb-6">
            <Award className="w-4 h-4" />
            Premium Features
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need to Trade
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Professional tools and features designed for both beginners and advanced traders
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl p-8 hover:border-slate-700 transition-all hover:scale-105 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800/0 via-slate-800/0 to-slate-800/50 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  {feature.title}
                </h3>

                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className={`absolute -bottom-24 -right-24 w-48 h-48 bg-gradient-to-br ${feature.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity`} />
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Start Trading in Minutes
              </h3>
              <p className="text-slate-400 mb-6 text-lg">
                Join millions of traders and get access to the most advanced cryptocurrency trading platform.
              </p>
              <ul className="space-y-3">
                {['Create your free account', 'Verify your identity', 'Deposit funds and start trading'].map((step, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-sm font-bold">
                      {i + 1}
                    </div>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Users', value: '5M+' },
                { label: 'Daily Volume', value: '$2.4B' },
                { label: 'Countries', value: '180+' },
                { label: 'Uptime', value: '99.9%' },
              ].map((stat, i) => (
                <div key={i} className="bg-slate-900/50 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
