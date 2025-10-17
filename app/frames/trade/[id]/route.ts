import { NextRequest, NextResponse } from 'next/server';
import { mockTrades } from '@/lib/hyperliquid';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: tradeId } = await params;
  
  // Find the trade (in production, fetch from database)
  const trade = mockTrades.find(t => t.id === tradeId);
  
  if (!trade) {
    return new NextResponse('Trade not found', { status: 404 });
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://app-905967da-9ejl.vercel.app';
  const frameImageUrl = `${appUrl}/api/og/trade/${tradeId}`;
  
  const isProfitable = trade.pnl && trade.pnl > 0;
  const statusColor = isProfitable ? '#10b981' : trade.pnl ? '#ef4444' : '#eab308';

  // Generate Farcaster Frame metadata
  const html = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>TinyTrade - ${trade.symbol} ${trade.side.toUpperCase()}</title>
    
    <!-- Farcaster Frame Meta Tags -->
    <meta property="fc:frame" content="vNext" />
    <meta property="fc:frame:image" content="${frameImageUrl}" />
    <meta property="fc:frame:image:aspect_ratio" content="1:1" />
    <meta property="fc:frame:button:1" content="View Trade Details" />
    <meta property="fc:frame:button:1:action" content="link" />
    <meta property="fc:frame:button:1:target" content="${appUrl}/trades" />
    <meta property="fc:frame:button:2" content="Follow Trader" />
    <meta property="fc:frame:button:2:action" content="post" />
    <meta property="fc:frame:button:2:target" content="${appUrl}/api/frames/follow" />
    <meta property="fc:frame:button:3" content="Copy Trade" />
    <meta property="fc:frame:button:3:action" content="link" />
    <meta property="fc:frame:button:3:target" content="${appUrl}/trades?copy=${tradeId}" />
    
    <!-- Open Graph Meta Tags -->
    <meta property="og:title" content="${trade.username}'s ${trade.side.toUpperCase()} trade on ${trade.symbol}" />
    <meta property="og:description" content="Entry: $${trade.entryPrice.toLocaleString()} | ${trade.pnl ? `PnL: ${isProfitable ? '+' : ''}$${trade.pnl}` : 'Position Open'} | Verified on Hyperliquid" />
    <meta property="og:image" content="${frameImageUrl}" />
    
    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${trade.username}'s ${trade.side.toUpperCase()} on ${trade.symbol}" />
    <meta name="twitter:description" content="${trade.pnl ? `PnL: ${isProfitable ? '+' : ''}$${trade.pnl}` : 'Position Open'}" />
    <meta name="twitter:image" content="${frameImageUrl}" />
  </head>
  <body>
    <div style="font-family: system-ui; max-width: 600px; margin: 40px auto; padding: 20px;">
      <h1>TinyTrade</h1>
      <div style="background: #1f2937; border-radius: 8px; padding: 20px; margin-top: 20px;">
        <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 16px;">
          <img src="${trade.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${trade.username}`}" 
               alt="${trade.username}" 
               style="width: 40px; height: 40px; border-radius: 50%;" />
          <div>
            <p style="margin: 0; color: white; font-weight: bold;">${trade.username}</p>
            <p style="margin: 0; color: #9ca3af; font-size: 14px;">${trade.symbol}</p>
          </div>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 16px;">
          <div>
            <p style="color: #9ca3af; font-size: 12px; margin: 0 0 4px 0;">Side</p>
            <p style="color: ${statusColor}; font-weight: bold; margin: 0;">${trade.side.toUpperCase()}</p>
          </div>
          <div>
            <p style="color: #9ca3af; font-size: 12px; margin: 0 0 4px 0;">Entry Price</p>
            <p style="color: white; font-weight: bold; margin: 0;">$${trade.entryPrice.toLocaleString()}</p>
          </div>
          ${trade.pnl !== undefined ? `
          <div>
            <p style="color: #9ca3af; font-size: 12px; margin: 0 0 4px 0;">PnL</p>
            <p style="color: ${statusColor}; font-weight: bold; margin: 0;">${isProfitable ? '+' : ''}$${trade.pnl}</p>
          </div>
          ` : ''}
          <div>
            <p style="color: #9ca3af; font-size: 12px; margin: 0 0 4px 0;">Status</p>
            <p style="color: white; font-weight: bold; margin: 0;">${trade.status === 'open' ? 'Open' : 'Closed'}</p>
          </div>
        </div>
      </div>
      
      <div style="margin-top: 20px; padding: 16px; background: #3b82f6; background-opacity: 0.1; border: 1px solid #3b82f6; border-opacity: 0.2; border-radius: 8px;">
        <p style="color: #60a5fa; font-size: 14px; margin: 0;">
          ✓ Verified on Hyperliquid | Recorded on X Layer
        </p>
      </div>
      
      <a href="${appUrl}/trades" 
         style="display: block; margin-top: 20px; padding: 16px; background: #3b82f6; color: white; text-align: center; text-decoration: none; border-radius: 8px; font-weight: bold;">
        View All Trades →
      </a>
    </div>
  </body>
</html>
  `.trim();

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: tradeId } = await params;
  // Handle Frame button actions
  const body = await request.json();
  
  // In production, handle actions like follow, copy trade, etc.
  
  return NextResponse.json({ success: true });
}
