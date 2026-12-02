import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Space, Tag, Typography, Divider } from 'antd';
import { useRates } from '@/hooks/useRates';
import { formatINR } from '@/utils/pricing';

const { Text } = Typography;
const dim = { color: 'rgba(255,255,255,0.78)', fontSize: 12 };
const gold = { color: '#E9CF9B', fontSize: 12 };

// Scrolling rate bar: antd Space, Tag, Text and Divider inside a <marquee>, fed by live API data.
export default function RateTicker() {
  const ref = useRef(null);
  const { rates, isLive, isLoading, isStale, updatedAt } = useRates();
  const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const rows = [
    ['24K gold', rates.gold24k, '/g'],
    ['22K gold', rates.gold22k, '/g'],
    ['18K gold', rates.gold18k, '/g'],
    ['18K rose gold', rates.roseGold18k, '/g'],
    ['Silver 999', rates.silver999, '/g'],
    ['Silver 92.5', rates.silver925, '/g'],
    ...(rates.diamondPerCarat ? [['Diamond (store rate)', rates.diamondPerCarat, '/ct']] : []),
  ];

  const tag = isLoading ? (
    <Tag variant="filled" style={{ marginInlineEnd: 12, fontWeight: 700 }}>LOADING RATES</Tag>
  ) : isLive ? (
    <Tag color={isStale ? 'warning' : 'success'} variant="filled" style={{ marginInlineEnd: 12, fontWeight: 700 }}>
      {isStale ? 'LIVE (DELAYED)' : 'LIVE RATES'}
    </Tag>
  ) : (
    <Tag color="warning" variant="filled" style={{ marginInlineEnd: 12, fontWeight: 700 }}>OFFLINE RATES</Tag>
  );

  const items = (
    <Space size={0} align="center" separator={<Divider orientation="vertical" style={{ borderColor: 'rgba(255,255,255,0.25)' }} />}>
      {tag}
      {rows.map(([label, value, unit]) => (
        <Space key={label} size={6}>
          <Text style={dim}>{label}</Text>
          <Text strong style={gold}>{formatINR(value)}{unit}</Text>
        </Space>
      ))}
      {updatedAt && (
        <Text style={dim}>Updated {new Date(updatedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</Text>
      )}
      <Link to="/chit" style={dim} className="hover:text-white">Pay 10, get the 11th free</Link>
      <Link to="/about" style={dim} className="hover:text-white">BIS 916 hallmarked</Link>
    </Space>
  );

  return (
    <div className="bg-dark" aria-label="Today's gold and silver rates">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-9 flex items-center overflow-hidden tabular-nums">
        {reduceMotion ? (
          <div className="overflow-x-auto whitespace-nowrap">{items}</div>
        ) : (
          <marquee
            ref={ref}
            scrollamount="5"
            onMouseEnter={() => ref.current?.stop()}
            onMouseLeave={() => ref.current?.start()}
            onFocus={() => ref.current?.stop()}
            onBlur={() => ref.current?.start()}
            style={{ display: 'block', whiteSpace: 'nowrap' }}
          >
            {items}
          </marquee>
        )}
      </div>
    </div>
  );
}
