'use client';

import { Trade } from '@/lib/types';
import { 
  ArrowTrendingUpIcon, 
  ArrowTrendingDownIcon,
  CheckBadgeIcon,
  HeartIcon,
  ShareIcon,
  ChatBubbleLeftIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { formatDistanceToNow } from 'date-fns';
import { useState } from 'react';

interface TradeCardProps {
  trade: Trade;
  onShare?: (trade: Trade) => void;
}

export function TradeCard({ trade, onShare }: TradeCardProps) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(trade.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const isProfit = trade.pnl ? trade.pnl > 0 : false;
  const isPending = trade.status === 'open';

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden hover:border-gray-700 transition-colors">
      {/* User Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <img
            src={trade.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${trade.username}`}
            alt={trade.username}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <div className="flex items-center space-x-1">
              <span className="text-white font-semibold">{trade.username}</span>
              {trade.verified && (
                <CheckBadgeIcon className="w-4 h-4 text-blue-500" />
              )}
            </div>
            <span className="text-gray-500 text-xs">
              {formatDistanceToNow(trade.timestamp, { addSuffix: true })}
            </span>
          </div>
        </div>
        
        {trade.verified && (
          <div className="flex items-center space-x-1 px-2 py-1 bg-blue-500/10 rounded text-blue-500 text-xs">
            <CheckBadgeIcon className="w-3 h-3" />
            <span>Verified</span>
          </div>
        )}
      </div>

      {/* Trade Details */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-white font-bold text-xl">{trade.symbol}</span>
            <div className={`flex items-center space-x-1 px-2 py-1 rounded ${
              trade.side === 'long' 
                ? 'bg-green-500/10 text-green-500' 
                : 'bg-red-500/10 text-red-500'
            }`}>
              {trade.side === 'long' ? (
                <ArrowTrendingUpIcon className="w-4 h-4" />
              ) : (
                <ArrowTrendingDownIcon className="w-4 h-4" />
              )}
              <span className="text-sm font-semibold uppercase">{trade.side}</span>
            </div>
          </div>
          
          {trade.leverage && (
            <span className="px-2 py-1 bg-gray-800 text-gray-400 text-xs rounded">
              {trade.leverage}x
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-gray-500 text-xs mb-1">Entry Price</p>
            <p className="text-white font-semibold">
              ${trade.entryPrice.toLocaleString()}
            </p>
          </div>
          
          {trade.exitPrice && (
            <div>
              <p className="text-gray-500 text-xs mb-1">Exit Price</p>
              <p className="text-white font-semibold">
                ${trade.exitPrice.toLocaleString()}
              </p>
            </div>
          )}
          
          <div>
            <p className="text-gray-500 text-xs mb-1">Size</p>
            <p className="text-white font-semibold">{trade.size}</p>
          </div>
          
          {trade.pnl !== undefined && (
            <div>
              <p className="text-gray-500 text-xs mb-1">PnL</p>
              <p className={`font-bold ${isProfit ? 'text-green-500' : 'text-red-500'}`}>
                {isProfit ? '+' : ''}{trade.pnl > 0 ? '$' : '-$'}{Math.abs(trade.pnl).toLocaleString()}
                <span className="text-sm ml-1">
                  ({isProfit ? '+' : ''}{trade.pnlPercentage?.toFixed(2)}%)
                </span>
              </p>
            </div>
          )}
        </div>

        {isPending && (
          <div className="mb-4 p-2 bg-yellow-500/10 border border-yellow-500/20 rounded text-yellow-500 text-xs text-center">
            Position Open
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          <button
            onClick={handleLike}
            className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors"
          >
            {liked ? (
              <HeartSolidIcon className="w-5 h-5 text-red-500" />
            ) : (
              <HeartIcon className="w-5 h-5" />
            )}
            <span className="text-sm">{likes}</span>
          </button>
          
          <button className="flex items-center space-x-2 text-gray-500 hover:text-blue-500 transition-colors">
            <ChatBubbleLeftIcon className="w-5 h-5" />
            <span className="text-sm">{trade.comments}</span>
          </button>
          
          <button
            onClick={() => onShare?.(trade)}
            className="flex items-center space-x-2 text-gray-500 hover:text-green-500 transition-colors"
          >
            <ShareIcon className="w-5 h-5" />
            <span className="text-sm">{trade.shares}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
