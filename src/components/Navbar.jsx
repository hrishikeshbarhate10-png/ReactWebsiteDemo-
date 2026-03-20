import { ShoppingCart, Search, Menu, User } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-brand-gray text-white sticky top-0 z-50 w-full border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-brand-accent transform -skew-x-12"></div>
            <span className="font-black text-2xl tracking-tighter uppercase">Workwear Pro</span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8">
            <a href="#" className="hover:text-brand-accent font-bold uppercase tracking-wide text-sm transition-colors">Men's</a>
            <a href="#" className="hover:text-brand-accent font-bold uppercase tracking-wide text-sm transition-colors">Women's</a>
            <a href="#" className="hover:text-brand-accent font-bold uppercase tracking-wide text-sm transition-colors">Pro Gear</a>
            <a href="#" className="hover:text-brand-accent font-bold uppercase tracking-wide text-sm transition-colors">About</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="hover:text-brand-accent transition-colors"><Search size={20} /></button>
            <button className="hover:text-brand-accent transition-colors hidden sm:block"><User size={20} /></button>
            <button className="hover:text-brand-accent transition-colors relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-brand-accent text-brand-black text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">0</span>
            </button>
            <button className="md:hidden hover:text-brand-accent transition-colors"><Menu size={24} /></button>
          </div>
        </div>
      </div>
      {/* Promo Bar */}
      <div className="bg-brand-accent text-brand-black text-center py-2 text-xs font-bold uppercase tracking-widest">
        Free Shipping on Orders Over $150
      </div>
    </nav>
  );
}
