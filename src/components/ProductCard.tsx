import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { useState } from 'react';

export function ProductCard({ product }: { product: Product; key?: string | number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link 
      to={`/product/${product.id}`} 
      className="group flex flex-col gap-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-black/5">
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered && product.images.length > 1 ? 'opacity-0' : 'opacity-100'}`}
        />
        {product.images.length > 1 && (
          <img 
            src={product.images[1]} 
            alt={`${product.name} alternate view`} 
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-medium tracking-wide">{product.name}</h3>
        <p className="text-sm text-black/60">₹{product.price.toFixed(2)}</p>
      </div>
    </Link>
  );
}
