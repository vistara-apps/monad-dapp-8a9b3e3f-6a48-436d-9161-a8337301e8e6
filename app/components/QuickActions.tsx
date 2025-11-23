'use client';

import { useAccount, useSwitchChain } from 'wagmi';
import { monadTestnet } from '../providers';
import { ArrowPathIcon, LinkIcon, DocumentDuplicateIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

export function QuickActions() {
  const { address, chain } = useAccount();
  const { switchChain } = useSwitchChain();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSwitchNetwork = async () => {
    try {
      await switchChain({ chainId: monadTestnet.id });
    } catch (error) {
      console.error('Failed to switch network:', error);
    }
  };

  if (!address) {
    return null;
  }

  return (
    <div className="bg-gray-800 bg-opacity-50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
      <h2 className="text-xl font-bold text-white mb-4">Quick Actions</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={handleCopyAddress}
          className="flex items-center justify-center space-x-2 bg-gray-900 text-gray-300 px-4 py-3 rounded-lg hover:bg-gray-700 transition-all duration-200 border border-gray-700 hover:border-gray-600"
        >
          <DocumentDuplicateIcon className="w-5 h-5" />
          <span className="font-medium">{copied ? 'Copied!' : 'Copy Address'}</span>
        </button>

        <button
          onClick={handleSwitchNetwork}
          disabled={chain?.id === monadTestnet.id}
          className="flex items-center justify-center space-x-2 bg-gray-900 text-gray-300 px-4 py-3 rounded-lg hover:bg-gray-700 transition-all duration-200 border border-gray-700 hover:border-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowPathIcon className="w-5 h-5" />
          <span className="font-medium">Switch Network</span>
        </button>

        <a
          href={`${monadTestnet.blockExplorers.default.url}/address/${address}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center space-x-2 bg-gray-900 text-gray-300 px-4 py-3 rounded-lg hover:bg-gray-700 transition-all duration-200 border border-gray-700 hover:border-gray-600"
        >
          <LinkIcon className="w-5 h-5" />
          <span className="font-medium">View Explorer</span>
        </a>
      </div>
    </div>
  );
}
