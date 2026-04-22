import { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, DollarSign, Percent } from 'lucide-react';

export function TradingInterface() {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<'market' | 'limit'>('market');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('');

  return (
    <div className="bg-slate-950 py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Trading chart area */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">BTC/USDT</h3>
                  <p className="text-slate-400">Bitcoin</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-white">$67,234.52</div>
                  <div className="flex items-center gap-1 text-emerald-400 justify-end">
                    <ArrowUpRight className="w-4 h-4" />
                    <span className="font-semibold">+2.45%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Price chart visualization */}
            <div className="bg-slate-800/50 rounded-xl p-6 mb-6">
              <div className="flex items-end gap-2 h-64">
                {[...Array(50)].map((_, i) => {
                  const height = 30 + Math.random() * 70;
                  const isGreen = Math.random() > 0.5;
                  return (
                    <div
                      key={i}
                      className={`flex-1 rounded-t transition-all hover:opacity-80 cursor-pointer ${
                        isGreen ? 'bg-emerald-500/60' : 'bg-red-500/60'
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Market stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="text-slate-400 text-sm mb-1">24h High</div>
                <div className="text-white font-semibold text-lg">$68,542.12</div>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="text-slate-400 text-sm mb-1">24h Low</div>
                <div className="text-white font-semibold text-lg">$65,123.45</div>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="text-slate-400 text-sm mb-1">24h Volume</div>
                <div className="text-white font-semibold text-lg">$42.8B</div>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="text-slate-400 text-sm mb-1">Market Cap</div>
                <div className="text-white font-semibold text-lg">$1.32T</div>
              </div>
            </div>
          </div>

          {/* Trading form */}
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Place Order</h3>

            {/* Buy/Sell tabs */}
            <div className="flex gap-2 mb-6 bg-slate-800/50 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('buy')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === 'buy'
                    ? 'bg-emerald-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ArrowUpRight className="w-5 h-5 inline mr-2" />
                Buy
              </button>
              <button
                onClick={() => setActiveTab('sell')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === 'sell'
                    ? 'bg-red-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ArrowDownRight className="w-5 h-5 inline mr-2" />
                Sell
              </button>
            </div>

            {/* Order type */}
            <div className="flex gap-2 mb-6">
              <button
                onClick={() => setOrderType('market')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  orderType === 'market'
                    ? 'bg-cyan-500 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:text-white'
                }`}
              >
                Market
              </button>
              <button
                onClick={() => setOrderType('limit')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  orderType === 'limit'
                    ? 'bg-cyan-500 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:text-white'
                }`}
              >
                Limit
              </button>
            </div>

            {/* Price input (only for limit orders) */}
            {orderType === 'limit' && (
              <div className="mb-6">
                <label className="block text-slate-400 text-sm mb-2">Price</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0.00"
                    className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-4 pl-12 pr-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
              </div>
            )}

            {/* Amount input */}
            <div className="mb-6">
              <label className="block text-slate-400 text-sm mb-2">Amount</label>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl py-4 px-4 pr-16 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                />
                <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 font-medium">
                  BTC
                </span>
              </div>
            </div>

            {/* Percentage buttons */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {[25, 50, 75, 100].map((percent) => (
                <button
                  key={percent}
                  onClick={() => setAmount((67234.52 * percent / 100).toString())}
                  className="py-2 bg-slate-800/50 text-slate-400 rounded-lg hover:bg-slate-700/50 hover:text-white transition-all font-medium"
                >
                  {percent}%
                </button>
              ))}
            </div>

            {/* Total */}
            <div className="bg-slate-800/50 rounded-xl p-4 mb-6">
              <div className="flex justify-between text-slate-400 mb-2">
                <span>Total</span>
                <span className="text-white font-semibold text-lg">
                  ${amount ? (parseFloat(amount) * 67234.52).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  }) : '0.00'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Fee (0.1%)</span>
                <span className="text-slate-400">
                  ${amount ? ((parseFloat(amount) * 67234.52) * 0.001).toFixed(2) : '0.00'}
                </span>
              </div>
            </div>

            {/* Submit button */}
            <button
              className={`w-full py-4 rounded-xl font-semibold text-white transition-all hover:scale-[1.02] ${
                activeTab === 'buy'
                  ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:shadow-lg hover:shadow-emerald-500/50'
                  : 'bg-gradient-to-r from-red-500 to-red-600 hover:shadow-lg hover:shadow-red-500/50'
              }`}
            >
              {activeTab === 'buy' ? 'Buy BTC' : 'Sell BTC'}
            </button>

            {/* Account balance */}
            <div className="mt-6 pt-6 border-t border-slate-700/50">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Available Balance</span>
                <span className="text-white font-semibold">$125,432.18</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
