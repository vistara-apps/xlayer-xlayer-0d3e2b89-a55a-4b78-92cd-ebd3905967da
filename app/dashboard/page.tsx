import { Header } from '@/components/Header';
import { DashboardStats } from '@/components/DashboardStats';
import { ActiveSubscriptions } from '@/components/ActiveSubscriptions';
import { RecentSignals } from '@/components/RecentSignals';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Dashboard</h1>
          <p className="text-gray-500 text-lg">
            Manage your subscriptions and track performance
          </p>
        </div>
        <DashboardStats />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <ActiveSubscriptions />
          <RecentSignals />
        </div>
      </main>
    </div>
  );
}
