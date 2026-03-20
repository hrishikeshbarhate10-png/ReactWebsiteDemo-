import { Star, ShoppingBag } from 'lucide-react';

export default function ProductGrid() {
  const products = [
    { id: 1, name: 'T1 WerkPants', price: '$89.00', rating: 4.9, reviews: 1240, image: 'https://images.unsplash.com/photo-1622519407650-3cb983b55511?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', badge: 'Best Seller' },
    { id: 2, name: 'S2 Technician Hoodie', price: '$75.00', rating: 4.8, reviews: 856, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', badge: 'New Arrival' },
    { id: 3, name: 'EDC Utility Shorts', price: '$65.00', rating: 4.7, reviews: 432, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', badge: null },
    { id: 4, name: 'Pro-Fit Tech Tee', price: '$35.00', rating: 4.6, reviews: 215, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', badge: null },
  ];

  return (
    <div className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-2">Built For The Trade</h2>
            <p className="font-mono text-gray-600">Top-rated gear tested on the job.</p>
          </div>
          <a href="#" className="hidden md:inline-block font-bold uppercase tracking-wider text-sm border-b-2 border-brand-black pb-1 hover:text-brand-accent hover:border-brand-accent transition-colors">View All Gear</a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Image Container */}
              <div className="relative aspect-[3/4] bg-white overflow-hidden mb-4 rounded-sm shadow-sm group-hover:shadow-md transition-shadow">
                <img src={product.image} alt={product.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" />
                {product.badge && (
                  <div className="absolute top-4 left-4 bg-brand-black text-white text-xs font-bold uppercase tracking-wider py-1 px-2 z-10">
                    {product.badge}
                  </div>
                )}
                
                {/* Quick Add Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                  <button className="w-full bg-brand-accent text-brand-black font-bold uppercase tracking-wide py-3 hover:bg-opacity-90 transition-colors flex items-center justify-center gap-2">
                    <ShoppingBag size={18} />
                    Quick Add
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div>
                <div className="flex items-center gap-1 mb-1 text-brand-accent">
                  <Star size={14} fill="currentColor" />
                  <span className="font-mono text-xs text-brand-black font-bold">{product.rating}</span>
                  <span className="font-mono text-xs text-gray-500">({product.reviews})</span>
                </div>
                <h3 className="font-bold text-lg uppercase tracking-tight mb-1 group-hover:text-brand-accent transition-colors">{product.name}</h3>
                <p className="font-mono text-brand-black font-bold font-lg">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <button className="btn-outline w-full border-brand-black text-brand-black">View All Gear</button>
        </div>
      </div>
    </div>
  );
}
