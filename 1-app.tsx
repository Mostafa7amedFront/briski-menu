import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import logo from './logo.jpg';
import { CATEGORIES, DELIVERY_FEE, Item, RESTAURANT } from './menu.config';
import { n } from './format';
import { Home, CategoryScreen, CartScreen, CheckoutScreen, ConfirmScreen } from './screens';

/* ---------- السلة ---------- */
const ALL: Item[] = CATEGORIES.flatMap((c) => c.items);

type CartCtx = {
  qty: Record<string, number>;
  lines: (Item & { q: number })[];
  count: number;
  subtotal: number;
  delivery: number;
  total: number;
  change: (id: string, d: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartCtx>(null!);
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [qty, setQty] = useState<Record<string, number>>(() => {
    try {
      return JSON.parse(localStorage.getItem('briski-cart') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('briski-cart', JSON.stringify(qty));
    } catch {
      /* ignore */
    }
  }, [qty]);

  const value = useMemo<CartCtx>(() => {
    const lines = ALL.filter((i) => qty[i.id] > 0).map((i) => ({ ...i, q: qty[i.id] }));
    const count = lines.reduce((s, l) => s + l.q, 0);
    const subtotal = lines.reduce((s, l) => s + l.q * l.price, 0);
    const delivery = count ? DELIVERY_FEE : 0;
    return {
      qty,
      lines,
      count,
      subtotal,
      delivery,
      total: subtotal + delivery,
      change: (id, d) =>
        setQty((c) => {
          const q = Math.max(0, (c[id] || 0) + d);
          const x = { ...c };
          if (q) x[id] = q;
          else delete x[id];
          return x;
        }),
      clear: () => setQty({}),
    };
  }, [qty]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/* ---------- أيقونات ---------- */
const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const CartIcon = () => (
  <svg {...iconProps}>
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="18" cy="20" r="1.5" />
    <path d="M2 3h3l2.6 11.5a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6" />
  </svg>
);

export const BackIcon = () => (
  <svg {...iconProps}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const CheckIcon = () => (
  <svg {...iconProps} width={40} height={40}>
    <path d="M5 13l4 4L19 7" />
  </svg>
);

export const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </svg>
);

/* ---------- الهيدر ---------- */
export function Header({ title, back }: { title?: string; back?: string }) {
  const { count } = useCart();
  const nav = useNavigate();
  return (
    <header className="hd">
      <div className="hd-top">
        {back ? (
          <button type="button" className="hd-back" onClick={() => nav(back)}>
            <BackIcon /> رجوع
          </button>
        ) : (
          <span className="hd-sp" />
        )}
        {title ? <h1 className="hd-title">{title}</h1> : <img className="hd-logo" src={logo} alt={RESTAURANT.name} />}
        <Link to="/cart" className="hd-ic" aria-label="السلة">
          <CartIcon />
          {count > 0 && <span className="badge">{n(count)}</span>}
        </Link>
      </div>
      {!title && (
        <div className="chips">
          <span>{RESTAURANT.address}</span>
          <span>{RESTAURANT.hours}</span>
        </div>
      )}
    </header>
  );
}

/* ---------- عنصر المنيو ---------- */
export function Qty({ id }: { id: string }) {
  const { qty, change } = useCart();
  const q = qty[id] || 0;
  if (!q)
    return (
      <button type="button" className="add" aria-label="ضيف" onClick={() => change(id, 1)}>
        +
      </button>
    );
  return (
    <div className="qty">
      <button type="button" aria-label="زوّد" onClick={() => change(id, 1)}>
        +
      </button>
      <span>{n(q)}</span>
      <button type="button" aria-label="قلّل" onClick={() => change(id, -1)}>
        −
      </button>
    </div>
  );
}

export function ItemRow({ item, price }: { item: Item; price?: number }) {
  return (
    <div className="it">
      {item.image ? (
        <img className="th" src={item.image} alt={item.name} loading="lazy" />
      ) : (
        <div className="th th0">
          <img src={logo} alt="" />
        </div>
      )}
      <div className="nm">
        <b>{item.name}</b>
        {item.desc && <small>{item.desc}</small>}
        <span className="pr">{egpLabel(price ?? item.price)}</span>
      </div>
      <Qty id={item.id} />
    </div>
  );
}

import { egp as egpLabel } from './format';

/* ---------- شريط السلة ---------- */
export function CartBar() {
  const { count, subtotal } = useCart();
  const nav = useNavigate();
  return (
    <button type="button" className="bar" disabled={!count} onClick={() => nav('/cart')}>
      <span>عرض السلة</span>
      <b>{count ? `${n(count)} عناصر • ${egpLabel(subtotal)}` : 'السلة فاضية'}</b>
    </button>
  );
}

/* ---------- التطبيق ---------- */
export function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/c/:id" element={<CategoryScreen />} />
        <Route path="/cart" element={<CartScreen />} />
        <Route path="/checkout" element={<CheckoutScreen />} />
        <Route path="/done" element={<ConfirmScreen />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  );
}
