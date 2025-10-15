'use client';

import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from 'wagmi';
import { WalletIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import { xLayer } from '@/app/providers';

export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();

  const handleConnect = () => {
    const connector = connectors[0];
    if (connector) {
      connect({ connector });
    }
  };

  const handleSwitchToXLayer = () => {
    switchChain({ chainId: xLayer.id });
  };

  if (isConnected && address) {
    const isWrongNetwork = chainId !== xLayer.id;

    return (
      <div className="flex items-center space-x-4">
        {isWrongNetwork && (
          <button
            onClick={handleSwitchToXLayer}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Switch to X Layer
          </button>
        )}
        
        <div className="bg-gray-700 px-4 py-2 rounded-lg flex items-center space-x-2">
          <WalletIcon className="h-5 w-5 text-green-500" />
          <span className="text-white text-sm font-medium">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
        </div>

        <button
          onClick={() => disconnect()}
          className="bg-gray-700 hover:bg-gray-600 text-white p-2 rounded-lg transition-colors"
          title="Disconnect"
        >
          <ArrowRightOnRectangleIcon className="h-5 w-5" />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
    >
      <WalletIcon className="h-5 w-5" />
      <span>Connect Wallet</span>
    </button>
  );
}
