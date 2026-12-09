import React, { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { CartBar, CheckIcon, Header, ItemRow, PhoneIcon, useCart } from './app';
import { CATEGORIES, HERO, OFFERS, PAYMENTS, RESTAURANT } from './menu.config';
import { egp, n } from './format';
import logo from './logo.jpg';

export function Home() {
  return (
    <>
      <Header />
      <Link to={HERO.to} className="hero">
        <img src={HERO.image} alt="" />
        <div>
          <span className="tag">{HERO.tag}</span>
          <h3>{HERO.title}</h3>
          <p>{HERO.sub}</p>
        </div>
      </Link>

      <h2 className="h2">المنيو</h2>
      <div className="cats">
        {CATEGORIES.map((c) => (
          <Link key={c.id} to={`/c/${c.id}`} className="cat">
            {c.cover ? (
              <img src={c.cover} alt="" loading="lazy" />
            ) : (
              <div className="cat-logo">
                <img src={logo} alt="" />
              </div>
            )}
            <b>{c.label}</b>
            <small>من {egp(Math.min(...c.items.map((i) => i.price)))}</small>
          </Link>
        ))}
      </div>

      <h2 className="h2">العروض والخصومات</h2>
      {OFFERS.map((o) => (
        <Link key={o.id} to={o.to || '/'} className="offer">
          {o.image && <img src={o.image} alt="" loading="lazy" />}
          <div>
            <span className="tag">{o.tag}</span>
            <h4>{o.title}</h4>
            {o.priceNote && <span className="offer-p">{o.priceNote}</span>}
          </div>
        </Link>
      ))}

      <div className="contact">
        <b>اطلب بالتليفون</b>
        <div>
          {RESTAURANT.phones.map((p) => (
            <a key={p} href={`tel:${p}`} dir="ltr">
              <PhoneIcon /> {p}
            </a>
          ))}
        </div>
      </div>
      <CartBar />
    </>
  );
}

export function CategoryScreen() {
  const { id } = useParams();
  const cat = CATEGORIES.find((c) => c.id === id);
  if (!cat) return <Navigate to="/" replace />;
  return (
    <>
      <Header title={cat.label} back="/" />
      <nav className="tabs" aria-label="الأقسام">
        {CATEGORIES.map((c) => (
          <Link key={c.id} to={`/c/${c.id}`} replace className="tab" aria-current={c.id === cat.id ? 'page' : undefined}>
            {c.label}
          </Link>
        ))}
      </nav>
      {cat.note && <div className="note">{cat.note}</div>}
      <div className="list">
        {cat.items.map((i) => (
          <ItemRow key={i.id} item={i} />
        ))}
      </div>
      <CartBar />
    </>
  );
}

export function CartScreen() {
  const { lines, count, subtotal, delivery, total } = useCart();
  const nav = useNavigate();
  return (
    <>
      <Header title="السلة" back="/" />
      {!count ? (
        <div className="empty">
          <p>السلة فاضية لسه</p>
          <Link to="/" className="bar">
            ارجع للمنيو
          </Link>
        </div>
      ) : (
        <>
          <div className="list top">
            {lines.map((l) => (
              <ItemRow key={l.id} item={l} price={l.price * l.q} />
            ))}
          </div>
          <div className="sec">
            <div className="row">
              <span>المجموع</span>
              <span>{egp(subtotal)}</span>
            </div>
            <div className="row">
              <span>رسوم التوصيل</span>
              <span>{egp(delivery)}</span>
            </div>
            <div className="row t">
              <span>الإجمالي</span>
              <span>{egp(total)}</span>
            </div>
          </div>
          <button type="button" className="bar" onClick={() => nav('/checkout')}>
            <span>كمّل للدفع</span>
            <b>{egp(total)}</b>
          </button>
          <Link to="/" className="bar ghost">
            ضيف أصناف تانية
          </Link>
        </>
      )}
    </>
  );
}

export function CheckoutScreen() {
  const { lines, count, subtotal, delivery, total, clear } = useCart();
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', phone: '', address: '', notes: '' });
  const [pay, setPay] = useState<string>(PAYMENTS[0].id);
  const [tried, setTried] = useState(false);
  if (!count) return <Navigate to="/cart" replace />;

  const phone = f.phone.replace(/[\s-]/g, '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  const err = {
    name: f.name.trim().length < 2 ? 'اكتب اسمك' : '',
    phone: /^01[0125]\d{8}$/.test(phone) ? '' : 'اكتب رقم موبايل صحيح من ١١ رقم',
    address: f.address.trim().length < 6 ? 'اكتب العنوان بالتفصيل' : '',
  };
  const ok = !err.name && !err.phone && !err.address;
  const method = PAYMENTS.find((p) => p.id === pay)!;

  const confirm = () => {
    setTried(true);
    if (!ok) return;
    const order = {
      no: 'BR-' + (1000 + Math.floor(Math.random() * 9000)),
      name: f.name.trim(),
      phone,
      address: f.address.trim(),
      notes: f.notes.trim(),
      pay: method.label,
      lines: lines.map((l) => ({ name: l.name, q: l.q, price: l.price })),
      subtotal,
      delivery,
      total,
    };
    sessionStorage.setItem('briski-order', JSON.stringify(order));
    clear();
    nav('/done', { replace: true });
  };

  return (
    <>
      <Header title="إتمام الطلب" back="/cart" />
      <div className="sec first">
        <h3>بيانات التوصيل</h3>
        <label className="fld">
          الاسم
          <input value={f.name} autoComplete="name" onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="اسمك" />
          {tried && err.name && <span className="err">{err.name}</span>}
        </label>
        <label className="fld">
          رقم الموبايل
          <input value={f.phone} inputMode="tel" autoComplete="tel" dir="ltr" onChange={(e) => setF({ ...f, phone: e.target.value })} placeholder="01XXXXXXXXX" />
          {tried && err.phone && <span className="err">{err.phone}</span>}
        </label>
        <label className="fld">
          العنوان
          <textarea rows={3} value={f.address} autoComplete="street-address" onChange={(e) => setF({ ...f, address: e.target.value })} placeholder="الشارع، رقم العمارة، علامة مميزة" />
          {tried && err.address && <span className="err">{err.address}</span>}
        </label>
        <label className="fld last">
          ملاحظات (اختياري)
          <input value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} placeholder="مثلًا: من غير بصل" />
        </label>
      </div>

      <div className="sec" role="radiogroup" aria-label="طريقة الدفع">
        <h3>طريقة الدفع</h3>
        {PAYMENTS.map((p) => (
          <button type="button" role="radio" aria-checked={pay === p.id} key={p.id} className="pay" onClick={() => setPay(p.id)}>
            <i />
            <span>
              {p.label}
              <small>{p.hint}</small>
            </span>
          </button>
        ))}
        {method.wallet && (
          <div className="wallet">
            حوّل على: <b dir="ltr">{method.wallet}</b>
          </div>
        )}
      </div>

      <div className="sec">
        <h3>ملخص الطلب</h3>
        {lines.map((l) => (
          <div className="row" key={l.id}>
            <span>
              {n(l.q)} × {l.name}
            </span>
            <span>{egp(l.q * l.price)}</span>
          </div>
        ))}
        <div className="row sep">
          <span>المجموع</span>
          <span>{egp(subtotal)}</span>
        </div>
        <div className="row">
          <span>رسوم التوصيل</span>
          <span>{egp(delivery)}</span>
        </div>
        <div className="row t">
          <span>الإجمالي</span>
          <span>{egp(total)}</span>
        </div>
      </div>
      {tried && !ok && <div className="err center">كمّل البيانات الناقصة فوق</div>}
      <button type="button" className="bar" onClick={confirm}>
        <span>تأكيد الطلب</span>
        <b>{egp(total)}</b>
      </button>
    </>
  );
}

