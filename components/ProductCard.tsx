import React from 'react';
import { Product } from '../types';
import { ShoppingBag, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className = '' }) => {
  return (
    <div className={`flex flex-col group cursor-pointer ${className}`}>
      <div className="relative overflow-hidden aspect-square bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110 ease-out"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
        
        {/* Quick Action Buttons */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-3 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
           <button className="bg-white p-2 rounded-full text-brand-dark hover:bg-brand-dark hover:text-white transition-colors shadow-lg" title="Add to Bag">
              <ShoppingBag size={18} />
           </button>
           <button className="bg-white p-2 rounded-full text-brand-dark hover:bg-brand-dark hover:text-white transition-colors shadow-lg" title="Quick View">
              <Eye size={18} />
           </button>
        </div>
      </div>
      
      <div className="mt-5 space-y-2 text-center sm:text-left">
        <h3 className="text-xs font-bold tracking-widest text-gray-900 uppercase group-hover:text-brand-gold transition-colors duration-300">{product.name}</h3>
        <div className="flex items-center justify-center sm:justify-start space-x-3 text-sm">
          <span className="font-serif text-lg">₹{product.price.toLocaleString('en-IN')}</span>
          {product.originalPrice && (
            <span className="text-gray-400 line-through text-xs">₹{product.originalPrice.toLocaleString('en-IN')}</span>
          )}
        </div>
        
        {product.colors && (
          <div className="flex justify-center sm:justify-start space-x-2 pt-1">
            {product.colors.map((color, index) => (
              <div 
                key={index} 
                className="w-3 h-3 rounded-full border border-gray-300 shadow-sm" 
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;