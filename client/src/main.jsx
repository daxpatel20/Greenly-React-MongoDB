import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { api } from './api';
import { PRODUCTS, CATEGORIES, COUPONS, DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from './products';
import './style.css';

const money = (value) => `₹${Number(value).toLocaleString('en-IN')}`;
const priceOf = (product) => product.deal ? Math.round(product.price * (1 - product.deal / 100)) : product.price;

function Modal({ title, onClose, children, wide = false }) {
  return <div className="modal-shell" role="dialog" aria-modal="true">
    <button className="modal-backdrop" onClick={onClose} aria-label="Close modal" />
    <section className={`modal-card ${wide ? 'modal-wide' : ''}`}>
      <div className="modal-head"><h2>{title}</h2><button className="close-btn" onClick={onClose}>×</button></div>
      <div className="modal-body">{children}</div>
    </section>
  </div>;
}

function EmptyState({ icon, title, text }) {
  return <div className="empty-state"><span>{icon}</span><h3>{title}</h3><p>{text}</p></div>;
}

function AuthForm({ onDone }) {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault(); setError(''); setBusy(true);
    try { onDone(await api(`/auth/${mode}`, { method: 'POST', body: JSON.stringify(form) })); }
    catch (err) { setError(err.message); }
    finally { setBusy(false); }
  };
  return <>
    <div className="auth-tabs"><button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Login</button><button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Create account</button></div>
    <form className="form-stack" onSubmit={submit}>
      {mode === 'signup' && <><label>Full name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" /></label><label>Phone number<input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="10-digit mobile number" /></label></>}
      <label>Email address<input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="name@gmail.com" /></label>
      <label>Password<input type="password" required minLength="6" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Minimum 6 characters" /></label>
      {error && <p className="form-error">{error}</p>}
      <button className="primary-btn block" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Login to Greenly' : 'Create my account'}</button>
    </form>
  </>;
}

function TestimonialForm({ user, onSaved, onLogin }) {
  const [form, setForm] = useState({ role: 'Greenly Customer', rating: 5, message: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!user) return <div className="testimonial-login"><span>🔒</span><h3>Login to share your experience</h3><p>Your testimonial will be stored securely in MongoDB.</p><button className="primary-btn" onClick={onLogin}>Login now</button></div>;

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const data = await api('/testimonials', { method: 'POST', body: JSON.stringify(form) });
      onSaved(data.testimonial);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return <form className="form-stack testimonial-form" onSubmit={submit}>
    <div className="testimonial-author-preview"><div className="testimonial-avatar">{user.name.charAt(0).toUpperCase()}</div><div><b>{user.name}</b><span>{user.email}</span></div></div>
    <label>Your role or title<input required maxLength="80" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} placeholder="Example: Regular Customer" /></label>
    <label>Rating<select value={form.rating} onChange={e => setForm({ ...form, rating: Number(e.target.value) })}><option value="5">★★★★★ Excellent</option><option value="4">★★★★☆ Very good</option><option value="3">★★★☆☆ Good</option><option value="2">★★☆☆☆ Fair</option><option value="1">★☆☆☆☆ Poor</option></select></label>
    <label>Your testimonial<textarea required minLength="10" maxLength="400" rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell others about product quality, delivery, or your shopping experience." /></label>
    <small className="character-count">{form.message.length}/400 characters</small>
    {error && <p className="form-error">{error}</p>}
    <button className="primary-btn block" disabled={busy}>{busy ? 'Saving…' : 'Submit testimonial'}</button>
  </form>;
}

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('popular');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');
  const [coupon, setCoupon] = useState('');
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [testimonials, setTestimonials] = useState([]);
  const [pendingProductId, setPendingProductId] = useState(null);
  const [pendingWishlistId, setPendingWishlistId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(8);

  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2600); };
  useEffect(() => {
    Promise.all([api('/auth/me'), api('/testimonials')]).then(([accountData, testimonialData]) => {
      setUser(accountData.user); setCart(accountData.cart || []); setWishlist(accountData.wishlist || []); setAddresses(accountData.addresses || []); setOrders(accountData.orders || []);
      setTestimonials(testimonialData.testimonials || []);
    }).finally(() => setLoading(false));
  }, []);

  const saveCart = async (next) => { setCart(next); if (user) await api('/account/cart', { method: 'PUT', body: JSON.stringify({ cart: next }) }); };
  const saveWishlist = async (next) => { setWishlist(next); if (user) await api('/account/wishlist', { method: 'PUT', body: JSON.stringify({ wishlist: next }) }); };
  const addCart = async (id) => {
    if (!user) {
      setPendingProductId(id);
      setModal('auth');
      notify('Please login first to add fresh products');
      return;
    }
    const item = cart.find(row => row.productId === id);
    const next = item ? cart.map(row => row.productId === id ? { ...row, qty: row.qty + 1 } : row) : [...cart, { productId: id, qty: 1 }];
    try {
      await saveCart(next);
      notify('Added to your basket');
    } catch (error) {
      notify(error.message);
    }
  };
  const changeQty = (id, change) => saveCart(cart.map(row => row.productId === id ? { ...row, qty: row.qty + change } : row).filter(row => row.qty > 0));
  const toggleWish = async (id) => {
    if (!user) {
      setPendingWishlistId(id);
      setModal('auth');
      notify('Please login first to save favourites');
      return;
    }
    const has = wishlist.includes(id);
    const next = has ? wishlist.filter(item => item !== id) : [...wishlist, id];
    try {
      await saveWishlist(next);
      notify(has ? 'Removed from favourites' : 'Added to favourites');
    } catch (error) {
      notify(error.message);
    }
  };

  const visible = useMemo(() => {
    const searched = PRODUCTS.filter(product => {
      const matchText = `${product.name} ${product.desc} ${product.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase());
      const matchFilter = filter === 'all' || (filter === 'organic' ? product.organic : filter === 'deal' ? product.deal > 0 : ['leafy', 'exotic', 'citrus'].includes(filter) ? product.subcat === filter : product.category === filter);
      return matchText && matchFilter;
    });
    return searched.sort((a, b) => sort === 'price-low' ? priceOf(a) - priceOf(b) : sort === 'price-high' ? priceOf(b) - priceOf(a) : sort === 'rating' ? b.rating - a.rating : b.reviews - a.reviews);
  }, [filter, query, sort]);

  useEffect(() => { setVisibleCount(8); }, [filter, query, sort]);

  const displayedProducts = filter === 'all' ? visible.slice(0, visibleCount) : visible;
  const canShowMore = filter === 'all' && visibleCount < visible.length;

  const detailedCart = cart.map(row => ({ ...row, product: PRODUCTS.find(product => product.id === row.productId) })).filter(row => row.product);
  const subtotal = detailedCart.reduce((sum, row) => sum + priceOf(row.product) * row.qty, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const discount = coupon && COUPONS[coupon] ? Math.min(subtotal, COUPONS[coupon].type === 'percent' ? Math.round(subtotal * COUPONS[coupon].value / 100) : COUPONS[coupon].value) : 0;
  const total = subtotal + delivery - discount;
  const cartCount = cart.reduce((sum, row) => sum + row.qty, 0);

  const loginDone = async (data) => {
    setUser(data.user);
    let nextCart = data.cart || [];
    let nextWishlist = data.wishlist || [];
    const shouldAddCart = pendingProductId;
    const shouldAddFavourite = pendingWishlistId;
    setAddresses(data.addresses || []);
    setOrders(data.orders || []);

    if (shouldAddCart) {
      const found = nextCart.find(row => row.productId === shouldAddCart);
      nextCart = found
        ? nextCart.map(row => row.productId === shouldAddCart ? { ...row, qty: row.qty + 1 } : row)
        : [...nextCart, { productId: shouldAddCart, qty: 1 }];
      try { await api('/account/cart', { method: 'PUT', body: JSON.stringify({ cart: nextCart }) }); } catch (error) { notify(error.message); }
    }

    if (shouldAddFavourite && !nextWishlist.includes(shouldAddFavourite)) {
      nextWishlist = [...nextWishlist, shouldAddFavourite];
      try { await api('/account/wishlist', { method: 'PUT', body: JSON.stringify({ wishlist: nextWishlist }) }); } catch (error) { notify(error.message); }
    }

    setPendingProductId(null);
    setPendingWishlistId(null);
    setCart(nextCart);
    setWishlist(nextWishlist);
    setModal(null);
    if (shouldAddCart) notify(`Welcome, ${data.user.name}! Product added to basket.`);
    else if (shouldAddFavourite) notify(`Welcome, ${data.user.name}! Added to favourites.`);
    else notify(`Welcome, ${data.user.name}`);
  };
  const logout = async () => { await api('/auth/logout', { method: 'POST' }); setUser(null); setCart([]); setWishlist([]); setAddresses([]); setOrders([]); setModal(null); notify('Logged out successfully'); };
  const openFilter = (name) => { setFilter(name); setMenuOpen(false); document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' }); };

  if (loading) return <div className="loading-screen"><div className="loader-logo">🥬</div><h2>Greenly Market</h2><p>Loading fresh produce…</p></div>;

  return <div className="app">
    {toast && <div className="toast">✓ {toast}</div>}
    <div className="announcement">Fresh from local farms • Free delivery above ₹500 • Secure MongoDB account</div>
    <header className="header">
      <div className="header-wrap">
        <a className="brand" href="#home"><span className="brand-icon">G</span><span><b>Greenly</b><small>FRESH MARKET</small></span></a>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav className={menuOpen ? 'nav open' : 'nav'}><a href="#home">Home</a><button onClick={() => openFilter('all')}>Shop</button><button onClick={() => openFilter('fruit')}>Fruits</button><button onClick={() => openFilter('vegetable')}>Vegetables</button><a href="#testimonials">Reviews</a><a href="#creators">Creators</a><a href="#about">About</a></nav>
        <div className="search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} onFocus={() => document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' })} placeholder="Search fresh produce" /></div>
        <div className="header-actions">
          <button title="Cart" onClick={() => setModal('cart')}>🛒{cartCount > 0 && <i>{cartCount}</i>}</button>
          <button title="Favourites" onClick={() => user ? setModal('wishlist') : setModal('auth')}>♡{wishlist.length > 0 && <i>{wishlist.length}</i>}</button>
          <button className={user ? 'user-avatar-button' : ''} title={user ? user.name : 'Login / Create account'} onClick={() => setModal(user ? 'account' : 'auth')}>{user ? <span>{user.name.charAt(0).toUpperCase()}</span> : '♙'}</button>
        </div>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-content"><span className="eyebrow">Fresh from farms • Made for your family</span><h1>Nature's best,<br /><em>delivered fresh.</em></h1><p>Shop colourful fruits and farm-fresh vegetables with a clean, simple experience. Login once, fill your basket, and enjoy freshness at your doorstep.</p><div className="hero-buttons"><button className="primary-btn" onClick={() => openFilter('all')}>Explore fresh market</button><a href="#about" className="secondary-link">Why Greenly →</a></div><div className="trust-row"><div><strong>50+</strong><span>Fresh products</span></div><div><strong>24 hrs</strong><span>Farm to doorstep</span></div><div><strong>4.8/5</strong><span>Customer rating</span></div></div></div>
        <div className="hero-visual"><div className="visual-glow"></div><div className="produce-bowl">🧺<span>🍎</span><span>🥬</span><span>🥕</span><span>🍊</span></div><div className="floating-card"><b>100% Fresh</b><span>Picked with care, delivered with love</span></div></div>
      </section>

      <section className="benefits"><div>🚚 <span><b>Fast delivery</b><small>Same-day slots available</small></span></div><div>🌱 <span><b>Farm sourced</b><small>Direct from trusted growers</small></span></div><div>↩ <span><b>Easy replacement</b><small>Quality issue? We help quickly</small></span></div><div>🔒 <span><b>Secure checkout</b><small>Cash, card, and UPI</small></span></div></section>

      <section className="section categories"><div className="section-heading"><div><span className="eyebrow">Shop smarter</span><h2>Browse by category</h2></div><p>Everything you need for a healthier kitchen.</p></div><div className="category-grid">{CATEGORIES.map(category => <button key={category.key} className={filter === category.key ? 'category active' : 'category'} onClick={() => openFilter(category.key)}><span>{category.icon}</span><div><h3>{category.label}</h3><p>{category.desc}</p></div><b>→</b></button>)}</div></section>

      <section className="section shop" id="shop"><div className="section-heading"><div><span className="eyebrow">Our fresh collection</span><h2>Pick your favourites</h2></div><p>{visible.length} products available</p></div><div className="shop-tools"><div className="chips">{[['all','All'],['fruit','Fruits'],['vegetable','Vegetables'],['organic','Organic'],['deal','Deals']].map(([key,label]) => <button key={key} className={filter === key ? 'active' : ''} onClick={() => setFilter(key)}>{label}</button>)}</div><select value={sort} onChange={e => setSort(e.target.value)}><option value="popular">Most popular</option><option value="rating">Top rated</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></div>
        {visible.length ? <><div className="product-grid">{displayedProducts.map(product => <article className="product-card" key={product.id}><div className="product-image"><span className="product-emoji">{product.icon}</span>{product.deal > 0 && <b className="sale">-{product.deal}%</b>}<button className={wishlist.includes(product.id) ? 'heart active' : 'heart'} onClick={() => toggleWish(product.id)}>♥</button></div><div className="product-info"><div className="product-meta"><span>{product.organic ? 'Organic' : 'Farm fresh'}</span><small>★ {product.rating} ({product.reviews})</small></div><h3>{product.name}</h3><p>{product.desc}</p><div className="price-row"><div><strong>{money(priceOf(product))}</strong><span> / {product.unit}</span>{product.deal > 0 && <del>{money(product.price)}</del>}</div><button onClick={() => addCart(product.id)}>Add</button></div></div></article>)}</div>{canShowMore && <div className="show-more-wrap"><button className="show-more-btn" onClick={() => setVisibleCount(count => count + 8)}>Show More <span>↓</span></button><small>Showing {displayedProducts.length} of {visible.length} products</small></div>}</> : <EmptyState icon="🔎" title="No products found" text="Try another search or category." />}
      </section>


      <section className="section testimonials" id="testimonials">
        <div className="section-heading"><div><span className="eyebrow">Loved by fresh-food shoppers</span><h2>What our customers say</h2></div><div className="testimonial-heading-action"><p>Real experiences saved and loaded from MongoDB.</p><button className="outline-btn" onClick={() => setModal('testimonial')}>Write a testimonial</button></div></div>
        <div className="testimonial-summary"><div><strong>4.9</strong><span>★★★★★</span><small>Average customer rating</small></div><p>Customers choose Greenly for dependable freshness, fast delivery, and a simple shopping experience.</p></div>
        <div className="testimonial-grid">{testimonials.map(item => <article className="testimonial-card" key={item._id}><div className="quote-mark">“</div><div className="testimonial-stars">{'★'.repeat(item.rating)}<span>{'★'.repeat(5 - item.rating)}</span></div><p>{item.message}</p><div className="testimonial-person"><div className="testimonial-avatar">{item.name.charAt(0).toUpperCase()}</div><div><b>{item.name}</b><small>{item.role}</small></div><em>Verified</em></div></article>)}</div>
      </section>

      <section className="creators-section" id="creators">
        <div className="creators-heading">
          <span className="eyebrow">From our class</span>
          <h2>Meet the Creators</h2>
          <p>Div B — the students behind this project and what each of us sold</p>
        </div>
        <div className="creators-grid">
          <article className="creator-card">
            <img src="/creators-img/dax.png" alt="Dax Patel" />
            <h3>Dax Patel</h3>
            <p>Div: B <span></span> Roll No. 100</p>
          </article>
          <article className="creator-card">
            <img src="/creators-img/vaishvi.png" alt="Vaishvi Patel" />
            <h3>Vaishvi Patel</h3>
            <p>Div: B <span></span> Roll No. 134</p>
          </article>
          <article className="creator-card">
            <img src="/creators-img/niyati.png" alt="Niyati Patel" />
            <h3>Niyati Patel</h3>
            <p>Div: B <span></span> Roll No. 119</p>
          </article>
        </div>
      </section>

      <section className="about" id="about"><div className="about-card"><span className="eyebrow">Why Greenly</span><h2>Good food starts with better sourcing.</h2><p>Our catalog is designed around freshness, useful product details, simple ordering, and secure account data stored in MongoDB instead of browser local storage.</p><div className="about-points"><div><b>01</b><span><strong>Picked closer to delivery</strong><small>Less waiting means better texture and taste.</small></span></div><div><b>02</b><span><strong>Transparent pricing</strong><small>Clear product units, discounts, and totals.</small></span></div><div><b>03</b><span><strong>Saved securely</strong><small>Your cart, wishlist, addresses, and orders stay in MongoDB.</small></span></div></div></div><div className="about-art">🌿<span>🥬</span><span>🍅</span><span>🥕</span></div></section>
    </main>

    <footer><div><a className="brand footer-brand" href="#home"><span className="brand-icon">G</span><span><b>Greenly</b><small>FRESH MARKET</small></span></a><p>Fresh produce shopping powered by React, Express, and MongoDB.</p></div><div><h4>Explore</h4><a href="#home">Home</a><a href="#shop">Shop</a><a href="#testimonials">Reviews</a><a href="#creators">Creators</a><a href="#about">About</a></div><div><h4>Customer care</h4><span>Same-day delivery</span><span>Easy replacement</span><span>Secure payments</span></div><div><h4>Contact</h4><span>support@greenly.test</span><span>Mon–Sat, 8 AM–8 PM</span></div></footer>

    {modal === 'auth' && <Modal title="Welcome to Greenly" onClose={() => setModal(null)}><AuthForm onDone={loginDone} /></Modal>}
    {modal === 'testimonial' && <Modal title="Share your experience" onClose={() => setModal(null)}><TestimonialForm user={user} onLogin={() => setModal('auth')} onSaved={(testimonial) => { setTestimonials(current => [testimonial, ...current]); setModal(null); notify('Thank you! Your testimonial was added.'); }} /></Modal>}
    {modal === 'wishlist' && <Modal title="Your wishlist" onClose={() => setModal(null)} wide>{wishlist.length ? <div className="mini-grid">{wishlist.map(id => PRODUCTS.find(product => product.id === id)).filter(Boolean).map(product => <div className="mini-product" key={product.id}><span>{product.icon}</span><div><h4>{product.name}</h4><p>{money(priceOf(product))} / {product.unit}</p></div><button onClick={() => addCart(product.id)}>Add</button><button className="remove" onClick={() => toggleWish(product.id)}>×</button></div>)}</div> : <EmptyState icon="♡" title="Your wishlist is empty" text="Save products you like and find them here." />}</Modal>}
    {modal === 'cart' && <Modal title={`Your basket (${cartCount})`} onClose={() => setModal(null)} wide>{detailedCart.length ? <><div className="cart-list">{detailedCart.map(row => <div className="cart-item" key={row.productId}><span>{row.product.icon}</span><div><h4>{row.product.name}</h4><p>{money(priceOf(row.product))} / {row.product.unit}</p></div><div className="qty"><button onClick={() => changeQty(row.productId, -1)}>−</button><b>{row.qty}</b><button onClick={() => changeQty(row.productId, 1)}>+</button></div><strong>{money(priceOf(row.product) * row.qty)}</strong></div>)}</div><div className="cart-summary"><label>Coupon code<div className="coupon"><input value={coupon} onChange={e => setCoupon(e.target.value.trim().toUpperCase())} placeholder="Try FRESH10" /><button>Apply</button></div></label><div className="totals"><p><span>Subtotal</span><b>{money(subtotal)}</b></p><p><span>Delivery</span><b>{delivery ? money(delivery) : 'Free'}</b></p><p><span>Discount</span><b>-{money(discount)}</b></p><p className="grand"><span>Total</span><b>{money(total)}</b></p></div><button className="primary-btn block" onClick={() => setModal(user ? 'checkout' : 'auth')}>{user ? 'Continue to checkout' : 'Login to checkout'}</button></div></> : <EmptyState icon="🛒" title="Your basket is empty" text="Add fresh products to start your order." />}</Modal>}
    {modal === 'account' && <Modal title="My account" onClose={() => setModal(null)}><div className="account-panel"><div className="avatar">{user?.name?.charAt(0).toUpperCase()}</div><h3>{user?.name}</h3><p>{user?.email}</p><div className="account-stats"><div><b>{orders.length}</b><span>Orders</span></div><div><b>{wishlist.length}</b><span>Wishlist</span></div><div><b>{addresses.length}</b><span>Addresses</span></div></div><button className="outline-btn block" onClick={() => setModal('orders')}>View order history</button><button className="danger-btn block" onClick={logout}>Logout</button></div></Modal>}
    {modal === 'orders' && <Modal title="Order history" onClose={() => setModal('account')} wide>{orders.length ? <div className="orders">{orders.map(order => <article key={order._id || order.orderNumber}><div><b>{order.orderNumber}</b><span>{new Date(order.createdAt || Date.now()).toLocaleDateString('en-IN')}</span></div><p>{order.items?.length || 0} items • {order.status}</p><strong>{money(order.total)}</strong></article>)}</div> : <EmptyState icon="📦" title="No orders yet" text="Your completed orders will appear here." />}</Modal>}
    {modal === 'checkout' && <Checkout user={user} detailedCart={detailedCart} subtotal={subtotal} delivery={delivery} discount={discount} total={total} addresses={addresses} setAddresses={setAddresses} setOrders={setOrders} setCart={setCart} close={() => setModal(null)} notify={notify} />}
  </div>;
}

function Checkout({ detailedCart, subtotal, delivery, discount, total, addresses, setAddresses, setOrders, setCart, close, notify }) {
  const [selected, setSelected] = useState(addresses[0]?._id || 'new');
  const [payment, setPayment] = useState('cod');
  const [form, setForm] = useState({ name: '', phone: '', line: '', city: '', state: '', pin: '' });
  const [busy, setBusy] = useState(false);
  const placeOrder = async (event) => {
    event.preventDefault(); setBusy(true);
    try {
      let address = addresses.find(item => item._id === selected);
      if (!address) { const data = await api('/account/addresses', { method: 'POST', body: JSON.stringify(form) }); setAddresses(data.addresses); address = data.addresses[data.addresses.length - 1]; }
      const payload = { items: detailedCart.map(row => ({ productId: row.productId, name: row.product.name, icon: row.product.icon, price: priceOf(row.product), qty: row.qty })), address, payment, subtotal, delivery, discount, total };
      const result = await api('/account/orders', { method: 'POST', body: JSON.stringify(payload) });
      setOrders(result.orders); setCart([]); close(); notify(`Order ${result.order.orderNumber} placed successfully`);
    } catch (error) { notify(error.message); }
    finally { setBusy(false); }
  };
  return <Modal title="Secure checkout" onClose={close} wide><form className="checkout" onSubmit={placeOrder}><section><h3>Delivery address</h3>{addresses.map(address => <label className="address-option" key={address._id}><input type="radio" name="address" checked={selected === address._id} onChange={() => setSelected(address._id)} /><span><b>{address.name}</b><small>{address.line}, {address.city}, {address.state} - {address.pin}</small><small>{address.phone}</small></span></label>)}<label className="address-option"><input type="radio" name="address" checked={selected === 'new'} onChange={() => setSelected('new')} /><span><b>Add a new address</b><small>Save it securely to your account</small></span></label>{selected === 'new' && <div className="address-form">{[['name','Full name'],['phone','Phone'],['line','Address line'],['city','City'],['state','State'],['pin','PIN code']].map(([key,label]) => <label key={key}>{label}<input required value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} /></label>)}</div>}</section><section><h3>Payment method</h3>{[['cod','Cash on delivery'],['upi','UPI payment'],['card','Credit / debit card']].map(([key,label]) => <label className="payment-option" key={key}><input type="radio" name="payment" checked={payment === key} onChange={() => setPayment(key)} /><span>{label}</span></label>)}<div className="checkout-total"><p><span>Payable total</span><b>{money(total)}</b></p><small>Your order details will be saved in MongoDB.</small></div><button className="primary-btn block" disabled={busy}>{busy ? 'Placing order…' : `Place order • ${money(total)}`}</button></section></form></Modal>;
}

createRoot(document.getElementById('root')).render(<App />);
