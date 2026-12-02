import React from 'react';
import { Alert, Button, Table, Tag } from 'antd';
import { RefreshCw } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { RATES_KEY, useRates } from '@/hooks/useRates';
import { formatINR } from '@/utils/pricing';

export default function Rates() {
  const qc = useQueryClient();
  const { rates, isLive, isStale, isLoading, updatedAt } = useRates();

  const rows = [
    { key: 'g24', metal: 'Gold', purity: '24K', perGram: rates.gold24k },
    { key: 'g22', metal: 'Gold', purity: '22K (916)', perGram: rates.gold22k },
    { key: 'g18', metal: 'Gold', purity: '18K (750)', perGram: rates.gold18k },
    { key: 'rg', metal: 'Rose gold', purity: '18K', perGram: rates.roseGold18k },
    { key: 's999', metal: 'Silver', purity: '999', perGram: rates.silver999 },
    { key: 's925', metal: 'Silver', purity: '92.5 sterling', perGram: rates.silver925 },
  ];

  const columns = [
    { title: 'Metal', dataIndex: 'metal' },
    { title: 'Purity', dataIndex: 'purity' },
    { title: 'Per gram', dataIndex: 'perGram', render: (v) => <span className="font-semibold tabular-nums">{formatINR(v)}</span> },
    { title: 'Per 10 grams', dataIndex: 'perGram', render: (v) => <span className="tabular-nums">{formatINR(v * 10)}</span> },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl">Live rates</h1>
          <p className="mt-1 text-sm text-ink/55">
            {updatedAt ? `Updated ${new Date(updatedAt).toLocaleTimeString('en-IN')}` : 'Waiting for the rate service'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Tag color={isLoading ? 'default' : isLive ? (isStale ? 'warning' : 'success') : 'warning'} variant="filled">
            {isLoading ? 'Loading' : isLive ? (isStale ? 'Live (delayed)' : 'Live') : 'Offline rates'}
          </Tag>
          <Button icon={<RefreshCw className="h-4 w-4" />} onClick={() => qc.invalidateQueries({ queryKey: RATES_KEY })}>Refresh</Button>
        </div>
      </div>

      {!isLive && !isLoading && (
        <Alert type="warning" showIcon title="Showing built-in fallback rates" description="The rate services could not be reached. Store prices use these fixed numbers until they recover." />
      )}

      <section className="rounded-2xl bg-white p-6 border border-black/[0.06]">
        <Table columns={columns} dataSource={rows} pagination={false} scroll={{ x: 520 }} />
        <p className="mt-4 text-xs text-ink/55">
          {rates.diamondPerCarat ? `Diamond store rate: ${formatINR(rates.diamondPerCarat)} per carat (set in .env.local). ` : 'Diamond has no free live feed. Set VITE_DIAMOND_RATE_PER_CARAT to show your own rate. '}
          Rates come from world spot prices converted to rupees; see docs/LIVE_RATES.md.
        </p>
      </section>
    </div>
  );
}
