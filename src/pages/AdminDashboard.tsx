import React, { useState } from 'react';
import { useProducts } from '../store/useProducts';
import { Product } from '../data/products';
import { Trash2, Plus, Edit2, X, Save } from 'lucide-react';
import { useAuth } from '../store/useAuth';
import { Navigate } from 'react-router-dom';

export function AdminDashboard() {
  const { role } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Product>>({});

  if (role !== 'admin') {
    return <Navigate to="/" />;
  }

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setFormData(product);
    setIsAdding(false);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setEditingId(null);
    setFormData({
      id: `p${Date.now()}`,
      name: '',
      price: 0,
      images: [''],
      hook: '',
      details: { material: '', fit: '', neckline: '', closure: '', length: '' },
      styleNotes: '',
      careInstructions: [''],
      colors: [''],
      sizes: ['S', 'M', 'L'],
      category: ''
    });
  };

  const handleSave = async () => {
    if (isAdding) {
      await addProduct(formData as Product);
      setIsAdding(false);
    } else if (editingId) {
      await updateProduct(editingId, formData);
      setEditingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteProduct(id);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field: string, index: number, value: string) => {
    setFormData(prev => {
      const arr = [...(prev[field as keyof Product] as string[] || [])];
      arr[index] = value;
      return { ...prev, [field]: arr };
    });
  };

  const addArrayItem = (field: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field as keyof Product] as string[] || []), '']
    }));
  };

  const removeArrayItem = (field: string, index: number) => {
    setFormData(prev => {
      const arr = [...(prev[field as keyof Product] as string[] || [])];
      arr.splice(index, 1);
      return { ...prev, [field]: arr };
    });
  };

  return (
    <main className="min-h-screen pt-8 pb-24 px-4 md:px-8 max-w-[1600px] mx-auto w-full">
      <div className="flex justify-between items-center mb-12 border-b border-black/10 pb-6">
        <h1 className="font-serif text-4xl tracking-tighter">Admin Dashboard</h1>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-6 py-3 bg-black text-white text-sm font-medium uppercase tracking-widest hover:bg-black/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {(isAdding || editingId) && (
        <div className="mb-12 p-8 border border-black/10 bg-black/5">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-serif text-2xl">{isAdding ? 'Add New Product' : 'Edit Product'}</h2>
            <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="p-2 hover:bg-black/10 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Name</label>
              <input 
                type="text" 
                value={formData.name || ''} 
                onChange={e => handleChange('name', e.target.value)}
                className="w-full p-3 border border-black/20 text-sm focus:border-black outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Price</label>
              <input 
                type="number" 
                value={formData.price || 0} 
                onChange={e => handleChange('price', parseFloat(e.target.value))}
                className="w-full p-3 border border-black/20 text-sm focus:border-black outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Category</label>
              <input 
                type="text" 
                value={formData.category || ''} 
                onChange={e => handleChange('category', e.target.value)}
                className="w-full p-3 border border-black/20 text-sm focus:border-black outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Hook (Short Description)</label>
              <textarea 
                value={formData.hook || ''} 
                onChange={e => handleChange('hook', e.target.value)}
                className="w-full p-3 border border-black/20 text-sm focus:border-black outline-none"
                rows={2}
              />
            </div>

            {/* Details */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 border border-black/10 bg-white">
              <h3 className="col-span-full text-sm font-semibold uppercase tracking-widest mb-2">Product Details</h3>
              <div>
                <label className="block text-xs text-black/60 uppercase tracking-widest mb-1">Material</label>
                <input 
                  type="text" 
                  value={formData.details?.material || ''} 
                  onChange={e => handleChange('details', { ...formData.details, material: e.target.value })}
                  className="w-full p-2 border border-black/20 text-sm focus:border-black outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-black/60 uppercase tracking-widest mb-1">Fit</label>
                <input 
                  type="text" 
                  value={formData.details?.fit || ''} 
                  onChange={e => handleChange('details', { ...formData.details, fit: e.target.value })}
                  className="w-full p-2 border border-black/20 text-sm focus:border-black outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-black/60 uppercase tracking-widest mb-1">Neckline</label>
                <input 
                  type="text" 
                  value={formData.details?.neckline || ''} 
                  onChange={e => handleChange('details', { ...formData.details, neckline: e.target.value })}
                  className="w-full p-2 border border-black/20 text-sm focus:border-black outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-black/60 uppercase tracking-widest mb-1">Closure</label>
                <input 
                  type="text" 
                  value={formData.details?.closure || ''} 
                  onChange={e => handleChange('details', { ...formData.details, closure: e.target.value })}
                  className="w-full p-2 border border-black/20 text-sm focus:border-black outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-black/60 uppercase tracking-widest mb-1">Length</label>
                <input 
                  type="text" 
                  value={formData.details?.length || ''} 
                  onChange={e => handleChange('details', { ...formData.details, length: e.target.value })}
                  className="w-full p-2 border border-black/20 text-sm focus:border-black outline-none"
                />
              </div>
            </div>

            {/* Images */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Images & Videos (URLs)</label>
              {(formData.images || []).map((img, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input 
                    type="text" 
                    value={img} 
                    onChange={e => handleArrayChange('images', idx, e.target.value)}
                    placeholder="https://..."
                    className="flex-1 p-3 border border-black/20 text-sm focus:border-black outline-none"
                  />
                  <button onClick={() => removeArrayItem('images', idx)} className="p-3 text-red-500 hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button onClick={() => addArrayItem('images')} className="text-xs uppercase tracking-widest underline mt-2">Add Media</button>
            </div>

            {/* Colors */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Colors</label>
              {(formData.colors || []).map((color, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input 
                    type="text" 
                    value={color} 
                    onChange={e => handleArrayChange('colors', idx, e.target.value)}
                    className="flex-1 p-2 border border-black/20 text-sm focus:border-black outline-none"
                  />
                  <button onClick={() => removeArrayItem('colors', idx)} className="p-2 text-red-500 hover:bg-red-50">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button onClick={() => addArrayItem('colors')} className="text-xs uppercase tracking-widest underline mt-2">Add Color</button>
            </div>

            {/* Sizes */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Sizes</label>
              {(formData.sizes || []).map((size, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input 
                    type="text" 
                    value={size} 
                    onChange={e => handleArrayChange('sizes', idx, e.target.value)}
                    className="flex-1 p-2 border border-black/20 text-sm focus:border-black outline-none"
                  />
                  <button onClick={() => removeArrayItem('sizes', idx)} className="p-2 text-red-500 hover:bg-red-50">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button onClick={() => addArrayItem('sizes')} className="text-xs uppercase tracking-widest underline mt-2">Add Size</button>
            </div>

            {/* Care Instructions */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Care Instructions</label>
              {(formData.careInstructions || []).map((inst, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <input 
                    type="text" 
                    value={inst} 
                    onChange={e => handleArrayChange('careInstructions', idx, e.target.value)}
                    className="flex-1 p-2 border border-black/20 text-sm focus:border-black outline-none"
                  />
                  <button onClick={() => removeArrayItem('careInstructions', idx)} className="p-2 text-red-500 hover:bg-red-50">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button onClick={() => addArrayItem('careInstructions')} className="text-xs uppercase tracking-widest underline mt-2">Add Care Instruction</button>
            </div>

            {/* Style Notes */}
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2">Style Notes</label>
              <textarea 
                value={formData.styleNotes || ''} 
                onChange={e => handleChange('styleNotes', e.target.value)}
                className="w-full p-3 border border-black/20 text-sm focus:border-black outline-none"
                rows={3}
              />
            </div>

            <div className="md:col-span-2 flex justify-end mt-6">
              <button 
                onClick={handleSave}
                className="flex items-center gap-2 px-8 py-4 bg-black text-white text-sm font-medium uppercase tracking-widest hover:bg-black/90 transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {products.map(product => (
          <div key={product.id} className="flex items-center justify-between p-4 border border-black/10 hover:border-black/30 transition-colors">
            <div className="flex items-center gap-6">
              <img src={product.images[0]} alt={product.name} className="w-16 h-24 object-cover" />
              <div>
                <h3 className="font-serif text-xl">{product.name}</h3>
                <p className="text-sm text-black/60">${product.price.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => handleEdit(product)}
                className="p-3 hover:bg-black/5 rounded-full transition-colors"
              >
                <Edit2 className="w-5 h-5" />
              </button>
              <button 
                onClick={() => handleDelete(product.id)}
                className="p-3 text-red-500 hover:bg-red-50 rounded-full transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <div className="text-center py-12 text-black/50">
            No products found. Add one above or wait for sync.
          </div>
        )}
      </div>
    </main>
  );
}
