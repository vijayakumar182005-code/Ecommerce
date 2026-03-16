import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../store/useCart';
import { useAuth } from '../store/useAuth';
import { useSettings } from '../store/useSettings';

export function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { shippingPrice } = useSettings();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    pincode: '',
    address: '',
    landmark: '',
    city: '',
    state: '',
    instructions: '',
    paymentMethod: 'cod'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if cart is empty
  if (items.length === 0 && !isSubmitting) {
    navigate('/shop');
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert('Order placed successfully! Thank you for shopping with us.');
      clearCart();
      navigate('/');
    }, 1500);
  };

  const total = cartTotal();
  const shipping = total > 15000 ? 0 : shippingPrice;
  const finalTotal = total + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
      <h1 className="text-3xl font-serif mb-8">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Form Section */}
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Contact & Shipping Info */}
            <section>
              <h2 className="text-xl font-serif mb-4 pb-2 border-b border-black/10">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-black/20 p-3 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Mobile Number</label>
                  <input 
                    type="tel" 
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    required
                    className="w-full border border-black/20 p-3 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Pincode</label>
                  <input 
                    type="text" 
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    required
                    className="w-full border border-black/20 p-3 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Address (House No, Building, Street, Area)</label>
                  <textarea 
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full border border-black/20 p-3 text-sm focus:outline-none focus:border-black transition-colors resize-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Landmark</label>
                  <input 
                    type="text" 
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    className="w-full border border-black/20 p-3 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-2">City</label>
                  <input 
                    type="text" 
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full border border-black/20 p-3 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-2">State</label>
                  <input 
                    type="text" 
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    className="w-full border border-black/20 p-3 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Delivery Instructions (Optional)</label>
                  <textarea 
                    name="instructions"
                    value={formData.instructions}
                    onChange={handleChange}
                    rows={2}
                    placeholder="E.g., Leave at the front door, call before delivery"
                    className="w-full border border-black/20 p-3 text-sm focus:outline-none focus:border-black transition-colors resize-none"
                  />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section>
              <h2 className="text-xl font-serif mb-4 pb-2 border-b border-black/10">Payment Method</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 border border-black/20 cursor-pointer hover:bg-black/5 transition-colors">
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="gpay"
                    checked={formData.paymentMethod === 'gpay'}
                    onChange={handleChange}
                    className="w-4 h-4 text-black focus:ring-black accent-black"
                  />
                  <span className="text-sm font-medium">Google Pay (GPay)</span>
                </label>
                
                <label className="flex items-center gap-3 p-4 border border-black/20 cursor-pointer hover:bg-black/5 transition-colors">
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="phonepe"
                    checked={formData.paymentMethod === 'phonepe'}
                    onChange={handleChange}
                    className="w-4 h-4 text-black focus:ring-black accent-black"
                  />
                  <span className="text-sm font-medium">PhonePe</span>
                </label>

                <label className="flex items-center gap-3 p-4 border border-black/20 cursor-pointer hover:bg-black/5 transition-colors">
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                    className="w-4 h-4 text-black focus:ring-black accent-black"
                  />
                  <span className="text-sm font-medium">Cash on Delivery (COD)</span>
                </label>
              </div>
            </section>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black text-white py-4 text-sm font-medium uppercase tracking-widest hover:bg-black/90 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Processing...' : `Place Order • ₹${finalTotal.toFixed(2)}`}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:w-[400px]">
          <div className="bg-black/5 p-6 sticky top-24">
            <h2 className="text-xl font-serif mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}-${item.customText || ''}`} className="flex gap-4">
                  <div className="w-16 h-20 bg-white relative">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 text-sm">
                    <h3 className="font-medium">{item.product.name}</h3>
                    <p className="text-black/60 text-xs mt-1">{item.selectedColor} / {item.selectedSize}</p>
                    {item.customText && (
                      <p className="text-black/60 text-xs mt-1">
                        Text: "{item.customText}" (+₹{item.typingPrice?.toFixed(2)})
                      </p>
                    )}
                  </div>
                  <div className="text-sm font-medium">
                    ₹{((item.product.price + (item.customText ? (item.typingPrice || 0) : 0)) * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-black/10 pt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-black/60">Subtotal</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-black/60">Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span>
              </div>
              <div className="border-t border-black/10 pt-3 flex justify-between font-medium text-lg">
                <span>Total</span>
                <span>₹{finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
