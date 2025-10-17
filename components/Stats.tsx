'use client';

export function Stats() {
  const stats = [
    { label: 'Active Providers', value: '1,234' },
    { label: 'Total Signals', value: '45.6K' },
    { label: 'Avg. Gas Cost', value: '<$0.01' },
    { label: 'Transaction Speed', value: '2s' },
  ];

  return (
    <section className="bg-gray-900 border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
