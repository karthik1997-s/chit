import React from 'react';
import { Link } from 'react-router-dom';
import { Alert, Table, Tag } from 'antd';
import { CircleDollarSign, ClipboardList, Gem } from 'lucide-react';
import StatCard from '@/admin/components/StatCard';
import SalesChart from '@/admin/components/SalesChart';
import { useOrders } from '@/data/orderStore';
import { useAdminProducts } from '@/data/productStore';
import { formatINR } from '@/utils/pricing';

export const statusColor = { Paid: 'green', Completed: 'green', Delivered: 'blue', Processing: 'gold', Cancelled: 'red' };
export const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export default function Dashboard() {
  const { orders, isSample } = useOrders();
  const products = useAdminProducts();

  const lifetime = orders.reduce((s, o) => s + o.amount, 0);
  const avg = orders.length ? lifetime / orders.length : 0;
  const top = [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 4);

  const columns = [
    { title: 'Order ID', dataIndex: 'id', render: (v) => <span className="font-semibold">{v}</span> },
    { title: 'Product', dataIndex: 'product', ellipsis: true },
    { title: 'Order date', dataIndex: 'date', render: fmtDate },
    { title: 'Price', dataIndex: 'amount', render: (v) => <span className="tabular-nums">{formatINR(v)}</span> },
    { title: 'Payment', dataIndex: 'payment' },
    { title: 'Status', dataIndex: 'status', render: (v) => <Tag color={statusColor[v]} variant="filled">{v}</Tag> },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl">Welcome back, Admin!</h1>
        <p className="mt-1 text-sm text-ink/55">Here's your current sales overview</p>
      </div>

      {isSample && (
        <Alert type="info" showIcon title="Sample data" description="These orders are examples. Orders paid at checkout in this browser replace them." />
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard dark title="Avg. order value" value={formatINR(avg)} icon={CircleDollarSign} />
        <StatCard title="Total orders" value={orders.length} icon={ClipboardList} />
        <StatCard title="Lifetime value" value={formatINR(lifetime)} icon={Gem} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-2xl bg-white p-6 border border-black/[0.06]">
          <h2 className="!text-xl !font-bold !tracking-tight mb-4">Sales overtime</h2>
          <SalesChart orders={orders} />
        </section>
        <section className="rounded-2xl bg-white p-6 border border-black/[0.06]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="!text-xl !font-bold !tracking-tight">Top selling products</h2>
            <Link to="/admin/products" className="text-xs font-semibold text-brand">See all</Link>
          </div>
          <ul className="space-y-4">
            {top.map((p) => (
              <li key={p.id} className="flex items-center gap-3">
                <img src={p.image} alt="" className="h-12 w-12 rounded-xl bg-soft object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{p.name}</p>
                  <p className="text-xs text-ink/55">{p.soldCount} sales</p>
                </div>
                <span className={`text-xs font-semibold ${p.stock > 0 ? 'text-emerald-600' : 'text-sale'}`}>
                  {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="rounded-2xl bg-white p-6 border border-black/[0.06]">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="!text-xl !font-bold !tracking-tight">Latest orders</h2>
          <Link to="/admin/orders" className="text-xs font-semibold text-brand">View all</Link>
        </div>
        <Table rowKey="id" size="middle" columns={columns} dataSource={orders.slice(0, 5)} pagination={false} scroll={{ x: 640 }} />
      </section>
    </div>
  );
}
