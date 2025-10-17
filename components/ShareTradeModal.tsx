'use client';

import { Trade } from '@/lib/types';
import { XMarkIcon, LinkIcon, CheckIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

interface ShareTradeModalProps {
  trade: Trade;
  isOpen: boolean;
  onClose: () => void;
}

export function ShareTradeModal({ trade, isOpen, onClose }: ShareTradeModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const frameUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'https://app-905967da-9ejl.vercel.app'}/frames/trade/${trade.id}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(frameUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const shareToWarpcast = () => {
    const text = `Check out this ${trade.side.toUpperCase()} trade on ${trade.symbol}! ${
      trade.pnl ? `PnL: ${trade.pnl > 0 ? '+' : ''}$${trade.pnl}` : 'Position Open'
    }`;
    const warpcastUrl = `https://warpcast.com/~/compose?text=${encodeURIComponent(text)}&embeds[]=${encodeURIComponent(frameUrl)}`;
    window.open(warpcastUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      <div className="bg-gray-900 rounded-lg border border-gray-800 max-w-lg w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <h3 className="text-white font-bold text-lg">Share Trade</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Trade Preview */}
          <div className="mb-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
            <div className="flex items-center space-x-3 mb-3">
              <img
                src={trade.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${trade.username}`}
                alt={trade.username}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="text-white font-semibold">{trade.username}</p>
                <p className="text-gray-500 text-xs">{trade.symbol}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-500 text-xs">Side</p>
                <p className={`font-semibold ${
                  trade.side === 'long' ? 'text-green-500' : 'text-red-500'
                }`}>
                  {trade.side.toUpperCase()}
                </p>
              </div>
              <div>
                <p className="text-gray-500 text-xs">Entry</p>
                <p className="text-white font-semibold">
                  ${trade.entryPrice.toLocaleString()}
                </p>
              </div>
              {trade.pnl !== undefined && (
                <div>
                  <p className="text-gray-500 text-xs">PnL</p>
                  <p className={`font-semibold ${
                    trade.pnl > 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {trade.pnl > 0 ? '+' : ''}${trade.pnl.toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Share Options */}
          <div className="space-y-3">
            <button
              onClick={shareToWarpcast}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.24 4.32l-2.4 15.36h-3.36L10.08 8.16 7.68 19.68H4.32L1.92 4.32h3.12l1.68 10.8 2.4-10.8h3.36l2.4 10.8 1.68-10.8z"/>
              </svg>
              <span>Share to Warpcast</span>
            </button>

            <button
              onClick={handleCopyLink}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg font-semibold transition-colors"
            >
              {copied ? (
                <>
                  <CheckIcon className="w-5 h-5 text-green-500" />
                  <span>Link Copied!</span>
                </>
              ) : (
                <>
                  <LinkIcon className="w-5 h-5" />
                  <span>Copy Frame Link</span>
                </>
              )}
            </button>
          </div>

          {/* Frame Info */}
          <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded text-blue-500 text-xs">
            <p className="font-semibold mb-1">Farcaster Frame Ready</p>
            <p className="text-blue-400">
              This trade will be shared as an interactive Farcaster Frame with verified onchain data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
