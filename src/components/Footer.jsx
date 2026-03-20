export default function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-16 pb-8 border-t-4 border-brand-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6 cursor-pointer">
              <div className="w-6 h-6 bg-brand-accent transform -skew-x-12"></div>
              <span className="font-black text-xl tracking-tighter uppercase">Workwear Pro</span>
            </div>
            <p className="text-gray-400 font-mono text-sm leading-relaxed mb-6">
              Performance technical workwear built to endure the most demanding job sites and ultimate elements.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-brand-accent">Shop Gear</h4>
            <ul className="space-y-4 font-mono text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Men's Workwear</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Women's Workwear</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Headwear & Accessories</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pro Gear Bundles</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-brand-accent">Support</h4>
            <ul className="space-y-4 font-mono text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pro Program</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-brand-accent">Stay Connected</h4>
            <p className="font-mono text-sm text-gray-400 mb-4">Join our crew for exclusive drops and pro discounts.</p>
            <form className="flex">
              <input type="email" placeholder="Enter your email" className="bg-gray-800 text-white font-mono text-sm px-4 py-3 w-full focus:outline-none focus:ring-1 focus:ring-brand-accent rounded-l-sm" />
              <button type="submit" className="bg-brand-accent text-brand-black px-4 font-bold uppercase tracking-wide rounded-r-sm hover:bg-opacity-90 transition-colors">
                SIGN UP
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Workwear Pro (Truewerk Inspired). All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-xs font-bold uppercase tracking-wider text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
