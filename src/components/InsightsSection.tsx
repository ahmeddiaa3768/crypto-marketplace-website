import { BarChart3, TrendingUp, Users, Activity, Globe, Zap } from 'lucide-react';

export function InsightsSection() {
  const stats = [
    { label: 'Total Trading Volume', value: '$2.4T', change: '+12.5%', icon: BarChart3 },
    { label: 'Active Traders', value: '1.2M', change: '+8.3%', icon: Users },
    { label: 'Markets Listed', value: '340+', change: '+15', icon: Globe },
    { label: 'Avg. Trade Speed', value: '0.03s', change: '-23%', icon: Zap },
  ];

  const insights = [
    {
      title: 'Market Sentiment',
      value: 'Bullish',
      description: 'Overall market showing strong positive momentum',
      trend: 'up',
      percentage: 67,
    },
    {
      title: 'Trading Activity',
      value: 'High',
      description: 'Above average trading volume across major pairs',
      trend: 'up',
      percentage: 82,
    },
    {
      title: 'Volatility Index',
      value: 'Moderate',
      description: 'Balanced market conditions with stable price action',
      trend: 'neutral',
      percentage: 45,
    },
  ];

  return (
    <div className="bg-slate-900 py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Market Insights & Analytics
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Real-time data and comprehensive analysis to power your trading decisions
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-cyan-500/50 transition-all hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-cyan-500/10 rounded-xl group-hover:bg-cyan-500/20 transition-colors">
                  <stat.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <span className="text-emerald-400 text-sm font-semibold">{stat.change}</span>
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-slate-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Insights cards */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {insights.map((insight, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">{insight.title}</h3>
                {insight.trend === 'up' && (
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                )}
                {insight.trend === 'neutral' && (
                  <Activity className="w-5 h-5 text-yellow-400" />
                )}
              </div>
              <div className="mb-4">
                <div className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold ${
                  insight.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' :
                  insight.trend === 'neutral' ? 'bg-yellow-500/10 text-yellow-400' :
                  'bg-slate-700/50 text-slate-300'
                }`}>
                  {insight.value}
                </div>
              </div>
              <p className="text-slate-400 mb-4">{insight.description}</p>
              <div className="relative w-full h-2 bg-slate-700/50 rounded-full overflow-hidden">
                <div
                  className={`absolute left-0 top-0 h-full rounded-full transition-all ${
                    insight.trend === 'up' ? 'bg-emerald-500' :
                    insight.trend === 'neutral' ? 'bg-yellow-500' :
                    'bg-slate-500'
                  }`}
                  style={{ width: `${insight.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Price predictions */}
        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-white mb-6">Price Predictions</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { coin: 'BTC', current: 67234, prediction: 72500, confidence: 78 },
              { coin: 'ETH', current: 3845, prediction: 4200, confidence: 72 },
              { coin: 'SOL', current: 142, prediction: 165, confidence: 65 },
            ].map((pred, index) => (
              <div key={index} className="bg-slate-800/50 rounded-xl p-6">
                <div className="text-cyan-400 font-semibold mb-2">{pred.coin}/USDT</div>
                <div className="mb-4">
                  <div className="text-slate-400 text-sm mb-1">Current Price</div>
                  <div className="text-white font-bold text-2xl">
                    ${pred.current.toLocaleString()}
                  </div>
                </div>
                <div className="mb-4">
                  <div className="text-slate-400 text-sm mb-1">Predicted (7d)</div>
                  <div className="text-emerald-400 font-bold text-2xl">
                    ${pred.prediction.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-400">Confidence</span>
                    <span className="text-white font-semibold">{pred.confidence}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                      style={{ width: `${pred.confidence}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
