'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { CheckIcon, BoltIcon } from '@heroicons/react/24/outline';

interface SubscribeButtonProps {
  providerId: string;
  providerUsername: string;
  price: number;
  isSubscribed?: boolean;
}

export function SubscribeButton({
  providerId,
  providerUsername,
  price,
  isSubscribed = false,
}: SubscribeButtonProps) {
  const { address, isConnected } = useAccount();
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(isSubscribed);

  const handleSubscribe = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setLoading(true);
    
    try {
      // In production, implement gasless subscription transaction:
      // 1. Prepare subscription contract call
      // 2. Use OnchainKit's transaction component
      // 3. Submit with sponsored gas
      // 4. Record subscription on-chain
      
      // Simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubscribed(true);
      
      // Show success message
      console.log(`Subscribed to ${providerUsername} for ${price} OKB/month`);
    } catch (error) {
      console.error('Subscription error:', error);
      alert('Failed to subscribe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (subscribed) {
    return (
      <button
        disabled
        className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-500/10 text-green-500 rounded-lg border border-green-500/20"
      >
        <CheckIcon className="w-5 h-5" />
        <span>Subscribed</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleSubscribe}
      disabled={loading || !isConnected}
      className={`w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
        loading || !isConnected
          ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
          : 'bg-blue-500 hover:bg-blue-600 text-white'
      }`}
    >
      {loading ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          <BoltIcon className="w-5 h-5" />
          <span>Subscribe ({price} OKB/mo)</span>
        </>
      )}
    </button>
  );
}
