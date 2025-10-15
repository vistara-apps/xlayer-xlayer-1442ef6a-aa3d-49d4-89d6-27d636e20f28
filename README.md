# XLayer DeFIne

Unlocking Your True Financial Power on X Layer: Real-time Value, On-Chain Veracity.

## Features

### 🔄 Currency Converter
- Real-time fiat to crypto conversions
- Verifiable exchange rates on X Layer
- Support for major fiat currencies and cryptocurrencies
- Fast finality for near-instant rate updates

### 📊 Inflation Tracker
- On-chain verifiable inflation data
- Historical purchasing power analysis
- Multiple benchmark options (Gold, USDT, Goods Basket)
- Interactive charts and tables

### 🔔 Value Erosion Alerts
- Proactive notifications via OKX Wallet
- Customizable threshold alerts
- Real-time monitoring using X Layer
- Low-cost alert management

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet Integration**: Wagmi v2 + Viem
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Heroicons

## Getting Started

1. **Install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your WalletConnect Project ID.

3. **Run development server**:
```bash
npm run dev
```

4. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## X Layer Integration

This dApp is optimized for X Layer:

- **Chain ID**: 196
- **RPC Endpoint**: https://rpc.xlayer.tech
- **Gas Token**: OKB
- **Block Explorer**: https://www.okx.com/explorer/xlayer

### Key Benefits

- ⚡ **Fast Finality**: Near real-time transaction confirmation
- 💰 **Low Gas Fees**: Negligible costs compared to Ethereum
- 🔒 **EVM Compatible**: Full Ethereum compatibility
- 🚀 **High Throughput**: 5,000 TPS capability

## Wallet Connection

Supports:
- OKX Wallet (recommended)
- WalletConnect compatible wallets
- MetaMask and other injected wallets

## Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main application page
│   ├── providers.tsx       # Wagmi and React Query setup
│   └── globals.css         # Global styles
├── components/
│   ├── WalletConnect.tsx   # Wallet connection component
│   ├── CurrencyConverter.tsx
│   ├── InflationDashboard.tsx
│   └── AlertSetup.tsx
└── public/                 # Static assets
```

## License

MIT

## Support

For issues and questions, please visit our GitHub repository.
