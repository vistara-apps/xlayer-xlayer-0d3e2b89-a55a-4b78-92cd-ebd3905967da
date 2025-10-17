import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { FeaturedProviders } from '@/components/FeaturedProviders';
import { Features } from '@/components/Features';
import { Stats } from '@/components/Stats';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <Stats />
        <FeaturedProviders />
        <Features />
      </main>
      <footer className="border-t border-gray-800 bg-black">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">TinyTrade</h3>
              <p className="text-gray-500 text-sm">
                Verified trading signals on X Layer with onchain trust.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white">Providers</a></li>
                <li><a href="#" className="hover:text-white">Signals</a></li>
                <li><a href="#" className="hover:text-white">Leaderboard</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white">Docs</a></li>
                <li><a href="#" className="hover:text-white">API</a></li>
                <li><a href="#" className="hover:text-white">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Network</h4>
              <div className="space-y-2 text-sm">
                <p className="text-gray-500">Chain ID: <span className="text-white">196</span></p>
                <p className="text-gray-500">Gas Token: <span className="text-white">OKB</span></p>
                <a 
                  href="https://www.okx.com/explorer/xlayer" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:text-blue-600 block"
                >
                  Block Explorer →
                </a>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            <p>© 2024 TinyTrade. Built on X Layer.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
