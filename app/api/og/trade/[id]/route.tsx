import { NextRequest } from 'next/server';
import { ImageResponse } from 'next/og';
import { mockTrades } from '@/lib/hyperliquid';

export const runtime = 'edge';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: tradeId } = await params;
  const trade = mockTrades.find(t => t.id === tradeId);

  if (!trade) {
    return new Response('Trade not found', { status: 404 });
  }

  const isProfitable = trade.pnl && trade.pnl > 0;

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#000',
          padding: '40px',
        }}
      >
        {/* Background Gradient */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(0, 0, 0, 0.9) 100%)',
          }}
        />

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#1f2937',
            borderRadius: '24px',
            padding: '60px',
            border: '2px solid #374151',
            width: '90%',
            maxWidth: '900px',
            position: 'relative',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '40px',
            }}
          >
            <img
              src={trade.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${trade.username}`}
              alt={trade.username}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                marginRight: '20px',
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontSize: '36px', fontWeight: 'bold', color: 'white' }}>
                {trade.username}
              </div>
              <div style={{ fontSize: '24px', color: '#9ca3af' }}>
                {trade.symbol}
              </div>
            </div>
          </div>

          {/* Trade Details */}
          <div
            style={{
              display: 'flex',
              width: '100%',
              justifyContent: 'space-around',
              marginBottom: '30px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: '20px', color: '#9ca3af', marginBottom: '8px' }}>
                Side
              </div>
              <div
                style={{
                  fontSize: '32px',
                  fontWeight: 'bold',
                  color: trade.side === 'long' ? '#10b981' : '#ef4444',
                }}
              >
                {trade.side.toUpperCase()}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: '20px', color: '#9ca3af', marginBottom: '8px' }}>
                Entry Price
              </div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: 'white' }}>
                ${trade.entryPrice.toLocaleString()}
              </div>
            </div>

            {trade.pnl !== undefined && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ fontSize: '20px', color: '#9ca3af', marginBottom: '8px' }}>
                  PnL
                </div>
                <div
                  style={{
                    fontSize: '32px',
                    fontWeight: 'bold',
                    color: isProfitable ? '#10b981' : '#ef4444',
                  }}
                >
                  {isProfitable ? '+' : ''}${trade.pnl}
                </div>
              </div>
            )}
          </div>

          {/* Verified Badge */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '16px 32px',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              border: '2px solid rgba(59, 130, 246, 0.3)',
              borderRadius: '12px',
              marginTop: '20px',
            }}
          >
            <div style={{ fontSize: '20px', color: '#60a5fa' }}>
              ✓ Verified on Hyperliquid
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            position: 'absolute',
            bottom: '30px',
            fontSize: '24px',
            fontWeight: 'bold',
            color: 'white',
          }}
        >
          TinyTrade • X Layer
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 1200,
    }
  );
}