export function ConfirmScreen() {
  const raw = sessionStorage.getItem('briski-order');
  if (!raw) return <Navigate to="/" replace />;
  const o = JSON.parse(raw);
  return (
    <>
      <Header title="تم الطلب" />
      <div className="ok">
        <div className="ok-c">
          <CheckIcon />
        </div>
        <h2>طلبك اتسجل</h2>
        <p>
          رقم الطلب <b dir="ltr" className="iso">{o.no}</b>
        </p>
        <p>
          هنكلمك على <b dir="ltr" className="iso">{o.phone}</b> لتأكيد الطلب.
        </p>
      </div>
      <div className="sec">
        <h3>طلبك</h3>
        {o.lines.map((l: { name: string; q: number }, i: number) => (
          <div className="row" key={i}>
            <span>
              {n(l.q)} × {l.name}
            </span>
          </div>
        ))}
        <div className="row sep">
          <span>الدفع</span>
          <span>{o.pay}</span>
        </div>
        <div className="row">
          <span>العنوان</span>
          <span className="addr">{o.address}</span>
        </div>
        <div className="row t">
          <span>الإجمالي</span>
          <span>{egp(o.total)}</span>
        </div>
      </div>
      <Link to="/" className="bar">
        اطلب حاجة تانية
      </Link>
      <p className="demo">النسخة دي واجهة تصميم: الطلب بيتسجل على الموبايل بس ومش بيتبعت للمطعم لسه.</p>
    </>
  );
}
