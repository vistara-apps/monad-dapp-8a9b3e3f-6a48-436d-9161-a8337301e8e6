# Monad Testnet dApp

A modern, production-ready decentralized application built for Monad Testnet.

## Features

- 🔗 Wallet connection with multiple providers (MetaMask, WalletConnect, Coinbase Wallet)
- 📊 Real-time network status and block monitoring
- 💸 Send transactions on Monad Testnet
- 🎨 Modern, sleek UI with Tailwind CSS
- ⚡ Built with Next.js 15 and React 19
- 🔐 Type-safe with TypeScript
- 📱 Fully responsive design

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file (optional for WalletConnect):
```bash
cp .env.local.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Network Configuration

- **Chain ID**: 10143
- **RPC URL**: https://testnet.monad.xyz
- **Block Explorer**: https://testnet.monad.xyz
- **Native Token**: MON

## Tech Stack

- Next.js 15
- React 19
- Wagmi v2
- Viem v2
- TanStack Query
- Tailwind CSS
- TypeScript
- Heroicons

## Production Build

```bash
npm run build
npm start
```

## License

MIT
