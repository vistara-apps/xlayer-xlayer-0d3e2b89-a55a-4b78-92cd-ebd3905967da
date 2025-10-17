import { Header } from '@/components/Header';
import { ProvidersList } from '@/components/ProvidersList';
import { ProvidersFilters } from '@/components/ProvidersFilters';

export default function ProvidersPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Signal Providers</h1>
          <p className="text-gray-500 text-lg">
            Discover verified trading signal providers with onchain performance history
          </p>
        </div>
        <ProvidersFilters />
        <ProvidersList />
      </main>
    </div>
  );
}
