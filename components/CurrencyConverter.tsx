'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { ArrowsRightLeftIcon, ClockIcon } from '@heroicons/react/24/outline';

const FIAT_CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
  { code: 'ARS', name: 'Argentine Peso', symbol: '$' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
];

const CRYPTO_ASSETS = [
  { symbol: 'USDT', name: 'Tether USD', decimals: 6 },
  { symbol: 'USDC', name: 'USD Coin', decimals: 6 },
  { symbol: 'ETH', name: 'Ethereum', decimals: 18 },
  { symbol: 'BTC', name: 'Bitcoin', decimals: 8 },
  { symbol: 'OKB', name: 'OKB Token', decimals: 18 },
];

export function CurrencyConverter() {
  const { isConnected } = useAccount();
  const [fiatAmount, setFiatAmount] = useState('100');
  const [selectedFiat, setSelectedFiat] = useState('USD');
  const [selectedCrypto, setSelectedCrypto] = useState('USDT');
  const [cryptoAmount, setCryptoAmount] = useState('0');
  const [exchangeRate, setExchangeRate] = useState(1.0);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);

  // Simulate fetching exchange rate from oracle
  useEffect(() => {
    const fetchRate = async () => {
      setIsLoading(true);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock exchange rates (in production, this would come from oracle)
      const mockRates: Record<string, Record<string, number>> = {
        USD: { USDT: 1.0, USDC: 1.0, ETH: 0.00029, BTC: 0.000014, OKB: 0.018 },
        EUR: { USDT: 1.08, USDC: 1.08, ETH: 0.00031, BTC: 0.000015, OKB: 0.019 },
        GBP: { USDT: 1.27, USDC: 1.27, ETH: 0.00037, BTC: 0.000018, OKB: 0.023 },
        JPY: { USDT: 0.0067, USDC: 0.0067, ETH: 0.0000019, BTC: 0.000000093, OKB: 0.00012 },
        CNY: { USDT: 0.14, USDC: 0.14, ETH: 0.000041, BTC: 0.0000020, OKB: 0.0025 },
        ARS: { USDT: 0.0010, USDC: 0.0010, ETH: 0.00000029, BTC: 0.000000014, OKB: 0.000018 },
        BRL: { USDT: 0.17, USDC: 0.17, ETH: 0.000049, BTC: 0.0000024, OKB: 0.0031 },
        INR: { USDT: 0.012, USDC: 0.012, ETH: 0.0000035, BTC: 0.00000017, OKB: 0.00022 },
      };

      const rate = mockRates[selectedFiat]?.[selectedCrypto] || 1.0;
      setExchangeRate(rate);
      setLastUpdate(new Date());
      setIsLoading(false);
    };

    fetchRate();
  }, [selectedFiat, selectedCrypto]);

  useEffect(() => {
    const amount = parseFloat(fiatAmount) || 0;
    setCryptoAmount((amount * exchangeRate).toFixed(8));
  }, [fiatAmount, exchangeRate]);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gray-800 rounded-lg shadow-xl p-6 border border-gray-700">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            Currency Converter
          </h2>
          <p className="text-gray-400 text-sm">
            Real-time, verifiable exchange rates on X Layer
          </p>
        </div>

        {!isConnected && (
          <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4 mb-6">
            <p className="text-blue-500 text-sm">
              Connect your wallet to access live conversion rates
            </p>
          </div>
        )}

        {/* Fiat Input */}
        <div className="mb-4">
          <label className="block text-gray-400 text-sm font-medium mb-2">
            From (Fiat Currency)
          </label>
          <div className="flex space-x-4">
            <input
              type="number"
              value={fiatAmount}
              onChange={(e) => setFiatAmount(e.target.value)}
              className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter amount"
            />
            <select
              value={selectedFiat}
              onChange={(e) => setSelectedFiat(e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {FIAT_CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Icon */}
        <div className="flex justify-center my-4">
          <div className="bg-gray-700 rounded-full p-2">
            <ArrowsRightLeftIcon className="h-6 w-6 text-blue-500" />
          </div>
        </div>

        {/* Crypto Output */}
        <div className="mb-6">
          <label className="block text-gray-400 text-sm font-medium mb-2">
            To (Cryptocurrency)
          </label>
          <div className="flex space-x-4">
            <input
              type="text"
              value={cryptoAmount}
              readOnly
              className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white"
              placeholder="Converted amount"
            />
            <select
              value={selectedCrypto}
              onChange={(e) => setSelectedCrypto(e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CRYPTO_ASSETS.map((asset) => (
                <option key={asset.symbol} value={asset.symbol}>
                  {asset.symbol} - {asset.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Exchange Rate Info */}
        <div className="bg-gray-700 rounded-lg p-4 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">Exchange Rate:</span>
            <span className="text-white font-medium">
              1 {selectedFiat} = {exchangeRate.toFixed(8)} {selectedCrypto}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm flex items-center">
              <ClockIcon className="h-4 w-4 mr-1" />
              Last Updated:
            </span>
            <span className="text-gray-300 text-sm">
              {lastUpdate.toLocaleTimeString()}
            </span>
          </div>
          <div className="pt-2 border-t border-gray-600">
            <p className="text-green-500 text-xs flex items-center">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Verified on X Layer • Fast Finality
            </p>
          </div>
        </div>

        {isLoading && (
          <div className="mt-4 text-center">
            <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
            <p className="text-gray-400 text-sm mt-2">Fetching latest rates...</p>
          </div>
        )}
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-white font-medium mb-1">Low Gas Fees</h3>
          <p className="text-gray-400 text-sm">
            Negligible costs on X Layer
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-white font-medium mb-1">Fast Finality</h3>
          <p className="text-gray-400 text-sm">
            Near real-time updates
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-white font-medium mb-1">On-Chain Verified</h3>
          <p className="text-gray-400 text-sm">
            Transparent & tamper-proof
          </p>
        </div>
      </div>
    </div>
  );
}
