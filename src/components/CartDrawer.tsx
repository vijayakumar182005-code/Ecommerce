import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../store/useCart';
import { useAuth } from '../store/useAuth';
import { Link, useNavigate } from 'react-router-dom';

export function CartDrawer() {
  const { isCartOpen, toggleCart, items, removeItem, updateQuantity, cartTotal } = useCart();
  const { user, toggleAuthModal } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) {
      toggleAuthModal();
      return;
    }
    toggleCart();
    navigate('/checkout');
  };

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 transition-opacity"
        onClick={toggleCart}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-[400px] bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out">
        <div className="flex items-center justify-between p-4 border-b border-black/5">
          <h2 className="text-lg font-serif">Shopping Bag ({items.length})</h2>
          <button onClick={toggleCart} className="p-2 hover:bg-black/5 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-black/50 gap-4">
              <ShoppingBag className="w-12 h-12 opacity-20" />
              <p>Your bag is empty</p>
              <button 
                onClick={toggleCart}
                className="mt-4 px-6 py-2 border border-black text-black hover:bg-black hover:text-white transition-colors text-sm uppercase tracking-widest"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-4">
                <img 
                  src={item.product.images[0]} 
                  alt={item.product.name} 
                  className="w-24 h-32 object-cover bg-black/5"
                />
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-sm font-medium">{item.product.name}</h3>
                      <p className="text-xs text-black/60 mt-1">
                        {item.selectedColor} / {item.selectedSize}
                      </p>
                      {item.customText && (
                        <p className="text-xs text-black/60 mt-1">
                          Text: "{item.customText}" (+₹{item.typingPrice?.toFixed(2)})
                        </p>
                      )}
                    </div>
                    <button 
                      onClick={() => removeItem(item.product.id, item.selectedColor, item.selectedSize, item.customText)}
                      className="text-black/40 hover:text-black"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center border border-black/10">
                      <button 
                        className="p-1 hover:bg-black/5"
                        onClick={() => updateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.customText, item.quantity - 1)}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button 
                        className="p-1 hover:bg-black/5"
                        onClick={() => updateQuantity(item.product.id, item.selectedColor, item.selectedSize, item.customText, item.quantity + 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-medium">₹{((item.product.price + (item.customText ? (item.typingPrice || 0) : 0)) * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-black/5 bg-white">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium uppercase tracking-wider">Subtotal</span>
              <span className="text-lg font-serif">₹{cartTotal().toFixed(2)}</span>
            </div>
            <p className="text-xs text-black/50 mb-4">Shipping and taxes calculated at checkout.</p>
            <button 
              onClick={handleCheckout}
              className="w-full bg-black text-white py-4 text-sm font-medium uppercase tracking-widest hover:bg-black/90 transition-colors"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
