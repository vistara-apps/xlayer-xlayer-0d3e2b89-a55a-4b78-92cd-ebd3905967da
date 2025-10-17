'use client';

import { CheckBadgeIcon, ClockIcon } from '@heroicons/react/24/solid';

export function ActiveSubscriptions() {
  const subscriptions = [
    {
      id: 1,
      provider: 'CryptoWhale',
      avatar: '🐋',
      plan: 'Monthly',
      nextBilling: '2024-02-15',
      status: 'active',
    },
    {
      id: 2,
      provider: 'AlphaHunter',
      avatar: '🎯',
      plan: 'Yearly',
      nextBilling: '2024-12-01',
      status: 'active',
    },
    {
      id: 3,
      provider: 'TrendMaster',
      avatar: '📈',
      plan: 'Monthly',
      nextBilling: '2024-02-20',
      status: 'active',
    },
  ];

  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
      <h2 className="text-white font-bold text-xl mb-6">Active Subscriptions</h2>
      <div className="space-y-4">
        {subscriptions.map((sub) => (
          <div
            key={sub.id}
            className="bg-black rounded-lg p-4 border border-gray-800"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{sub.avatar}</div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-white font-semibold">{sub.provider}</h3>
                    <CheckBadgeIcon className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="text-gray-500 text-xs">{sub.plan} Plan</div>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-green-500 text-xs">Active</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-gray-500 text-xs">
              <ClockIcon className="w-4 h-4" />
              <span>Next billing: {sub.nextBilling}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
