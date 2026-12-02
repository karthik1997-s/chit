import React, { useMemo, useState } from 'react';
import { Alert, Button, Input, Popconfirm, Select, Table, Tag } from 'antd';
import { Download, Search } from 'lucide-react';
import { clearOrders, useOrders } from '@/data/orderStore';
import { formatINR } from '@/utils/pricing';
import { fmtDate, statusColor } from '@/admin/pages/Dashboard';

export default function Orders() {
  const { orders, isSample } = useOrders();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');

  const rows = useMemo(
    () =>
      orders.filter(
        (o) =>
          (status === 'All' || o.status === status) &&
          `${o.id} ${o.customer} ${o.product}`.toLowerCase().includes(q.trim().toLowerCase())
      ),
    [orders, q, status]
  );

  const exportCsv = () => {
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const lines = [['Order', 'Customer', 'Product', 'Date', 'Amount', 'Payment', 'Status'].join(',')].concat(
      rows.map((o) => [o.id, o.customer, o.product, fmtDate(o.date), o.amount, o.payment, o.status].map(esc).join(','))
    );
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'orders.csv' });
    a.click();
    URL.revokeObjectURL(url);
  };

  const columns = [
    { title: 'Order ID', dataIndex: 'id', render: (v) => <span className="font-semibold">{v}</span> },
    { title: 'Customer', dataIndex: 'customer' },
    { title: 'Product', dataIndex: 'product', ellipsis: true },
    { title: 'Date', dataIndex: 'date', render: fmtDate, sorter: (a, b) => new Date(a.date) - new Date(b.date) },
    { title: 'Amount', dataIndex: 'amount', render: (v) => <span className="tabular-nums">{formatINR(v)}</span>, sorter: (a, b) => a.amount - b.amount },
    { title: 'Payment', dataIndex: 'payment' },
    { title: 'Status', dataIndex: 'status', render: (v) => <Tag color={statusColor[v]} variant="filled">{v}</Tag> },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl">Orders</h1>
        <div className="flex flex-wrap gap-2">
          <Button icon={<Download className="h-4 w-4" />} onClick={exportCsv}>Export CSV</Button>
          {!isSample && (
            <Popconfirm title="Delete all saved orders?" okText="Delete" onConfirm={clearOrders}>
              <Button danger>Clear orders</Button>
            </Popconfirm>
          )}
        </div>
      </div>
      {isSample && <Alert type="info" showIcon title="Sample data" description="Orders paid at checkout in this browser will replace these examples." />}

      <section className="rounded-2xl bg-white p-6 border border-black/[0.06]">
        <div className="mb-4 flex flex-wrap gap-3">
          <Input allowClear prefix={<Search className="h-4 w-4 text-ink/40" />} placeholder="Search orders" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />
          <Select
            value={status}
            onChange={setStatus}
            style={{ width: 160 }}
            options={['All', 'Paid', 'Processing', 'Completed', 'Delivered', 'Cancelled'].map((v) => ({ value: v, label: v === 'All' ? 'All status' : v }))}
          />
        </div>
        <Table rowKey="id" columns={columns} dataSource={rows} pagination={{ pageSize: 8, hideOnSinglePage: true }} scroll={{ x: 760 }} />
      </section>
    </div>
  );
}
