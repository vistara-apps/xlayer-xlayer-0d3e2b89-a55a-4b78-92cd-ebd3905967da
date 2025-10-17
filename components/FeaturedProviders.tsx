'use client';

import { StarIcon, CheckBadgeIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export function FeaturedProviders() {
  const providers = [
    {
      id: 1,
      name: 'CryptoWhale',
      avatar: '🐋',
      reputation: 4.8,
      subscribers: 1234,
      winRate: '78%',
      totalTrades: 456,
      verified: true,
    },
    {
      id: 2,
      name: 'AlphaHunter',
      avatar: '🎯',
      reputation: 4.6,
      subscribers: 892,
      winRate: '72%',
      totalTrades: 328,
      verified: true,
    },
    {
      id: 3,
      name: 'TrendMaster',
      avatar: '📈',
      reputation: 4.9,
      subscribers: 2156,
      winRate: '81%',
      totalTrades: 612,
      verified: true,
    },
  ];

  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">Featured Signal Providers</h2>
          <p className="text-gray-500 text-lg">
            Top-rated providers with verified on-chain performance
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {providers.map((provider) => (
            <div
              key={provider.id}
              className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-4xl">{provider.avatar}</div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-white font-semibold">{provider.name}</h3>
                      {provider.verified && (
                        <CheckBadgeIcon className="w-5 h-5 text-blue-500" />
                      )}
                    </div>
                    <div className="flex items-center space-x-1 mt-1">
                      <StarIcon className="w-4 h-4 text-yellow-500" />
                      <span className="text-gray-500 text-sm">{provider.reputation}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-gray-500 text-xs mb-1">Win Rate</div>
                  <div className="text-white font-semibold">{provider.winRate}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs mb-1">Total Trades</div>
                  <div className="text-white font-semibold">{provider.totalTrades}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs mb-1">Subscribers</div>
                  <div className="text-white font-semibold">{provider.subscribers}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs mb-1">Status</div>
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-green-500 text-xs">Active</span>
                  </div>
                </div>
              </div>

              <Link
                href={`/providers/${provider.id}`}
                className="block w-full text-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold text-sm"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/providers"
            className="inline-flex items-center text-blue-500 hover:text-blue-600 font-semibold"
          >
            View All Providers
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
