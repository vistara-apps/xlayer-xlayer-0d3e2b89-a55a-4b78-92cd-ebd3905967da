import axios from 'axios';
import { HyperliquidTradeData, Trade } from './types';

const HYPERLIQUID_API = 'https://api.hyperliquid.xyz/info';

export class HyperliquidAPI {
  /**
   * Fetch user trades from Hyperliquid
   */
  static async fetchUserTrades(userAddress: string): Promise<HyperliquidTradeData[]> {
    try {
      const response = await axios.post(HYPERLIQUID_API, {
        type: 'userFills',
        user: userAddress,
      });
      return response.data || [];
    } catch (error) {
      console.error('Error fetching Hyperliquid trades:', error);
      return [];
    }
  }

  /**
   * Fetch user's open positions
   */
  static async fetchUserPositions(userAddress: string) {
    try {
      const response = await axios.post(HYPERLIQUID_API, {
        type: 'clearinghouseState',
        user: userAddress,
      });
      return response.data?.assetPositions || [];
    } catch (error) {
      console.error('Error fetching Hyperliquid positions:', error);
      return [];
    }
  }

  /**
   * Verify a trade on Hyperliquid
   */
  static async verifyTrade(txHash: string): Promise<boolean> {
    try {
      // In production, implement actual verification logic
      // For now, return true if hash exists
      return !!txHash && txHash.length > 0;
    } catch (error) {
      console.error('Error verifying trade:', error);
      return false;
    }
  }

  /**
   * Calculate PnL for a trade
   */
  static calculatePnL(
    side: 'long' | 'short',
    entryPrice: number,
    exitPrice: number,
    size: number,
    leverage: number = 1
  ): { pnl: number; pnlPercentage: number } {
    let pnl: number;
    
    if (side === 'long') {
      pnl = (exitPrice - entryPrice) * size * leverage;
    } else {
      pnl = (entryPrice - exitPrice) * size * leverage;
    }

    const pnlPercentage = ((exitPrice - entryPrice) / entryPrice) * 100 * leverage;

    return {
      pnl: Number(pnl.toFixed(2)),
      pnlPercentage: Number(pnlPercentage.toFixed(2)),
    };
  }

  /**
   * Convert Hyperliquid trade data to our Trade format
   */
  static convertToTrade(
    hlTrade: HyperliquidTradeData,
    userId: string,
    username: string
  ): Trade {
    const side = hlTrade.side.toLowerCase() === 'a' ? 'long' : 'short';
    const entryPrice = parseFloat(hlTrade.px);
    const size = parseFloat(hlTrade.sz);
    
    return {
      id: hlTrade.hash,
      userId,
      username,
      symbol: hlTrade.coin,
      side,
      entryPrice,
      size,
      status: 'open',
      timestamp: hlTrade.time,
      hyperliquidTxHash: hlTrade.hash,
      verified: true,
      likes: 0,
      shares: 0,
      comments: 0,
    };
  }
}

/**
 * Mock data for development and testing
 */
export const mockTrades: Trade[] = [
  {
    id: '1',
    userId: '0x1234',
    username: 'cryptowhale',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cryptowhale',
    symbol: 'BTC-USD',
    side: 'long',
    entryPrice: 43250,
    exitPrice: 44100,
    size: 0.5,
    pnl: 425,
    pnlPercentage: 1.97,
    status: 'closed',
    timestamp: Date.now() - 3600000,
    hyperliquidTxHash: '0xabc123...',
    verified: true,
    leverage: 10,
    likes: 245,
    shares: 89,
    comments: 34,
  },
  {
    id: '2',
    userId: '0x5678',
    username: 'defi_master',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=defi_master',
    symbol: 'ETH-USD',
    side: 'short',
    entryPrice: 2340,
    exitPrice: 2285,
    size: 2.0,
    pnl: 110,
    pnlPercentage: 2.35,
    status: 'closed',
    timestamp: Date.now() - 7200000,
    hyperliquidTxHash: '0xdef456...',
    verified: true,
    leverage: 5,
    likes: 189,
    shares: 56,
    comments: 23,
  },
  {
    id: '3',
    userId: '0x9012',
    username: 'trader_pro',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=trader_pro',
    symbol: 'SOL-USD',
    side: 'long',
    entryPrice: 98.50,
    size: 10.0,
    status: 'open',
    timestamp: Date.now() - 1800000,
    hyperliquidTxHash: '0xghi789...',
    verified: true,
    leverage: 3,
    likes: 67,
    shares: 12,
    comments: 8,
  },
];

export const mockProviders: any[] = [
  {
    id: '1',
    address: '0x1234',
    username: 'cryptowhale',
    displayName: 'Crypto Whale',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cryptowhale',
    bio: 'Professional trader with 5+ years of experience in crypto markets',
    totalTrades: 1250,
    winRate: 68.5,
    totalPnl: 12450,
    followers: 8920,
    verified: true,
    subscriptionPrice: 0.01,
  },
  {
    id: '2',
    address: '0x5678',
    username: 'defi_master',
    displayName: 'DeFi Master',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=defi_master',
    bio: 'Specializing in DeFi protocols and yield farming strategies',
    totalTrades: 890,
    winRate: 72.3,
    totalPnl: 8920,
    followers: 6540,
    verified: true,
    subscriptionPrice: 0.015,
  },
];
