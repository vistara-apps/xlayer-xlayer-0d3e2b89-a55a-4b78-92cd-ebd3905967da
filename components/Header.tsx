'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';
import { Bars3Icon } from '@heroicons/react/24/outline';
import { useState } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="border-b border-gray-800 bg-black sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-white font-bold text-xl">
              TinyTrade
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/trades" className="text-gray-500 hover:text-white text-sm">
                Trades
              </Link>
              <Link href="/providers" className="text-gray-500 hover:text-white text-sm">
                Providers
              </Link>
              <Link href="/dashboard" className="text-gray-500 hover:text-white text-sm">
                Dashboard
              </Link>
              <Link href="/leaderboard" className="text-gray-500 hover:text-white text-sm">
                Leaderboard
              </Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 px-3 py-1 bg-gray-900 rounded-lg border border-gray-800">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-gray-500 text-xs">X Layer</span>
            </div>
            <ConnectButton />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              <Bars3Icon className="w-6 h-6" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            <Link href="/trades" className="block text-gray-500 hover:text-white py-2">
              Trades
            </Link>
            <Link href="/providers" className="block text-gray-500 hover:text-white py-2">
              Providers
            </Link>
            <Link href="/dashboard" className="block text-gray-500 hover:text-white py-2">
              Dashboard
            </Link>
            <Link href="/leaderboard" className="block text-gray-500 hover:text-white py-2">
              Leaderboard
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
