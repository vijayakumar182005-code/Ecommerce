import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../store/useProducts';
import { useCart } from '../store/useCart';
import { useAuth } from '../store/useAuth';
import { useSettings } from '../store/useSettings';
import { useState } from 'react';
import { ChevronRight, Share2, Plus, Minus } from 'lucide-react';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { products } = useProducts();
  const product = products.find(p => p.id === id);
  const { addItem } = useCart();
  const { user, toggleAuthModal } = useAuth();
  const { typingPrice } = useSettings();

  const [selectedColor, setSelectedColor] = useState<string | null>(product?.colors[0] || null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [customText, setCustomText] = useState<string>('');
  const [isAdding, setIsAdding] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>('details');

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6">
        <h1 className="font-serif text-3xl">Product not found</h1>
        <Link to="/shop" className="text-sm uppercase tracking-widest border-b border-black pb-1">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!user) {
      toggleAuthModal();
      return;
    }

    if (!selectedColor || !selectedSize) {
      alert('Please select a color and size.');
      return;
    }
    
    setIsAdding(true);
    // Simulate AJAX delay
    setTimeout(() => {
      addItem(product, selectedColor, selectedSize, customText || undefined, typingPrice);
      setIsAdding(false);
    }, 400);
  };

  const toggleAccordion = (section: string) => {
    setActiveAccordion(prev => prev === section ? null : section);
  };

  return (
    <main className="min-h-screen max-w-[1600px] mx-auto w-full px-4 md:px-8 py-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-black/50 uppercase tracking-widest mb-8">
        <Link to="/" className="hover:text-black transition-colors">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to="/shop" className="hover:text-black transition-colors">Shop</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-black">{product.name}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative">
        {/* Left: Images Grid (Zara style) */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4">
          {product.images.map((img, idx) => (
            <div key={idx} className="relative aspect-[2/3] overflow-hidden bg-black/5 group cursor-zoom-in">
              <img 
                src={img} 
                alt={`${product.name} view ${idx + 1}`} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Right: Product Info (Sticky) */}
        <div className="lg:w-1/3">
          <div className="sticky top-24 flex flex-col gap-8">
            
            {/* Header Info */}
            <div>
              <h1 className="font-serif text-3xl md:text-4xl tracking-tighter mb-4">{product.name}</h1>
              <p className="text-lg font-medium">₹{product.price.toFixed(2)}</p>
            </div>

            {/* Hook */}
            <p className="text-sm leading-relaxed text-black/80">
              {product.hook}
            </p>

            {/* Color Selection */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold uppercase tracking-widest">Color</span>
                <span className="text-xs text-black/60">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-xs border transition-colors ${selectedColor === color ? 'border-black bg-black text-white' : 'border-black/20 hover:border-black'}`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold uppercase tracking-widest">Size</span>
                <button className="text-xs text-black/60 underline underline-offset-4 hover:text-black">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-xs border transition-colors ${selectedSize === size ? 'border-black bg-black text-white' : 'border-black/20 hover:border-black'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Text (Typing) */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-semibold uppercase tracking-widest">Custom Text (Optional)</span>
                <span className="text-xs text-black/60">+₹{typingPrice.toFixed(2)}</span>
              </div>
              <input 
                type="text" 
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Enter text for custom typing/embroidery..."
                className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black transition-colors"
              />
            </div>

            {/* Add to Cart Action */}
            <div className="flex flex-col gap-4 mt-4">
              <button 
                onClick={handleAddToCart}
                disabled={isAdding}
                className={`w-full py-4 text-sm font-medium uppercase tracking-widest transition-all ${isAdding ? 'bg-black/80 text-white' : 'bg-black text-white hover:bg-black/90'}`}
              >
                {isAdding ? 'Adding...' : 'Add to Bag'}
              </button>
              
              <button className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-black/60 hover:text-black transition-colors py-2">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>

            {/* Accordions for Details, Style, Care */}
            <div className="border-t border-black/10 mt-8">
              
              {/* Details */}
              <div className="border-b border-black/10">
                <button 
                  onClick={() => toggleAccordion('details')}
                  className="w-full py-6 flex justify-between items-center text-sm font-semibold uppercase tracking-widest"
                >
                  <span>Product Details</span>
                  {activeAccordion === 'details' ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === 'details' ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                  <ul className="text-sm text-black/70 space-y-2 list-disc pl-4">
                    <li><span className="font-medium text-black">Material:</span> {product.details.material}</li>
                    <li><span className="font-medium text-black">Fit:</span> {product.details.fit}</li>
                    <li><span className="font-medium text-black">Neckline:</span> {product.details.neckline}</li>
                    <li><span className="font-medium text-black">Closure:</span> {product.details.closure}</li>
                    <li><span className="font-medium text-black">Length:</span> {product.details.length}</li>
                  </ul>
                </div>
              </div>

              {/* Style Notes */}
              <div className="border-b border-black/10">
                <button 
                  onClick={() => toggleAccordion('style')}
                  className="w-full py-6 flex justify-between items-center text-sm font-semibold uppercase tracking-widest"
                >
                  <span>Style Notes</span>
                  {activeAccordion === 'style' ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === 'style' ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                  <p className="text-sm text-black/70 leading-relaxed">
                    {product.styleNotes}
                  </p>
                </div>
              </div>

              {/* Care Instructions */}
              <div className="border-b border-black/10">
                <button 
                  onClick={() => toggleAccordion('care')}
                  className="w-full py-6 flex justify-between items-center text-sm font-semibold uppercase tracking-widest"
                >
                  <span>Care Instructions</span>
                  {activeAccordion === 'care' ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${activeAccordion === 'care' ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                  <ul className="text-sm text-black/70 space-y-2 list-disc pl-4">
                    {product.careInstructions.map((instruction, idx) => (
                      <li key={idx}>{instruction}</li>
                    ))}
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
