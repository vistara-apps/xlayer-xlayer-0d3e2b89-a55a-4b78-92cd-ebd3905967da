'use client';

import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

export function DashboardStats() {
  const stats = [
    {
      label: 'Active Subscriptions',
      value: '3',
      change: '+1',
      trend: 'up',
    },
    {
      label: 'Total Spent (OKB)',
      value: '12.5',
      change: '+2.3',
      trend: 'up',
    },
    {
      label: 'Signals Received',
      value: '47',
      change: '+12',
      trend: 'up',
    },
    {
      label: 'Avg. Win Rate',
      value: '76%',
      change: '-2%',
      trend: 'down',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-gray-900 rounded-lg p-6 border border-gray-800"
        >
          <div className="text-gray-500 text-sm mb-2">{stat.label}</div>
          <div className="flex items-end justify-between">
            <div className="text-3xl font-bold text-white">{stat.value}</div>
            <div
              className={`flex items-center space-x-1 text-sm ${
                stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
              }`}
            >
              {stat.trend === 'up' ? (
                <ArrowUpIcon className="w-4 h-4" />
              ) : (
                <ArrowDownIcon className="w-4 h-4" />
              )}
              <span>{stat.change}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
