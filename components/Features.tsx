'use client';

import { 
  ShieldCheckIcon, 
  BoltIcon, 
  CurrencyDollarIcon, 
  ChartBarIcon,
  ClockIcon,
  UserGroupIcon 
} from '@heroicons/react/24/outline';

export function Features() {
  const features = [
    {
      icon: ShieldCheckIcon,
      title: 'Immutable Trade History',
      description: 'All trades verified and permanently recorded on X Layer blockchain for complete transparency',
      color: 'text-blue-500',
    },
    {
      icon: ChartBarIcon,
      title: 'On-Chain Reputation',
      description: 'Transparent reputation system based on verified performance metrics and user feedback',
      color: 'text-green-500',
    },
    {
      icon: BoltIcon,
      title: 'Gasless Subscriptions',
      description: 'Subscribe to providers without paying gas fees using meta-transactions on X Layer',
      color: 'text-yellow-500',
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Micro-Payments',
      description: 'Access premium signals with tiny payments enabled by X Layer\'s negligible fees',
      color: 'text-red-500',
    },
    {
      icon: ClockIcon,
      title: 'Fast Finality',
      description: '2-second transaction finality ensures real-time signal delivery and updates',
      color: 'text-purple-500',
    },
    {
      icon: UserGroupIcon,
      title: 'Farcaster Native',
      description: 'Seamlessly integrated with Farcaster for social trading and community engagement',
      color: 'text-pink-500',
    },
  ];

  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            Why Choose TinyTrade?
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Built on X Layer for unmatched performance, transparency, and cost-efficiency
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition-colors"
            >
              <feature.icon className={`w-12 h-12 ${feature.color} mb-4`} />
              <h3 className="text-white font-semibold text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg p-8 text-center">
          <h3 className="text-white font-bold text-2xl mb-4">
            Ready to Start Trading Smarter?
          </h3>
          <p className="text-white text-lg mb-6 opacity-90">
            Join thousands of traders leveraging verified signals on X Layer
          </p>
          <button className="px-8 py-4 bg-white text-blue-500 rounded-lg hover:bg-gray-100 font-semibold shadow-lg">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
}
