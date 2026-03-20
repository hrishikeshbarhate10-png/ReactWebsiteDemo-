export default function Hero() {
  return (
    <div className="relative bg-brand-black h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div 
        className="absolute inset-0 opacity-40 bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504307651254-35680f356f12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
      ></div>
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent"></div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter mb-6 leading-tight drop-shadow-lg">
          Gear for the <span className="text-brand-accent block mt-2">Modern Trade</span>
        </h1>
        <p className="font-mono text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto drop-shadow-md">
          Technical workwear engineered for ultimate performance, durability, and comfort on the job site.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="btn-primary">Shop Men's</button>
          <button className="btn-outline border-white text-white hover:bg-white hover:text-brand-black">Shop Women's</button>
        </div>
      </div>
    </div>
  );
}
