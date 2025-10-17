'use client';

import { useState } from 'react';
import { Trade } from '@/lib/types';
import { TradeCard } from './TradeCard';
import { ShareTradeModal } from './ShareTradeModal';
import { 
  FunnelIcon,
  SparklesIcon,
  ClockIcon,
  FireIcon,
} from '@heroicons/react/24/outline';

interface TradesFeedProps {
  trades: Trade[];
}

type FilterType = 'all' | 'hot' | 'recent' | 'following';

export function TradesFeed({ trades }: TradesFeedProps) {
  const [filter, setFilter] = useState<FilterType>('all');
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);

  const handleShare = (trade: Trade) => {
    setSelectedTrade(trade);
    setShowShareModal(true);
  };

  const getFilteredTrades = () => {
    let filtered = [...trades];
    
    switch (filter) {
      case 'hot':
        filtered.sort((a, b) => (b.likes + b.shares) - (a.likes + a.shares));
        break;
      case 'recent':
        filtered.sort((a, b) => b.timestamp - a.timestamp);
        break;
      case 'following':
        // In production, filter by followed users
        filtered = filtered.filter(t => t.verified);
        break;
      default:
        filtered.sort((a, b) => b.timestamp - a.timestamp);
    }
    
    return filtered;
  };

  const filters = [
    { id: 'all' as FilterType, label: 'All Trades', icon: SparklesIcon },
    { id: 'hot' as FilterType, label: 'Hot', icon: FireIcon },
    { id: 'recent' as FilterType, label: 'Recent', icon: ClockIcon },
    { id: 'following' as FilterType, label: 'Following', icon: FunnelIcon },
  ];

  return (
    <div>
      {/* Filters */}
      <div className="mb-6 flex items-center space-x-2 overflow-x-auto pb-2">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              filter === f.id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-900 text-gray-500 hover:text-white border border-gray-800'
            }`}
          >
            <f.icon className="w-4 h-4" />
            <span className="text-sm font-medium">{f.label}</span>
          </button>
        ))}
      </div>

      {/* Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {getFilteredTrades().map((trade) => (
          <TradeCard key={trade.id} trade={trade} onShare={handleShare} />
        ))}
      </div>

      {/* Share Modal */}
      {selectedTrade && (
        <ShareTradeModal
          trade={selectedTrade}
          isOpen={showShareModal}
          onClose={() => {
            setShowShareModal(false);
            setSelectedTrade(null);
          }}
        />
      )}
    </div>
  );
}
