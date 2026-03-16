import { ShoppingBag, Menu, X, Search, User as UserIcon, LogOut } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../store/useCart';
import { useAuth } from '../store/useAuth';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items, toggleCart } = useCart();
  const { user, toggleAuthModal } = useAuth();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const isAdmin = user?.email === 'vijayakumar182005@gmail.com';

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out', error);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="flex items-center justify-between px-4 md:px-8 h-16">
        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 -ml-2 text-black"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
          <Link to="/shop" className="hover:text-black/60 transition-colors">Shop</Link>
          <Link to="/about" className="hover:text-black/60 transition-colors">About</Link>
          {isAdmin && <Link to="/admin" className="hover:text-black/60 transition-colors">Admin</Link>}
        </nav>

        {/* Logo */}
        <Link to="/" className="absolute left-1/2 -translate-x-1/2 font-serif text-2xl tracking-tighter font-medium">
          BENNET 199x
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <Link to="/shop" className="p-2 hidden md:block hover:text-black/60 transition-colors" title="Search">
            <Search className="w-5 h-5" />
          </Link>
          
          {user ? (
            <button 
              onClick={handleLogout}
              className="p-2 hidden md:block hover:text-black/60 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          ) : (
            <button 
              onClick={toggleAuthModal}
              className="p-2 hidden md:block hover:text-black/60 transition-colors"
              title="Sign In"
            >
              <UserIcon className="w-5 h-5" />
            </button>
          )}

          <button
            className="p-2 -mr-2 relative hover:text-black/60 transition-colors"
            onClick={toggleCart}
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-black text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white">
          <div className="flex justify-end p-4">
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex flex-col items-center gap-8 pt-12 text-2xl font-serif">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop</Link>
            <Link to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
            {isAdmin && <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)}>Admin</Link>}
            {user ? (
              <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="text-black/60 hover:text-black">Sign Out</button>
            ) : (
              <button onClick={() => { toggleAuthModal(); setIsMobileMenuOpen(false); }} className="text-black/60 hover:text-black">Sign In</button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
