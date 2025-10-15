'use client';

import { useState } from 'react';
import { WalletConnect } from '@/components/WalletConnect';
import { CurrencyConverter } from '@/components/CurrencyConverter';
import { InflationDashboard } from '@/components/InflationDashboard';
import { AlertSetup } from '@/components/AlertSetup';
import { Bars3Icon } from '@heroicons/react/24/outline';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'converter' | 'inflation' | 'alerts'>('converter');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-xl font-bold text-white">
                  XLayer <span className="text-blue-500">DeFIne</span>
                </h1>
              </div>
              <div className="hidden md:block ml-10">
                <p className="text-sm text-gray-400">
                  Unlocking Your True Financial Power on X Layer
                </p>
              </div>
            </div>
            
            <div className="hidden md:block">
              <WalletConnect />
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-400 hover:text-white p-2"
              >
                <Bars3Icon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-800 border-t border-gray-700 px-4 py-4">
            <WalletConnect />
          </div>
        )}
      </header>

      {/* Navigation Tabs */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab('converter')}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'converter'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
              }`}
            >
              Currency Converter
            </button>
            <button
              onClick={() => setActiveTab('inflation')}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'inflation'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
              }`}
            >
              Inflation Tracker
            </button>
            <button
              onClick={() => setActiveTab('alerts')}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === 'alerts'
                  ? 'border-blue-500 text-blue-500'
                  : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
              }`}
            >
              Value Alerts
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'converter' && <CurrencyConverter />}
        {activeTab === 'inflation' && <InflationDashboard />}
        {activeTab === 'alerts' && <AlertSetup />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              Powered by X Layer • Chain ID: 196 • Gas Token: OKB
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Real-time Value, On-Chain Veracity
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
