'use client';

import { ArrowRightIcon, ShieldCheckIcon, BoltIcon, ChartBarIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-black to-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto px-6 py-24 sm:py-32">
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gray-900 rounded-lg border border-gray-800 mb-8">
            <BoltIcon className="w-4 h-4 text-blue-500" />
            <span className="text-gray-500 text-sm">Powered by X Layer</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            Verified Trading Signals
            <br />
            <span className="text-blue-500">On-Chain Trust</span>
          </h1>
          
          <p className="text-xl text-gray-500 mb-12 max-w-3xl mx-auto">
            Discover and monetize Hyperliquid trading signals with immutable performance history. 
            Gasless subscriptions and micro-payments on X Layer.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/providers"
              className="inline-flex items-center px-8 py-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 shadow-lg font-semibold"
            >
              Explore Providers
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </Link>
            <Link
              href="/become-provider"
              className="inline-flex items-center px-8 py-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 border border-gray-800 font-semibold"
            >
              Become a Provider
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <ShieldCheckIcon className="w-12 h-12 text-blue-500 mb-4 mx-auto" />
              <h3 className="text-white font-semibold text-lg mb-2">Immutable History</h3>
              <p className="text-gray-500 text-sm">
                All trades verified and recorded on X Layer for transparent performance tracking
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <BoltIcon className="w-12 h-12 text-green-500 mb-4 mx-auto" />
              <h3 className="text-white font-semibold text-lg mb-2">Gasless Subscriptions</h3>
              <p className="text-gray-500 text-sm">
                Subscribe to providers without paying gas fees using X Layer's low-cost infrastructure
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
              <ChartBarIcon className="w-12 h-12 text-red-500 mb-4 mx-auto" />
              <h3 className="text-white font-semibold text-lg mb-2">Micro-Payments</h3>
              <p className="text-gray-500 text-sm">
                Access premium signals with tiny payments enabled by X Layer's negligible fees
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
