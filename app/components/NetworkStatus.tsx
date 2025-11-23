'use client';

import { useAccount, useBlockNumber, useBalance } from 'wagmi';
import { monadTestnet } from '../providers';
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/solid';

export function NetworkStatus() {
  const { address, chain, isConnected } = useAccount();
  const { data: blockNumber } = useBlockNumber({ 
    chainId: monadTestnet.id,
    watch: true 
  });
  const { data: balance } = useBalance({
    address: address,
    chainId: monadTestnet.id,
  });

  const isCorrectNetwork = chain?.id === monadTestnet.id;

  if (!isConnected) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-400">Network Status</h3>
          {isCorrectNetwork ? (
            <CheckCircleIcon className="w-5 h-5 text-green-500" />
          ) : (
            <XCircleIcon className="w-5 h-5 text-red-500" />
          )}
        </div>
        <p className="text-2xl font-bold text-white mb-1">
          {isCorrectNetwork ? 'Connected' : 'Wrong Network'}
        </p>
        <p className="text-sm text-gray-400">{chain?.name || 'Unknown'}</p>
      </div>

      <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-400">Current Block</h3>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
        <p className="text-2xl font-bold text-white mb-1">
          {blockNumber ? `#${blockNumber.toString()}` : 'Loading...'}
        </p>
        <p className="text-sm text-gray-400">Latest block height</p>
      </div>

      <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-gray-400">Balance</h3>
          <span className="text-xs font-medium text-purple-400 bg-purple-500 bg-opacity-20 px-2 py-1 rounded">MON</span>
        </div>
        <p className="text-2xl font-bold text-white mb-1">
          {balance ? parseFloat(balance.formatted).toFixed(4) : '0.0000'}
        </p>
        <p className="text-sm text-gray-400">Available balance</p>
      </div>
    </div>
  );
}
