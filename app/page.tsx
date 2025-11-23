import { Header } from './components/Header';
import { NetworkStatus } from './components/NetworkStatus';
import { TransactionForm } from './components/TransactionForm';
import { QuickActions } from './components/QuickActions';

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <Header />

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Welcome to Monad Testnet
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Experience high-performance blockchain transactions with low latency and EVM compatibility
          </p>
        </div>

        <NetworkStatus />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <TransactionForm />
          </div>
          
          <div className="space-y-6">
            <QuickActions />
            
            <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <h3 className="text-lg font-bold text-white mb-4">Network Info</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Chain ID</span>
                  <span className="text-sm font-mono text-white">10143</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Currency</span>
                  <span className="text-sm font-mono text-white">MON</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">Type</span>
                  <span className="text-sm font-mono text-white">Testnet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }
      `}</style>
    </div>
  );
}
