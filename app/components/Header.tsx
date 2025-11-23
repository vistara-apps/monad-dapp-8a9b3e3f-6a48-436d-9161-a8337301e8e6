'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { WalletIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <header className="border-b border-gray-800 bg-gray-900 bg-opacity-50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">M</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Monad Testnet</h1>
              <p className="text-xs text-gray-400">High-Performance EVM</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {!isConnected ? (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2.5 rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <WalletIcon className="w-5 h-5" />
                <span className="font-medium">Connect Wallet</span>
              </button>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="bg-gray-800 px-4 py-2 rounded-lg border border-gray-700">
                  <p className="text-sm font-mono text-green-400">{formatAddress(address!)}</p>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="flex items-center space-x-2 bg-gray-800 text-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-700 transition-all duration-200 border border-gray-700"
                >
                  <ArrowRightOnRectangleIcon className="w-5 h-5" />
                  <span className="font-medium">Disconnect</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
