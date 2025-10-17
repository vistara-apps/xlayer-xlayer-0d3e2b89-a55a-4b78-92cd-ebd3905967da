'use client';

import { StarIcon, CheckBadgeIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export function ProvidersList() {
  const providers = Array.from({ length: 9 }, (_, i) => ({
    id: i + 1,
    name: `Provider ${i + 1}`,
    avatar: ['🐋', '🎯', '📈', '🚀', '💎', '🔥', '⚡', '🌟', '🎪'][i],
    reputation: (4.5 + Math.random() * 0.5).toFixed(1),
    subscribers: Math.floor(Math.random() * 2000) + 500,
    winRate: `${Math.floor(Math.random() * 20) + 70}%`,
    totalTrades: Math.floor(Math.random() * 500) + 200,
    verified: Math.random() > 0.3,
  }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
  );
}
