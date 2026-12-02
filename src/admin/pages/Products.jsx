import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Button, Input, Popconfirm, Progress, Select, Switch, Table, message } from 'antd';
import { ArrowUpRight, Filter, LayoutGrid, List, Plus, Search } from 'lucide-react';
import { deleteProduct, resetProducts, toggleActive, useAdminProducts } from '@/data/productStore';
import { calculatePrice, formatINR } from '@/utils/pricing';

const RANGES = [
  { value: 'all', label: 'All prices', test: () => true },
  { value: 'lt25', label: 'Under ₹25,000', test: (n) => n < 25000 },
  { value: 'mid', label: '₹25,000 – ₹50,000', test: (n) => n >= 25000 && n <= 50000 },
  { value: 'gt50', label: 'Above ₹50,000', test: (n) => n > 50000 },
];
const SHOW = [
  { value: 'all', label: 'All Products', test: () => true },
  { value: 'deal', label: 'On deal', test: (p) => p.isDeal },
  { value: 'low', label: 'Low stock (under 10)', test: (p) => p.stock < 10 },
];
const SORTS = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'sold', label: 'Most sold' },
  { value: 'stock', label: 'Lowest stock' },
];
const sorters = {
  default: () => 0,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  sold: (a, b) => b.soldCount - a.soldCount,
  stock: (a, b) => a.stock - b.stock,
};
const stockColor = (n) => (n < 10 ? '#F2551D' : n < 25 ? '#F5B301' : '#22C55E');
const field = { width: '100%' };

