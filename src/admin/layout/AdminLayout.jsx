import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Avatar, Badge, Drawer, Dropdown, Input } from 'antd';
import { Bell, ChevronDown, ChevronLeft, Gem, LayoutDashboard, LogOut, Menu as MenuIcon, Package, Receipt, Search, Store, TrendingUp } from 'lucide-react';
import { adminLogout, useAdminSession } from '@/admin/auth';
import { useRealOrderCount } from '@/data/orderStore';
import { useRates } from '@/hooks/useRates';
import { formatINR } from '@/utils/pricing';

function SidebarBody({ collapsed = false, onToggle, onNavigate }) {
  const { rates, isLive } = useRates();
  const orderCount = useRealOrderCount();

  const groups = [
    {
      title: 'Menu',
      items: [
        { to: '/admin', label: 'Overview', Icon: LayoutDashboard, end: true },
        { to: '/admin/products', label: 'Products', Icon: Package },
        { to: '/admin/orders', label: 'Orders', Icon: Receipt, badge: orderCount },
      ],
    },
    { title: 'Tools', items: [{ to: '/admin/rates', label: 'Live rates', Icon: TrendingUp }] },
  ];

  const itemCls = (active) =>
    `relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${collapsed ? 'justify-center px-0' : ''} ${
      active ? 'bg-brand-soft text-brand' : 'text-ink/70 hover:bg-black/[0.04]'
    }`;

  return (
    <div className="flex h-full flex-col p-4">
      <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <Link to="/admin" className="flex items-center gap-2.5" aria-label="Aurum admin">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white"><Gem className="h-5 w-5" /></span>
          {!collapsed && <span className="text-lg font-extrabold tracking-tight">Aurum</span>}
        </Link>
        {onToggle && !collapsed && (
          <button type="button" onClick={onToggle} aria-label="Collapse sidebar" className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10 hover:bg-black/[0.04]">
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
      </div>
      {onToggle && collapsed && (
        <button type="button" onClick={onToggle} aria-label="Expand sidebar" className="mx-auto mt-3 flex h-7 w-7 items-center justify-center rounded-full border border-black/10 hover:bg-black/[0.04]">
          <ChevronLeft className="h-4 w-4 rotate-180" />
        </button>
      )}

      <nav className="mt-6 flex-1 space-y-5 overflow-y-auto" aria-label="Admin">
        {groups.map((g) => (
          <div key={g.title} className="border-t border-black/[0.06] pt-4 first:border-0 first:pt-0">
            {!collapsed && <p className="mb-2 px-3.5 text-xs font-medium text-ink/45">{g.title}</p>}
            <div className="space-y-1">
              {g.items.map(({ to, label, Icon, end, badge }) => (
                <NavLink key={to} to={to} end={end} title={label} onClick={onNavigate} className={({ isActive }) => itemCls(isActive)}>
                  <Icon className="h-[18px] w-[18px] shrink-0" />
                  {!collapsed && <span className="flex-1">{label}</span>}
                  {badge > 0 && (
                    <span className={`rounded-md bg-brand px-1.5 py-0.5 text-[10px] font-bold text-white ${collapsed ? 'absolute right-1.5 top-1' : ''}`}>{badge}</span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}

        <div className="border-t border-black/[0.06] pt-4">
          {!collapsed && <p className="mb-2 px-3.5 text-xs font-medium text-ink/45">Account</p>}
          <div className="space-y-1">
            <Link to="/" title="View storefront" onClick={onNavigate} className={itemCls(false)}>
              <Store className="h-[18px] w-[18px] shrink-0" />{!collapsed && 'View storefront'}
            </Link>
            <button type="button" title="Log out" onClick={adminLogout} className={`${itemCls(false)} w-full`}>
              <LogOut className="h-[18px] w-[18px] shrink-0" />{!collapsed && 'Log out'}
            </button>
          </div>
        </div>
      </nav>

      {!collapsed && (
        <div className="rounded-xl bg-brand-soft p-4">
          <p className="text-xs text-ink/55">{isLive ? 'Live 22K gold' : 'Offline 22K gold'}</p>
          <p className="mt-0.5 text-xl font-extrabold tabular-nums text-brand">{formatINR(rates.gold22k)}<span className="text-xs font-medium text-ink/50">/g</span></p>
        </div>
      )}
    </div>
  );
}

export default function AdminLayout() {
  const navigate = useNavigate();
  const email = useAdminSession();
  const orderCount = useRealOrderCount();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="flex min-h-screen bg-[#F7F7F8] text-ink">
      <aside className={`sticky top-0 hidden h-screen shrink-0 border-r border-black/[0.06] bg-white transition-[width] duration-200 lg:block ${collapsed ? 'w-[84px]' : 'w-[264px]'}`}>
        <SidebarBody collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      </aside>

      <Drawer open={open} onClose={() => setOpen(false)} placement="left" size={290} closable={false} styles={{ body: { padding: 0 } }}>
        <SidebarBody onNavigate={() => setOpen(false)} />
      </Drawer>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-black/[0.06] bg-white px-4 py-3 sm:px-6">
          <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-xl hover:bg-black/[0.04] lg:hidden">
            <MenuIcon className="h-5 w-5" />
          </button>
          <Input
            ref={searchRef}
            allowClear
            size="large"
            variant="filled"
            prefix={<Search className="h-4 w-4 text-ink/40" />}
            suffix={<kbd className="hidden rounded-md bg-white px-1.5 py-0.5 text-[11px] font-semibold text-ink/50 sm:block">⌘ K</kbd>}
            placeholder="Search products..."
            className="max-w-[420px] !rounded-full"
            onPressEnter={(e) => navigate(`/admin/products?q=${encodeURIComponent(e.target.value)}`)}
          />

          <div className="ml-auto flex items-center gap-2">
            <Link to="/admin/orders" aria-label="Orders" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 hover:bg-black/[0.04]">
              <Badge count={orderCount} size="small" color="#F2551D"><Bell className="h-[18px] w-[18px]" /></Badge>
            </Link>
            <span className="mx-1 hidden h-8 w-px bg-black/10 sm:block" />
            <Dropdown
              trigger={['click']}
              menu={{
                items: [
                  { key: 'store', label: 'View storefront', icon: <Store className="h-4 w-4" />, onClick: () => navigate('/') },
                  { key: 'out', label: 'Log out', icon: <LogOut className="h-4 w-4" />, onClick: adminLogout },
                ],
              }}
            >
              <button type="button" className="flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 hover:bg-black/[0.04]">
                <Avatar style={{ background: '#F2551D' }}>{(email || 'A').charAt(0).toUpperCase()}</Avatar>
                <span className="hidden text-left sm:block">
                  <span className="block text-sm font-semibold leading-tight">Admin</span>
                  <span className="block max-w-[150px] truncate text-xs text-ink/50">{email}</span>
                </span>
                <ChevronDown className="h-4 w-4 text-ink/50" />
              </button>
            </Dropdown>
          </div>
        </header>
        <main className="p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  );
}
