// src/App.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import TopNav from './components/TopNav';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import useCart from './hooks/useCart';
import Toast from './components/Toast';
import LoginMock from './components/LoginMock';

import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutMock from './pages/CheckoutMock';
import About from './pages/About';
import Contact from './pages/Contact';
import CheckoutPage from './pages/Checkoutpage';
import OrdersPage from './pages/OrdersPage';

export default function App() {
  // hook provides cart helpers
  const { cart, add, updateQty, remove, clear } = useCart();

  // UI state
  const [quickProduct, setQuickProduct] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);

  // auth mock state
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState(null); // { email }

  // single add handler
  function handleAdd(p) {
    add(p);
    setDrawerOpen(true);
    setToast('Added to cart');
  }

  // updated: when user clicks checkout in cart we treat it as a simple cashout for the demo
  function handleCheckout() {
    // call the centralized order completion so cart quick-checkout also creates an order
    handleOrderComplete();
  }

  // called after a real order from CheckoutPage or CheckoutMock
  // orders are saved to localStorage under "orders_v1"
  function handleOrderComplete(orderFromCheckout) {
    // if checkout didn't supply an order shape, build one from cart
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shippingCost = subtotal > 3000 || subtotal === 0 ? 0 : 199;
    const tax = +(subtotal * 0.12).toFixed(2);
    const total = +(subtotal + shippingCost + tax).toFixed(2);

    const orderObj =
      orderFromCheckout ||
      ( {
        id: `ORD-${Date.now().toString(36).toUpperCase().slice(-8)}`,
        createdAt: new Date().toISOString(),
        items: cart,
        shipping: {}, // CheckoutMock should pass real shipping
        payment: { brand: 'card', last4: '' },
        totals: { subtotal, shipping: shippingCost, tax, total }
      } );

    try {
      const history = JSON.parse(localStorage.getItem('orders_v1') || '[]');
      history.unshift(orderObj);
      localStorage.setItem('orders_v1', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save order to localStorage', e);
    }

    // clear cart and UI
    clear();
    setDrawerOpen(false);
    setToast('Order placed');

    // robust redirect (works even if Router context isn't present)
    window.location.assign('/orders');
  }

  // handle mock login submit
  function handleMockSubmit(data) {
    // data: { email, password } for the mock
    setUser({ email: data.email });
    setToast(`Signed in as ${data.email}`);
    setLoginOpen(false);
  }

  function handleLogout() {
    setUser(null);
    setToast('Signed out');
  }

  return (
    <>
      <TopNav
        cartCount={cart.reduce((s, i) => s + (i.qty || 0), 0)}
        onOpenCart={() => setDrawerOpen(true)}
        onSearch={setSearch}
        onOpenLogin={() => setLoginOpen(true)}
        isLoggedIn={!!user}
        onLogout={handleLogout}
      />

      <Routes>
        <Route path="/" element={<Home onQuickView={(p) => setQuickProduct(p)} onAdd={handleAdd} />} />
        <Route path="/shop" element={<Shop onQuickView={(p) => setQuickProduct(p)} onAdd={handleAdd} searchQuery={search} />} />
        <Route path="/product/:id" element={<ProductPage onAdd={handleAdd} onQuickView={(p) => setQuickProduct(p)} />} />
        <Route path="/cart" element={<CartPage cart={cart} onUpdateQty={updateQty} onRemove={remove} onCheckout={handleCheckout} />} />
        <Route path="/checkout" element={<CheckoutMock onComplete={handleOrderComplete} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/checkout/real" element={<CheckoutPage cart={cart} onPlaceOrder={handleOrderComplete} onClearCart={clear} />} />
        <Route path="/orders" element={<OrdersPage />} />
      </Routes>

      <Footer />

      {quickProduct && (
        <ProductModal
          product={quickProduct}
          onClose={() => setQuickProduct(null)}
          onAdd={(p) => { handleAdd(p); setQuickProduct(null); }}
        />
      )}

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <CartDrawer
        open={drawerOpen}
        cart={cart}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={updateQty}
        onRemove={remove}
        onCheckout={() => { handleCheckout(); }}
      />

      {/* Login mock modal (simple mock UI) */}
      <LoginMock open={loginOpen} onClose={() => setLoginOpen(false)} onSubmit={handleMockSubmit} />
    </>
  );
}
