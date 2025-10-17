'use client';

import { Header } from '@/components/Header';
import { TradesFeed } from '@/components/TradesFeed';
import { PostTradeModal } from '@/components/PostTradeModal';
import { mockTrades } from '@/lib/hyperliquid';
import { 
  ChartBarIcon,
  UserGroupIcon,
  CurrencyDollarIcon,
  CheckBadgeIcon,
  PlusIcon,
} from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function TradesPage() {
  const [showPostModal, setShowPostModal] = useState(false);
  const stats = [
    {
      label: 'Total Trades',
      value: '12,458',
      change: '+12.5%',
      icon: ChartBarIcon,
      color: 'text-blue-500',
    },
    {
      label: 'Active Traders',
      value: '3,892',
      change: '+8.3%',
      icon: UserGroupIcon,
      color: 'text-green-500',
    },
    {
      label: 'Total Volume',
      value: '$8.4M',
      change: '+15.7%',
      icon: CurrencyDollarIcon,
      color: 'text-purple-500',
    },
    {
      label: 'Verified Trades',
      value: '100%',
      change: 'On-chain',
      icon: CheckBadgeIcon,
      color: 'text-yellow-500',
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white mb-4">
              TinyTrade Feed
            </h1>
            <p className="text-gray-500 text-lg">
              Discover and share verified micro-trades from Hyperliquid
            </p>
          </div>
          <button
            onClick={() => setShowPostModal(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            <span>Post Trade</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg p-6 border border-gray-800"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <span className="text-green-500 text-sm font-semibold">
                  {stat.change}
                </span>
              </div>
              <p className="text-white text-2xl font-bold mb-1">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mb-8 p-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-lg">
          <div className="flex items-start space-x-4">
            <CheckBadgeIcon className="w-6 h-6 text-blue-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-white font-semibold mb-2">
                100% Verified Trades from Hyperliquid
              </h3>
              <p className="text-gray-400 text-sm">
                All trades are verified on-chain from Hyperliquid and recorded on X Layer for 
                complete transparency. Share your trades as Farcaster Frames and monetize your 
                trading signals with gasless transactions.
              </p>
            </div>
          </div>
        </div>

        {/* Trades Feed */}
        <TradesFeed trades={mockTrades} />

        {/* Post Trade Modal */}
        <PostTradeModal
          isOpen={showPostModal}
          onClose={() => setShowPostModal(false)}
        />
      </main>
    </div>
  );
}
