'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { XMarkIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

interface PostTradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PostTradeModal({ isOpen, onClose }: PostTradeModalProps) {
  const { address, isConnected } = useAccount();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    symbol: '',
    side: 'long' as 'long' | 'short',
    entryPrice: '',
    size: '',
    leverage: '1',
    hyperliquidTxHash: '',
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setLoading(true);

    try {
      // In production:
      // 1. Verify the Hyperliquid transaction hash
      // 2. Record trade on X Layer (gasless)
      // 3. Mint trade NFT or create onchain record
      // 4. Generate Farcaster Frame
      
      // Simulate submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Trade posted:', formData);
      alert('Trade posted successfully! You can now share it on Farcaster.');
      
      onClose();
    } catch (error) {
      console.error('Post trade error:', error);
      alert('Failed to post trade. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      <div className="bg-gray-900 rounded-lg border border-gray-800 max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800 sticky top-0 bg-gray-900">
          <h3 className="text-white font-bold text-lg">Post Trade</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-2">
              Hyperliquid Transaction Hash *
            </label>
            <input
              type="text"
              required
              placeholder="0x..."
              value={formData.hyperliquidTxHash}
              onChange={(e) => setFormData({ ...formData, hyperliquidTxHash: e.target.value })}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            />
            <p className="text-gray-500 text-xs mt-1">
              Enter your Hyperliquid trade hash for verification
            </p>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Symbol *</label>
            <input
              type="text"
              required
              placeholder="BTC-USD"
              value={formData.symbol}
              onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Side *</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, side: 'long' })}
                className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border transition-colors ${
                  formData.side === 'long'
                    ? 'bg-green-500/10 border-green-500 text-green-500'
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                }`}
              >
                <ArrowTrendingUpIcon className="w-5 h-5" />
                <span className="font-semibold">LONG</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, side: 'short' })}
                className={`flex items-center justify-center space-x-2 px-4 py-3 rounded-lg border transition-colors ${
                  formData.side === 'short'
                    ? 'bg-red-500/10 border-red-500 text-red-500'
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                }`}
              >
                <ArrowTrendingDownIcon className="w-5 h-5" />
                <span className="font-semibold">SHORT</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-400 text-sm mb-2">
                Entry Price *
              </label>
              <input
                type="number"
                step="0.01"
                required
                placeholder="0.00"
                value={formData.entryPrice}
                onChange={(e) => setFormData({ ...formData, entryPrice: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Size *</label>
              <input
                type="number"
                step="0.01"
                required
                placeholder="0.00"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">Leverage</label>
            <select
              value={formData.leverage}
              onChange={(e) => setFormData({ ...formData, leverage: e.target.value })}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-blue-500"
            >
              <option value="1">1x</option>
              <option value="2">2x</option>
              <option value="3">3x</option>
              <option value="5">5x</option>
              <option value="10">10x</option>
              <option value="20">20x</option>
            </select>
          </div>

          {/* Info */}
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded text-blue-500 text-xs">
            <p className="font-semibold mb-1">Gasless Transaction</p>
            <p className="text-blue-400">
              This trade will be recorded on X Layer with sponsored gas. No transaction fees required!
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !isConnected}
            className={`w-full px-4 py-3 rounded-lg font-semibold transition-colors ${
              loading || !isConnected
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {loading ? 'Posting Trade...' : isConnected ? 'Post Trade' : 'Connect Wallet First'}
          </button>
        </form>
      </div>
    </div>
  );
}
