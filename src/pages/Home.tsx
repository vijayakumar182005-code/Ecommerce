import { Link } from 'react-router-dom';
import { useProducts } from '../store/useProducts';
import { useSettings } from '../store/useSettings';
import { ProductCard } from '../components/ProductCard';

export function Home() {
  const { products } = useProducts();
  const { mainImage } = useSettings();
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden bg-black">
        <img 
          src={mainImage} 
          alt="Bennet 199x Campaign" 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 text-center">
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tighter mb-6">
            THE 199x EDIT
          </h1>
          <p className="text-sm md:text-base tracking-widest uppercase mb-8 max-w-md">
            Effortlessly blending 90s nostalgia with modern elegance.
          </p>
          <Link 
            to="/shop" 
            className="px-8 py-4 bg-white text-black text-sm font-medium uppercase tracking-widest hover:bg-white/90 transition-colors"
          >
            Shop the Collection
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-4 md:px-8 max-w-[1600px] mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-serif text-3xl md:text-4xl tracking-tighter">New Arrivals</h2>
          <Link to="/shop" className="text-sm font-medium uppercase tracking-widest border-b border-black pb-1 hover:text-black/60 transition-colors">
            View All
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Editorial Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 h-auto md:h-[70vh] w-full">
        <div className="h-[50vh] md:h-full relative">
          <img 
            src="https://images.unsplash.com/photo-1550639524-a6f58345a2ca?q=80&w=1200&auto=format&fit=crop" 
            alt="Editorial" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-16 lg:p-24 bg-[#f5f5f5]">
          <h2 className="font-serif text-3xl md:text-5xl tracking-tighter mb-6">
            A Return to Minimalism
          </h2>
          <p className="text-black/70 mb-8 leading-relaxed max-w-md">
            Discover pieces designed for the contemporary muse. Clean lines, premium fabrics, and silhouettes that transcend seasons.
          </p>
          <Link 
            to="/shop" 
            className="self-start px-8 py-4 border border-black text-black text-sm font-medium uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
          >
            Discover More
          </Link>
        </div>
      </section>
    </main>
  );
}
