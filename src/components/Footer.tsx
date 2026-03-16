import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="font-serif text-2xl tracking-tighter mb-4">BENNET 199x</h2>
          <p className="text-white/60 text-sm max-w-sm">
            Effortlessly blending 90s nostalgia with modern elegance. Designed for the contemporary muse.
          </p>
        </div>
        
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-4">Shop</h3>
          <ul className="flex flex-col gap-3 text-sm text-white/60">
            <li><Link to="/shop" className="hover:text-white transition-colors">All Products</Link></li>
            <li><Link to="/shop?category=Dresses" className="hover:text-white transition-colors">Dresses</Link></li>
            <li><Link to="/shop?category=Outerwear" className="hover:text-white transition-colors">Outerwear</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest mb-4">Support</h3>
          <ul className="flex flex-col gap-3 text-sm text-white/60">
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-white/40">
        <p>&copy; {new Date().getFullYear()} Bennet 199x. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Instagram</a>
          <a href="#" className="hover:text-white">TikTok</a>
          <a href="#" className="hover:text-white">Pinterest</a>
        </div>
      </div>
    </footer>
  );
}
