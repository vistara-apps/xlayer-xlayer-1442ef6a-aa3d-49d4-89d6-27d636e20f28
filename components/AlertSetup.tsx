'use client';

import { useState } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { BellIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const CURRENCIES = [
  { code: 'USD', name: 'US Dollar' },
  { code: 'EUR', name: 'Euro' },
  { code: 'ARS', name: 'Argentine Peso' },
  { code: 'BRL', name: 'Brazilian Real' },
  { code: 'TRY', name: 'Turkish Lira' },
];

interface Alert {
  id: string;
  currency: string;
  thresholdType: 'percentage' | 'absolute';
  thresholdValue: string;
  isActive: boolean;
  createdAt: Date;
}

export function AlertSetup() {
  const { address, isConnected } = useAccount();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [thresholdType, setThresholdType] = useState<'percentage' | 'absolute'>('percentage');
  const [thresholdValue, setThresholdValue] = useState('5');
  const [showSuccess, setShowSuccess] = useState(false);

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleCreateAlert = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    // In production, this would interact with a smart contract
    // For now, we'll simulate the alert creation
    const newAlert: Alert = {
      id: Date.now().toString(),
      currency: selectedCurrency,
      thresholdType,
      thresholdValue,
      isActive: true,
      createdAt: new Date(),
    };

    setAlerts([...alerts, newAlert]);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);

    // Reset form
    setThresholdValue('5');
  };

  const handleToggleAlert = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
    ));
  };

  const handleDeleteAlert = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-800 rounded-lg shadow-xl p-6 border border-gray-700">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            Value Erosion Alerts
          </h2>
          <p className="text-gray-400 text-sm">
            Get notified when your currency loses purchasing power
          </p>
        </div>

        {!isConnected && (
          <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4 mb-6">
            <p className="text-blue-500 text-sm">
              Connect your OKX Wallet to set up proactive alerts
            </p>
          </div>
        )}

        {showSuccess && (
          <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4 mb-6 flex items-center">
            <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
            <p className="text-green-500 text-sm">
              Alert created successfully! You'll receive notifications via OKX Wallet.
            </p>
          </div>
        )}

        {/* Create Alert Form */}
        <div className="bg-gray-700 rounded-lg p-6 mb-6">
          <h3 className="text-white font-medium mb-4 flex items-center">
            <BellIcon className="h-5 w-5 mr-2 text-blue-500" />
            Create New Alert
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-400 text-sm font-medium mb-2">
                Currency
              </label>
              <select
                value={selectedCurrency}
                onChange={(e) => setSelectedCurrency(e.target.value)}
                className="w-full bg-gray-600 border border-gray-500 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={!isConnected}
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
                Alert Type
              </label>
              <select
                value={thresholdType}
                onChange={(e) => setThresholdType(e.target.value as 'percentage' | 'absolute')}
                className="w-full bg-gray-600 border border-gray-500 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={!isConnected}
              >
                <option value="percentage">Percentage Drop</option>
                <option value="absolute">Absolute Value</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 text-sm font-medium mb-2">
              Threshold Value {thresholdType === 'percentage' ? '(%)' : ''}
            </label>
            <input
              type="number"
              value={thresholdValue}
              onChange={(e) => setThresholdValue(e.target.value)}
              className="w-full bg-gray-600 border border-gray-500 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder={thresholdType === 'percentage' ? 'e.g., 5' : 'e.g., 0.95'}
              disabled={!isConnected}
            />
            <p className="text-gray-500 text-xs mt-1">
              {thresholdType === 'percentage' 
                ? 'Alert when value drops by this percentage'
                : 'Alert when value falls below this amount'}
            </p>
          </div>

          <button
            onClick={handleCreateAlert}
            disabled={!isConnected || isPending || isConfirming}
            className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            {isPending || isConfirming ? 'Creating Alert...' : 'Create Alert'}
          </button>
        </div>

        {/* Active Alerts */}
        <div>
          <h3 className="text-white font-medium mb-4">Your Active Alerts</h3>
          
          {alerts.length === 0 ? (
            <div className="bg-gray-700 rounded-lg p-8 text-center">
              <BellIcon className="h-12 w-12 text-gray-500 mx-auto mb-3" />
              <p className="text-gray-400">No alerts set up yet</p>
              <p className="text-gray-500 text-sm mt-1">
                Create your first alert to get notified about currency changes
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="bg-gray-700 rounded-lg p-4 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${alert.isActive ? 'bg-green-500' : 'bg-gray-500'}`}></div>
                    <div>
                      <p className="text-white font-medium">
                        {alert.currency} - {alert.thresholdType === 'percentage' ? `${alert.thresholdValue}%` : alert.thresholdValue}
                      </p>
                      <p className="text-gray-400 text-sm">
                        {alert.thresholdType === 'percentage' ? 'Percentage drop alert' : 'Absolute value alert'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleToggleAlert(alert.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        alert.isActive
                          ? 'bg-green-500 hover:bg-green-600 text-white'
                          : 'bg-gray-600 hover:bg-gray-500 text-gray-300'
                      }`}
                    >
                      {alert.isActive ? 'Active' : 'Paused'}
                    </button>
                    <button
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="p-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
                    >
                      <XCircleIcon className="h-5 w-5 text-white" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mt-6 bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
          <p className="text-blue-500 text-sm">
            <strong>How it works:</strong> Alerts are monitored using X Layer's fast finality data. 
            When your threshold is reached, you'll receive a push notification directly to your OKX Wallet.
          </p>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-white font-medium mb-2">Real-time Monitoring</h3>
          <p className="text-gray-400 text-sm">
            Continuous tracking of currency values using X Layer's fast finality
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-white font-medium mb-2">OKX Wallet Integration</h3>
          <p className="text-gray-400 text-sm">
            Native push notifications directly to your wallet
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-white font-medium mb-2">Low Gas Costs</h3>
          <p className="text-gray-400 text-sm">
            Minimal fees for setting up and managing alerts on X Layer
          </p>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <h3 className="text-white font-medium mb-2">Customizable Thresholds</h3>
          <p className="text-gray-400 text-sm">
            Set alerts based on percentage drops or absolute values
          </p>
        </div>
      </div>
    </div>
  );
}
