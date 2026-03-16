import { useState, useMemo } from 'react';
import { useProducts } from '../store/useProducts';
import { ProductCard } from '../components/ProductCard';
import { Filter, Search } from 'lucide-react';

export function Shop() {
  const { products } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  
  const categories = Array.from(new Set(products.map(p => p.category)));
  const allSizes = Array.from(new Set(products.flatMap(p => p.sizes))).sort();
  
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSize = selectedSize ? p.sizes.includes(selectedSize) : true;
      return matchesCategory && matchesSearch && matchesSize;
    });
  }, [selectedCategory, searchQuery, selectedSize]);

  return (
    <main className="min-h-screen pt-8 pb-24 px-4 md:px-8 max-w-[1600px] mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-8">
        <div>
          <h1 className="font-serif text-4xl md:text-5xl tracking-tighter mb-4">
            {selectedCategory || 'All Products'}
          </h1>
          <p className="text-sm text-black/60 uppercase tracking-widest">
            {filteredProducts.length} Items
          </p>
        </div>
        
        {/* Simple Filter */}
        <div className="flex items-center gap-4 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
          <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest mr-4">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </div>
          <button 
            onClick={() => setSelectedCategory(null)}
            className={`whitespace-nowrap px-4 py-2 text-sm border rounded-full transition-colors ${!selectedCategory ? 'bg-black text-white border-black' : 'border-black/20 hover:border-black'}`}
          >
            All
          </button>
          {categories.map(category => (
            <button 
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap px-4 py-2 text-sm border rounded-full transition-colors ${selectedCategory === category ? 'bg-black text-white border-black' : 'border-black/20 hover:border-black'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Search and Size Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-12">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
          <input 
            type="text" 
            placeholder="Search by name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-black/20 text-sm focus:outline-none focus:border-black transition-colors"
          />
        </div>
        <div className="w-full sm:w-48">
          <select 
            value={selectedSize || ''}
            onChange={(e) => setSelectedSize(e.target.value || null)}
            className="w-full p-3 border border-black/20 text-sm focus:outline-none focus:border-black transition-colors bg-white appearance-none cursor-pointer"
          >
            <option value="">All Sizes</option>
            {allSizes.map(size => (
              <option key={size} value={size}>Size: {size}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full text-center py-24 text-black/50">
            No products found matching your search criteria.
          </div>
        )}
      </div>
    </main>
  );
}
