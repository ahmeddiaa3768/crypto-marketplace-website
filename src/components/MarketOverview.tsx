import { TrendingUp, TrendingDown } from 'lucide-react';

interface MarketData {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume: string;
  marketCap: string;
  chart: number[];
}

const mockMarketData: MarketData[] = [
  {
    id: '1',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 67234.52,
    change24h: 2.45,
    volume: '$42.8B',
    marketCap: '$1.32T',
    chart: [65, 68, 64, 70, 67, 72, 69, 67],
  },
  {
    id: '2',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3845.21,
    change24h: -1.23,
    volume: '$18.2B',
    marketCap: '$462.5B',
    chart: [40, 42, 39, 38, 41, 37, 39, 38],
  },
  {
    id: '3',
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.5678,
    change24h: 5.67,
    volume: '$892M',
    marketCap: '$20.1B',
    chart: [0.5, 0.52, 0.54, 0.53, 0.56, 0.55, 0.57, 0.57],
  },
  {
    id: '4',
    name: 'Solana',
    symbol: 'SOL',
    price: 142.34,
    change24h: 3.89,
    volume: '$3.2B',
    marketCap: '$63.8B',
    chart: [135, 138, 136, 140, 142, 141, 143, 142],
  },
  {
    id: '5',
    name: 'Polkadot',
    symbol: 'DOT',
    price: 7.23,
    change24h: -2.14,
    volume: '$234M',
    marketCap: '$9.8B',
    chart: [7.5, 7.3, 7.4, 7.2, 7.1, 7.3, 7.2, 7.2],
  },
  {
    id: '6',
    name: 'Ripple',
    symbol: 'XRP',
    price: 0.6234,
    change24h: 1.56,
    volume: '$1.8B',
    marketCap: '$33.5B',
    chart: [0.61, 0.62, 0.61, 0.63, 0.62, 0.64, 0.62, 0.62],
  },
];

function MiniChart({ data, isPositive }: { data: number[]; isPositive: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;
  const width = 100;
  const height = 40;

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg width={width} height={height} className="ml-auto">
      <polyline
        points={points}
        fill="none"
        stroke={isPositive ? '#10b981' : '#ef4444'}
        strokeWidth="2"
        className="transition-all"
      />
    </svg>
  );
}

export function MarketOverview() {
  return (
    <div className="bg-slate-900 py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Market Overview
          </h2>
          <p className="text-slate-400 text-lg">
            Real-time prices and trends across top cryptocurrencies
          </p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left py-4 px-6 text-slate-400 font-semibold text-sm">
                    Asset
                  </th>
                  <th className="text-right py-4 px-6 text-slate-400 font-semibold text-sm">
                    Price
                  </th>
                  <th className="text-right py-4 px-6 text-slate-400 font-semibold text-sm">
                    24h Change
                  </th>
                  <th className="text-right py-4 px-6 text-slate-400 font-semibold text-sm">
                    Volume
                  </th>
                  <th className="text-right py-4 px-6 text-slate-400 font-semibold text-sm">
                    Market Cap
                  </th>
                  <th className="text-right py-4 px-6 text-slate-400 font-semibold text-sm">
                    Last 7 Days
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockMarketData.map((asset) => {
                  const isPositive = asset.change24h > 0;
                  return (
                    <tr
                      key={asset.id}
                      className="border-b border-slate-700/30 hover:bg-slate-700/30 transition-colors cursor-pointer"
                    >
                      <td className="py-5 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center font-bold text-white">
                            {asset.symbol.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-white">{asset.name}</div>
                            <div className="text-sm text-slate-400">{asset.symbol}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-5 px-6 text-right">
                        <div className="font-semibold text-white">
                          ${asset.price.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </div>
                      </td>
                      <td className="py-5 px-6 text-right">
                        <div
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-semibold ${
                            isPositive
                              ? 'text-emerald-400 bg-emerald-500/10'
                              : 'text-red-400 bg-red-500/10'
                          }`}
                        >
                          {isPositive ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          {Math.abs(asset.change24h)}%
                        </div>
                      </td>
                      <td className="py-5 px-6 text-right text-slate-300 font-medium">
                        {asset.volume}
                      </td>
                      <td className="py-5 px-6 text-right text-slate-300 font-medium">
                        {asset.marketCap}
                      </td>
                      <td className="py-5 px-6">
                        <MiniChart data={asset.chart} isPositive={isPositive} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
