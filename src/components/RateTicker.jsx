import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Space, Tag, Typography, Divider } from 'antd';
import { BULLION_RATES, formatINR } from '../data/catalog';

const { Text } = Typography;
const dim = { color: 'rgba(255,255,255,0.78)', fontSize: 12 };
const gold = { color: '#E9CF9B', fontSize: 12 };

const RATES = [
  ['22K gold', BULLION_RATES.gold22k],
  ['18K gold', BULLION_RATES.gold18k],
  ['18K rose gold', BULLION_RATES.roseGold18k],
  ['Silver 92.5', BULLION_RATES.silver925],
];

// Scrolling rate bar: antd Space, Tag, Text and Divider inside a <marquee>.
export default function RateTicker() {
  const ref = useRef(null);
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const items = (
    <Space size={0} align="center" split={<Divider orientation="vertical" style={{ borderColor: 'rgba(255,255,255,0.25)' }} />}>
      <Tag color="gold" variant="filled" style={{ marginInlineEnd: 12, fontWeight: 700 }}>
        LIVE RATES
      </Tag>
      {RATES.map(([label, value]) => (
        <Space key={label} size={6}>
          <Text style={dim}>{label}</Text>
          <Text strong style={gold}>{formatINR(value)}/g</Text>
        </Space>
      ))}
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
          // The marquee pauses while hovered or focused, so people can read and click the links.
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
