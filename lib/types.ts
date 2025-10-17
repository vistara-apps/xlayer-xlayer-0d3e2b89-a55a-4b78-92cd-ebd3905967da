export interface Trade {
  id: string;
  userId: string;
  username: string;
  userAvatar?: string;
  symbol: string;
  side: 'long' | 'short';
  entryPrice: number;
  exitPrice?: number;
  size: number;
  pnl?: number;
  pnlPercentage?: number;
  status: 'open' | 'closed';
  timestamp: number;
  hyperliquidTxHash: string;
  verified: boolean;
  leverage?: number;
  likes: number;
  shares: number;
  comments: number;
}

export interface TradeProvider {
  id: string;
  address: string;
  username: string;
  displayName: string;
  avatar?: string;
  bio?: string;
  totalTrades: number;
  winRate: number;
  totalPnl: number;
  followers: number;
  verified: boolean;
  subscriptionPrice: number;
  farcasterFid?: string;
}

export interface HyperliquidTradeData {
  user: string;
  coin: string;
  side: string;
  px: string;
  sz: string;
  time: number;
  hash: string;
  closedPnl?: string;
}
