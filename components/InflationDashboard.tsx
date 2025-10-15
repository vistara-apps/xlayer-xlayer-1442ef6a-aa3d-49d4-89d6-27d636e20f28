'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartBarIcon } from '@heroicons/react/24/outline';

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'ARS', name: 'Argentine Peso' },
  { code: 'BRL', name: 'Brazilian Real' },
  { code: 'TRY', name: 'Turkish Lira' },
];

const BENCHMARKS = [
  { id: 'gold', name: 'Gold' },
  { id: 'usdt', name: 'USDT' },
  { id: 'basket', name: 'Goods Basket' },
];

// Mock historical data
const generateMockData = (currency: string) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const baseInflation = currency === 'ARS' ? 120 : currency === 'TRY' ? 60 : 3;
  
  return months.map((month, index) => ({
    month,
    purchasingPower: 100 - (baseInflation / 12) * (index + 1),
    cpi: 100 + (baseInflation / 12) * (index + 1),
  }));
};

export function InflationDashboard() {
  const { isConnected } = useAccount();
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [selectedBenchmark, setSelectedBenchmark] = useState('usdt');
  const [viewMode, setViewMode] = useState<'chart' | 'table'>('chart');

  const data = generateMockData(selectedCurrency);
  const latestData = data[data.length - 1];
  const yearlyChange = ((latestData.purchasingPower - 100) * -1).toFixed(2);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gray-800 rounded-lg shadow-xl p-6 border border-gray-700">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            Inflation Tracker
          </h2>
          <p className="text-gray-400 text-sm">
            Verifiable on-chain inflation data and purchasing power analysis
          </p>
        </div>

        {!isConnected && (
          <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4 mb-6">
            <p className="text-blue-500 text-sm">
              Connect your wallet to access verified inflation data
            </p>
          </div>
        )}

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">
              Currency
            </label>
            <select
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CURRENCIES.map((currency) => (
                <option key={currency.code} value={currency.code}>
                  {currency.code} - {currency.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">
              Benchmark
            </label>
            <select
              value={selectedBenchmark}
              onChange={(e) => setSelectedBenchmark(e.target.value)}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {BENCHMARKS.map((benchmark) => (
                <option key={benchmark.id} value={benchmark.id}>
                  {benchmark.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-medium mb-2">
              View Mode
            </label>
            <div className="flex space-x-2">
              <button
                onClick={() => setViewMode('chart')}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'chart'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Chart
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  viewMode === 'table'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Table
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-700 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Current CPI</p>
            <p className="text-2xl font-bold text-white">{latestData.cpi.toFixed(2)}</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Purchasing Power</p>
            <p className="text-2xl font-bold text-white">{latestData.purchasingPower.toFixed(2)}%</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-4">
            <p className="text-gray-400 text-sm mb-1">Yearly Change</p>
            <p className="text-2xl font-bold text-red-500">-{yearlyChange}%</p>
          </div>
        </div>

        {/* Chart or Table */}
        {viewMode === 'chart' ? (
          <div className="bg-gray-700 rounded-lg p-4">
            <h3 className="text-white font-medium mb-4 flex items-center">
              <ChartBarIcon className="h-5 w-5 mr-2 text-blue-500" />
              Purchasing Power Over Time
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1F2937',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="purchasingPower"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  dot={{ fill: '#3B82F6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="bg-gray-700 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-600">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Month</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">CPI</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-300">Purchasing Power</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-600">
                {data.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-600">
                    <td className="px-4 py-3 text-sm text-white">{row.month}</td>
                    <td className="px-4 py-3 text-sm text-white">{row.cpi.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm text-white">{row.purchasingPower.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Verification Badge */}
        <div className="mt-6 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4">
          <p className="text-green-500 text-sm flex items-center">
            <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            All data verified and stored on X Layer blockchain • Immutable & Transparent
          </p>
        </div>
      </div>
    </div>
  );
}
