# TinyTrade - X Layer Trading Signals Platform

Unlocking verified micro-trades on X Layer: Farcaster-native & gasless.

## Features

- 🔒 **Immutable Trade History** - Verifiable Hyperliquid trade data on X Layer
- ⭐ **On-Chain Reputation** - Transparent, decentralized reputation system
- ⚡ **Gasless Subscriptions** - Meta-transactions for friction-free UX
- 💰 **Micro-Payments** - Viable tiny payments with X Layer's low fees
- 🚀 **Fast Finality** - 2-second transaction confirmation
- 🌐 **Farcaster Native** - Seamless social trading integration

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet**: Wagmi v2 + RainbowKit
- **Styling**: Tailwind CSS
- **Icons**: Heroicons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OKX Wallet or WalletConnect compatible wallet

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tinytrade-xlayer
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.local.example .env.local
```

4. Add your WalletConnect Project ID to `.env.local`:
```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## X Layer Network Details

- **Chain ID**: 196
- **Network Name**: X Layer
- **RPC URL**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Block Explorer**: https://www.okx.com/explorer/xlayer
- **TPS**: 5,000+
- **Gas Costs**: Negligible compared to Ethereum

## Project Structure

```
tinytrade-xlayer/
├── app/
│   ├── page.tsx              # Home page
│   ├── providers/            # Providers listing
│   ├── dashboard/            # User dashboard
│   ├── layout.tsx            # Root layout
│   └── providers.tsx         # Web3 providers config
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Hero.tsx              # Hero section
│   ├── FeaturedProviders.tsx # Provider cards
│   ├── Features.tsx          # Feature highlights
│   └── ...                   # Other components
└── public/                   # Static assets
```

## Key Features Implementation

### Wallet Connection
- OKX Wallet integration via RainbowKit
- Automatic X Layer network detection
- Network switching prompts

### On-Chain Data
- Smart contract interactions via Wagmi/Viem
- Transaction status tracking
- Block explorer integration

### Gasless Transactions
- Meta-transaction support (planned)
- Relayer service integration (planned)

## Development

### Build for Production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue or contact the team.

## Acknowledgments

- Built on X Layer (OKX L2)
- Powered by Polygon CDK
- Integrated with Hyperliquid
- Farcaster-native experience
