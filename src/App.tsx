/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { Checkout } from './pages/Checkout';
import { Admin } from './pages/Admin';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white text-black font-sans selection:bg-black selection:text-white">
        <Header />
        <CartDrawer />
        <AuthModal />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/about" element={
              <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
                <h1 className="font-serif text-4xl mb-6">About Bennet 199x</h1>
                <p className="max-w-xl text-black/70 leading-relaxed">
                  Founded on the principles of minimalist design and 90s nostalgia, Bennet 199x creates pieces that transcend seasons. We believe in the power of a perfectly tailored silhouette and the enduring appeal of simplicity.
                </p>
              </div>
            } />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
