import React, { useState } from 'react';
import { useProducts } from '../store/useProducts';
import { useAuth } from '../store/useAuth';
import { useSettings } from '../store/useSettings';
import { Product } from '../data/products';
import { Trash2, Plus, Edit, Image as ImageIcon, Save } from 'lucide-react';

export function Admin() {
  const { user } = useAuth();
  const isAdmin = user?.email === 'vijayakumar182005@gmail.com';
  const { products, addProduct, removeProduct, updateProduct } = useProducts();
  const { mainImage, setMainImage, shippingPrice, setShippingPrice, typingPrice, setTypingPrice } = useSettings();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [heroImageInput, setHeroImageInput] = useState(mainImage);
  const [shippingPriceInput, setShippingPriceInput] = useState(shippingPrice.toString());
  const [typingPriceInput, setTypingPriceInput] = useState(typingPrice.toString());

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    price: 0,
    images: [''],
    hook: '',
    category: 'Dresses',
    colors: ['Black'],
    sizes: ['S', 'M', 'L'],
    details: {
      material: '',
      fit: '',
      neckline: '',
      closure: '',
      length: ''
    },
    styleNotes: '',
    careInstructions: ['']
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDetailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      details: { ...prev.details, [name]: value } as any
    }));
  };

  const handleArrayChange = (name: keyof Product, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value.split(',').map(s => s.trim()) }));
  };

  const handleImageChange = (index: number, value: string) => {
    const newImages = [...(formData.images || [])];
    newImages[index] = value;
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  const addImageField = () => {
    setFormData(prev => ({ ...prev, images: [...(prev.images || []), ''] }));
  };

  const removeImageField = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images?.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = typeof formData.price === 'string' ? parseFloat(formData.price) || 0 : formData.price;
    
    if (editingId) {
      updateProduct(editingId, { ...formData, price: parsedPrice });
      setEditingId(null);
    } else {
      const newProduct: Product = {
        ...(formData as Product),
        price: parsedPrice || 0,
        id: `p${Date.now()}`
      };
      addProduct(newProduct);
      setIsAdding(false);
    }
    
    // Reset form
    setFormData({
      name: '',
      price: 0,
      images: [''],
      hook: '',
      category: 'Dresses',
      colors: ['Black'],
      sizes: ['S', 'M', 'L'],
      details: { material: '', fit: '', neckline: '', closure: '', length: '' },
      styleNotes: '',
      careInstructions: ['']
    });
  };

  const handleEdit = (product: Product) => {
    setFormData(product);
    setEditingId(product.id);
    setIsAdding(true);
  };

  if (!isAdmin) {
    return (
      <main className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center">
        <h1 className="font-serif text-4xl mb-4">Access Denied</h1>
        <p className="text-black/60">You do not have permission to view this page.</p>
      </main>
    );
  }

  const handleSaveSettings = () => {
    setMainImage(heroImageInput);
    setShippingPrice(parseFloat(shippingPriceInput) || 0);
    setTypingPrice(parseFloat(typingPriceInput) || 0);
  };

  return (
    <main className="min-h-screen pt-8 pb-24 px-4 md:px-8 max-w-[1200px] mx-auto w-full">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="font-serif text-4xl tracking-tighter mb-2">Admin Dashboard</h1>
          <p className="text-sm text-black/60 uppercase tracking-widest">Manage Products & Settings</p>
        </div>
        <button 
          onClick={() => {
            setIsAdding(!isAdding);
            setEditingId(null);
            setFormData({
              name: '', price: 0, images: [''], hook: '', category: 'Dresses', colors: ['Black'], sizes: ['S', 'M', 'L'],
              details: { material: '', fit: '', neckline: '', closure: '', length: '' }, styleNotes: '', careInstructions: ['']
            });
          }}
          className="flex items-center gap-2 px-6 py-3 bg-black text-white text-sm font-medium uppercase tracking-widest hover:bg-black/90 transition-colors"
        >
          {isAdding ? 'Cancel' : <><Plus className="w-4 h-4" /> Add New Arrival</>}
        </button>
      </div>

      <div className="bg-gray-50 p-8 mb-12 border border-black/10">
        <h2 className="font-serif text-2xl mb-6">Store Settings</h2>
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Main Hero Image URL</label>
            <div className="flex gap-4">
              <input 
                type="url" 
                value={heroImageInput} 
                onChange={(e) => setHeroImageInput(e.target.value)} 
                placeholder="https://images.unsplash.com/..."
                className="flex-1 p-3 border border-black/20 text-sm focus:outline-none focus:border-black" 
              />
            </div>
            {heroImageInput && (
              <div className="mt-4 w-full max-w-md h-48 bg-gray-200 overflow-hidden border border-black/10">
                <img src={heroImageInput} alt="Hero Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Shipping Price (₹)</label>
              <input 
                type="number" 
                value={shippingPriceInput} 
                onChange={(e) => setShippingPriceInput(e.target.value)} 
                className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" 
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Typing / Customization Price (₹)</label>
              <input 
                type="number" 
                value={typingPriceInput} 
                onChange={(e) => setTypingPriceInput(e.target.value)} 
                className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" 
              />
            </div>
          </div>

          <button 
            onClick={handleSaveSettings}
            className="flex items-center gap-2 px-6 py-3 bg-black text-white text-sm font-medium uppercase tracking-widest hover:bg-black/90 transition-colors"
          >
            <Save className="w-4 h-4" /> Save Settings
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="bg-gray-50 p-8 mb-12 border border-black/10">
          <h2 className="font-serif text-2xl mb-6">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Product Name</label>
                <input required type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Price (₹)</label>
                <input required type="number" step="0.01" min="0" name="price" value={formData.price} onChange={handleInputChange} className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Category</label>
                <select name="category" value={formData.category} onChange={handleInputChange} className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black bg-white">
                  <option value="Dresses">Dresses</option>
                  <option value="Tops">Tops</option>
                  <option value="Bottoms">Bottoms</option>
                  <option value="Outerwear">Outerwear</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Hook / Short Description</label>
                <input required type="text" name="hook" value={formData.hook} onChange={handleInputChange} className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Images & Videos (URLs)</label>
              {formData.images?.map((img, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input 
                    required 
                    type="url" 
                    value={img} 
                    onChange={(e) => handleImageChange(idx, e.target.value)} 
                    placeholder={idx === 0 ? "Main Image URL (e.g., https://...)" : "Additional Image URL"}
                    className="flex-1 p-3 border border-black/20 text-sm focus:outline-none focus:border-black" 
                  />
                  {formData.images!.length > 1 && (
                    <button type="button" onClick={() => removeImageField(idx)} className="p-3 border border-black/20 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button type="button" onClick={addImageField} className="text-xs font-medium uppercase tracking-widest flex items-center gap-1 mt-2 text-black/60 hover:text-black">
                <Plus className="w-3 h-3" /> Add another image/video URL
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Colors (comma separated)</label>
                <input required type="text" value={formData.colors?.join(', ')} onChange={(e) => handleArrayChange('colors', e.target.value)} className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Sizes (comma separated)</label>
                <input required type="text" value={formData.sizes?.join(', ')} onChange={(e) => handleArrayChange('sizes', e.target.value)} className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" />
              </div>
            </div>

            <div className="border-t border-black/10 pt-6 mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-widest mb-4">Product Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input type="text" name="material" placeholder="Material" value={formData.details?.material} onChange={handleDetailChange} className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" />
                <input type="text" name="fit" placeholder="Fit" value={formData.details?.fit} onChange={handleDetailChange} className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" />
                <input type="text" name="length" placeholder="Length" value={formData.details?.length} onChange={handleDetailChange} className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black" />
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4 border-t border-black/10">
              <button type="button" onClick={() => { setIsAdding(false); setEditingId(null); }} className="px-6 py-3 border border-black text-sm font-medium uppercase tracking-widest hover:bg-black/5 transition-colors">
                Cancel
              </button>
              <button type="submit" className="px-6 py-3 bg-black text-white text-sm font-medium uppercase tracking-widest hover:bg-black/90 transition-colors">
                {editingId ? 'Save Changes' : 'Publish Product'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white border border-black/10">
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-black/10 bg-gray-50 text-xs font-semibold uppercase tracking-widest">
          <div className="col-span-1">Image</div>
          <div className="col-span-4">Product Name</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2">Price</div>
          <div className="col-span-3 text-right">Actions</div>
        </div>
        
        {products.length === 0 ? (
          <div className="p-8 text-center text-black/50">No products found. Add some new arrivals!</div>
        ) : (
          <div className="divide-y divide-black/10">
            {products.map(product => (
              <div key={product.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-gray-50 transition-colors">
                <div className="col-span-1">
                  <div className="w-12 h-16 bg-gray-200 overflow-hidden">
                    {product.images[0] ? (
                      <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6 m-auto mt-5 text-black/20" />
                    )}
                  </div>
                </div>
                <div className="col-span-4 font-medium">{product.name}</div>
                <div className="col-span-2 text-sm text-black/60">{product.category}</div>
                <div className="col-span-2 text-sm">₹{product.price.toFixed(2)}</div>
                <div className="col-span-3 flex justify-end gap-2">
                  <button 
                    onClick={() => handleEdit(product)}
                    className="p-2 text-black/60 hover:text-black hover:bg-black/5 rounded transition-colors"
                    title="Edit Product"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => removeProduct(product.id)}
                    className="p-2 text-red-500/70 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                    title="Remove Product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
