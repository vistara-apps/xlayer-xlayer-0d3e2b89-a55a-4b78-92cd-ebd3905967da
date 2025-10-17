# 🎯 TinyTrade - Verified Micro-Trades on X Layer

TinyTrade enables users to share, discover, and monetize verified micro-trades from Hyperliquid within a Farcaster-native social context, leveraging onchain trust and gasless transactions.

## 🌟 Features

### ✅ Core Features Implemented

1. **Hyperliquid Integration**
   - Fetch and verify trades from Hyperliquid
   - Display real-time trade data and positions
   - Validate transaction hashes for authenticity
   - Calculate PnL and performance metrics

2. **Farcaster Frames**
   - Share trades as interactive Farcaster Frames
   - One-click sharing to Warpcast
   - Beautiful trade visualization in frames
   - Frame actions: View, Follow, Copy Trade

3. **Social Trading Feed**
   - Discover verified micro-trades
   - Filter by: All, Hot, Recent, Following
   - Like, comment, and share trades
   - Real-time engagement metrics

4. **Gasless Transactions**
   - OnchainKit integration for sponsored transactions
   - Subscribe to traders without gas fees
   - Post trades with zero transaction costs
   - Powered by X Layer's low-cost infrastructure

5. **Trade Verification**
   - 100% onchain verification
   - Immutable trade history on X Layer
   - Badge system for verified traders
   - Transparent performance tracking

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 15, React 19, TypeScript
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet**: RainbowKit + Wagmi
- **Social**: Farcaster Frames
- **Trading**: Hyperliquid API
- **Styling**: Tailwind CSS
- **OnchainKit**: Coinbase OnchainKit for gasless transactions

### Key Components

#### 1. Trade Components
- `TradeCard.tsx` - Individual trade display with engagement
- `TradesFeed.tsx` - Feed with filtering and sorting
- `PostTradeModal.tsx` - Post new trades from Hyperliquid
- `ShareTradeModal.tsx` - Share trades to Farcaster

#### 2. Hyperliquid Integration
- `lib/hyperliquid.ts` - API client for Hyperliquid
- `lib/types.ts` - TypeScript types for trades
- Fetch user trades and positions
- Verify trade authenticity
- Calculate PnL and metrics

#### 3. Farcaster Frames
- `app/frames/trade/[id]/route.ts` - Frame metadata endpoint
- `app/api/og/trade/[id]/route.tsx` - OG image generation
- `app/api/frames/follow/route.ts` - Frame action handlers
- Interactive buttons and actions

#### 4. Pages
- `/trades` - Main feed for discovering trades
- `/dashboard` - User dashboard with subscriptions
- `/providers` - Browse trading signal providers

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/vistara-apps/xlayer-xlayer-0d3e2b89-a55a-4b78-92cd-ebd3905967da.git
cd xlayer-xlayer-0d3e2b89-a55a-4b78-92cd-ebd3905967da
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

Edit `.env.local` with your values:
```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Run the development server
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## 📱 Usage

### For Traders

1. **Post a Trade**
   - Click "Post Trade" on the trades page
   - Enter your Hyperliquid transaction hash
   - Fill in trade details
   - Submit (gasless!)

2. **Share to Farcaster**
   - Click the share button on any trade
   - Choose "Share to Warpcast"
   - Your trade becomes an interactive Frame

3. **Engage with Trades**
   - Like trades you find valuable
   - Comment to discuss strategies
   - Follow successful traders

### For Signal Providers

1. **Build Reputation**
   - Post verified trades consistently
   - Share profitable strategies
   - Engage with the community

2. **Monetize Signals**
   - Set subscription prices
   - Users subscribe with gasless transactions
   - Earn recurring revenue

## 🔗 Integration Details

### Hyperliquid API

```typescript
// Fetch user trades
const trades = await HyperliquidAPI.fetchUserTrades(userAddress);

// Verify trade
const isValid = await HyperliquidAPI.verifyTrade(txHash);

// Calculate PnL
const { pnl, pnlPercentage } = HyperliquidAPI.calculatePnL(
  'long', 
  entryPrice, 
  exitPrice, 
  size, 
  leverage
);
```

### Farcaster Frames

Frame metadata structure:
```html
<meta property="fc:frame" content="vNext" />
<meta property="fc:frame:image" content="[image_url]" />
<meta property="fc:frame:button:1" content="View Details" />
<meta property="fc:frame:button:1:action" content="link" />
```

### OnchainKit Integration

```typescript
import { OnchainKitProvider } from '@coinbase/onchainkit';

// Wrap app with provider
<OnchainKitProvider
  apiKey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY}
  chain={xLayer}
>
  {children}
</OnchainKitProvider>
```

## 🎨 Design System

### Color Palette
- **Background**: Black (#000000)
- **Cards**: Gray 900 (#1f2937)
- **Borders**: Gray 800 (#1f2937)
- **Primary**: Blue 500 (#3b82f6)
- **Success**: Green 500 (#10b981)
- **Error**: Red 500 (#ef4444)
- **Warning**: Yellow 500 (#eab308)

### Typography
- **Font**: Inter (from Google Fonts)
- **Headings**: Bold, White
- **Body**: Regular, Gray 500
- **Accents**: Semibold, Colored

## 🔐 Security

- All trades verified onchain
- Wallet connection via RainbowKit
- Secure transaction signing
- No custody of user funds
- Open-source and auditable

## 🌐 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy!

Live App: [https://app-905967da-9ejl.vercel.app](https://app-905967da-9ejl.vercel.app)

## 📊 Metrics & Analytics

Track:
- Total trades posted
- Active traders
- Trading volume
- Win rates
- Engagement (likes, shares, comments)
- Subscription revenue

## 🛣️ Roadmap

### Phase 1 (Current) ✅
- [x] Hyperliquid integration
- [x] Farcaster Frames
- [x] Social feed
- [x] Gasless transactions

### Phase 2 (Next)
- [ ] Copy trading functionality
- [ ] Advanced analytics
- [ ] Leaderboards
- [ ] Notifications system

### Phase 3 (Future)
- [ ] Mobile app
- [ ] Additional DEX integrations
- [ ] AI trade insights
- [ ] DAO governance

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- **X Layer** - Fast, low-cost blockchain infrastructure
- **Hyperliquid** - Decentralized perpetual trading
- **Farcaster** - Decentralized social protocol
- **OnchainKit** - Coinbase's onchain toolkit
- **RainbowKit** - Beautiful wallet connection

## 📞 Support

- GitHub Issues: [Link](https://github.com/vistara-apps/xlayer-xlayer-0d3e2b89-a55a-4b78-92cd-ebd3905967da/issues)
- Documentation: This README
- Live App: [https://app-905967da-9ejl.vercel.app](https://app-905967da-9ejl.vercel.app)

---

Built with ❤️ by Sarah (Senior Developer) for the X Layer ecosystem
