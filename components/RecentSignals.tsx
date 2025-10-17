'use client';

import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

export function RecentSignals() {
  const signals = [
    {
      id: 1,
      provider: 'CryptoWhale',
      asset: 'BTC/USD',
      type: 'Long',
      entry: '42,500',
      target: '45,000',
      timestamp: '2 hours ago',
      status: 'active',
    },
    {
      id: 2,
      provider: 'AlphaHunter',
      asset: 'ETH/USD',
      type: 'Short',
      entry: '2,250',
      target: '2,100',
      timestamp: '5 hours ago',
      status: 'closed',
    },
    {
      id: 3,
      provider: 'TrendMaster',
      asset: 'SOL/USD',
      type: 'Long',
      entry: '98.50',
      target: '105.00',
      timestamp: '1 day ago',
      status: 'active',
    },
  ];

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <h2 className="text-white font-bold text-xl mb-6">Recent Signals</h2>
      <div className="space-y-4">
        {signals.map((signal) => (
          <div
            key={signal.id}
            className="bg-black rounded-lg p-4 border border-gray-800"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-white font-semibold">{signal.asset}</div>
                <div className="text-gray-500 text-xs">{signal.provider}</div>
              </div>
              <div
                className={`flex items-center space-x-1 px-2 py-1 rounded ${
                  signal.type === 'Long'
                    ? 'bg-green-500 bg-opacity-20 text-green-500'
                    : 'bg-red-500 bg-opacity-20 text-red-500'
                }`}
              >
                {signal.type === 'Long' ? (
                  <ArrowUpIcon className="w-3 h-3" />
                ) : (
                  <ArrowDownIcon className="w-3 h-3" />
                )}
                <span className="text-xs font-semibold">{signal.type}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-2">
              <div>
                <div className="text-gray-500 text-xs">Entry</div>
                <div className="text-white text-sm font-semibold">
                  ${signal.entry}
                </div>
              </div>
              <div>
                <div className="text-gray-500 text-xs">Target</div>
                <div className="text-white text-sm font-semibold">
                  ${signal.target}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500">{signal.timestamp}</span>
              <span
                className={
                  signal.status === 'active' ? 'text-green-500' : 'text-gray-500'
                }
              >
                {signal.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
