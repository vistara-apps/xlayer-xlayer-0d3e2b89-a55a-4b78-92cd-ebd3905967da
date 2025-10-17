'use client';

import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

export function ProvidersFilters() {
  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <div className="relative">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search providers..."
              className="w-full pl-10 pr-4 py-2 bg-black border border-gray-800 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
        
        <select className="px-4 py-2 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-blue-500">
          <option>Sort by: Reputation</option>
          <option>Sort by: Subscribers</option>
          <option>Sort by: Win Rate</option>
          <option>Sort by: Recent</option>
        </select>

        <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-black border border-gray-800 rounded-lg text-white hover:border-blue-500">
          <FunnelIcon className="w-5 h-5" />
          <span>Filters</span>
        </button>
      </div>
    </div>
  );
}