export default function Products() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const products = useAdminProducts();
  const [msg, holder] = message.useMessage();
  const [view, setView] = useState('list');
  const [showFilters, setShowFilters] = useState(true);
  const [show, setShow] = useState('all');
  const [sort, setSort] = useState('default');
  const [category, setCategory] = useState('All');
  const [range, setRange] = useState('all');
  const [status, setStatus] = useState('All');
  const [purity, setPurity] = useState('All');
  const q = params.get('q') || '';

  const rows = useMemo(() => {
    const inRange = RANGES.find((r) => r.value === range).test;
    const inShow = SHOW.find((s) => s.value === show).test;
    return products
      .map((p) => ({ ...p, price: calculatePrice(p).finalPrice }))
      .filter(
        (p) =>
          inShow(p) &&
          inRange(p.price) &&
          (category === 'All' || p.category === category) &&
          (purity === 'All' || p.purity === purity) &&
          (status === 'All' || (status === 'Active') === p.active) &&
          `${p.name} ${p.sku} ${p.id}`.toLowerCase().includes(q.trim().toLowerCase())
      )
      .sort(sorters[sort]);
  }, [products, show, sort, category, range, status, purity, q]);

  const run = (result) => !result.ok && msg.error(result.error);
  const edit = (id) => navigate(`/admin/products/${id}/edit`);
  const cats = ['All', ...new Set(products.map((p) => p.category))];
  const pill = { size: 'large', variant: 'filled', className: '!rounded-full' };

  const columns = [
    {
      title: 'Product Info',
      dataIndex: 'name',
      render: (_, p) => (
        <div className="flex items-center gap-3">
          <img src={p.image} alt="" className="h-12 w-12 rounded-xl bg-[#F5F5F5] object-cover" />
          <div className="min-w-0">
            <p className="max-w-[260px] truncate text-sm font-semibold">{p.name}</p>
            <p className="text-xs text-ink/50">ID : {p.sku}{p.active ? '' : ' · Draft'}</p>
          </div>
        </div>
      ),
    },
    { title: 'Price', dataIndex: 'price', render: (v) => <span className="font-semibold tabular-nums">{formatINR(v)}</span> },
    { title: 'Sold', dataIndex: 'soldCount', render: (v) => <span className="tabular-nums">{v}</span> },
    {
      title: 'Stock',
      dataIndex: 'stock',
      render: (v) => (
        <div className="w-36">
          <Progress percent={Math.min(100, v)} size="small" showInfo={false} strokeColor={stockColor(v)} />
          <span className="text-xs text-ink/55 tabular-nums">{v} in stock</span>
        </div>
      ),
    },
    { title: 'Active', dataIndex: 'active', align: 'center', render: (v, p) => <Switch checked={v} onChange={(c) => run(toggleActive(p.id, c))} /> },
    {
      title: '',
      key: 'actions',
      align: 'right',
      render: (_, p) => (
        <div className="flex justify-end gap-4 text-sm font-semibold">
          <button type="button" onClick={() => edit(p.id)} className="text-brand">Edit</button>
          <Popconfirm title="Delete this product?" okText="Delete" okButtonProps={{ danger: true }} onConfirm={() => run(deleteProduct(p.id))}>
            <button type="button" className="text-ink/50 hover:text-sale">Delete</button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  const labelled = (label, node) => (
    <div>
      <p className="mb-1.5 text-sm font-semibold">{label}</p>
      {node}
    </div>
  );

  return (
    <div className="space-y-4">
      {holder}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-black/[0.06] bg-white p-3">
        <div className="flex rounded-full bg-[#F3F3F4] p-1">
          {[['list', List, 'List view'], ['grid', LayoutGrid, 'Grid view']].map(([v, Icon, label]) => (
            <button
              key={v}
              type="button"
              aria-label={label}
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`flex h-8 w-9 items-center justify-center rounded-full transition-colors ${view === v ? 'bg-white text-ink shadow-sm' : 'text-ink/45'}`}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
        <Input
          {...pill}
          allowClear
          prefix={<Search className="h-4 w-4 text-ink/40" />}
          placeholder="Search..."
          value={q}
          onChange={(e) => setParams(e.target.value ? { q: e.target.value } : {})}
          style={{ width: 220 }}
        />
        <Select {...pill} value={show} onChange={setShow} style={{ width: 200 }} prefix={<span className="text-xs text-ink/50">Show:</span>} options={SHOW.map(({ value, label }) => ({ value, label }))} />
        <Select {...pill} value={sort} onChange={setSort} style={{ width: 230 }} prefix={<span className="text-xs text-ink/50">Sort by:</span>} options={SORTS} />

        <div className="ml-auto flex flex-wrap gap-2">
          <Popconfirm title="Reset to the default catalog?" description="Your admin changes will be removed." okText="Reset" onConfirm={resetProducts}>
            <Button shape="round" size="large">Reset</Button>
          </Popconfirm>
          <Button shape="round" size="large" danger={showFilters} ghost={showFilters} icon={<Filter className="h-4 w-4" />} onClick={() => setShowFilters((v) => !v)}>
            Filter
          </Button>
          <Link to="/admin/products/new">
            <Button type="primary" shape="round" size="large" icon={<Plus className="h-4 w-4" />}>Add new product</Button>
          </Link>
        </div>
      </div>

      <section className="rounded-2xl border border-black/[0.06] bg-white p-5">
        {showFilters && (
          <div className="mb-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {labelled('Category', <Select size="large" style={field} value={category} onChange={setCategory} options={cats.map((v) => ({ value: v, label: v === 'All' ? 'All Collection' : v }))} />)}
            {labelled('Price', <Select size="large" style={field} value={range} onChange={setRange} options={RANGES.map(({ value, label }) => ({ value, label }))} />)}
            {labelled('Status', <Select size="large" style={field} value={status} onChange={setStatus} options={['All', 'Active', 'Inactive'].map((v) => ({ value: v, label: v === 'All' ? 'All Status' : v === 'Inactive' ? 'No Active' : v }))} />)}
            {labelled('Purity', <Select size="large" style={field} value={purity} onChange={setPurity} options={['All', '22K', '18K'].map((v) => ({ value: v, label: v === 'All' ? 'All Purities' : v }))} />)}
          </div>
        )}

        {view === 'list' ? (
          <Table className="admin-round-check" rowKey="id" rowSelection={{}} columns={columns} dataSource={rows} pagination={{ pageSize: 8, hideOnSinglePage: true }} scroll={{ x: 760 }} />
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {rows.map((p) => (
              <article key={p.id} className="rounded-2xl border border-black/[0.06] p-3">
                <div className="aspect-square overflow-hidden rounded-xl bg-[#F5F5F5]">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <p className="mt-3 truncate text-sm font-semibold">{p.name}</p>
                <p className="text-sm tabular-nums text-ink/65">{formatINR(p.price)}</p>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span>Stock: <b>{p.stock}</b> · Sold: <b>{p.soldCount}</b></span>
                  <button type="button" aria-label={`Edit ${p.name}`} onClick={() => edit(p.id)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3F3F4] hover:bg-brand hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
        {rows.length === 0 && <p className="py-10 text-center text-sm text-ink/50">No products match these filters.</p>}
      </section>
    </div>
  );
}
