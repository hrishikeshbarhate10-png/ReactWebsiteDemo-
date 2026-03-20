import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturesBar from './components/FeaturesBar'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-brand-light flex flex-col relative w-full overflow-x-hidden transition-colors duration-500">
      <Navbar />
      <main className="flex-grow flex flex-col w-full relative">
        <Hero />
        <FeaturesBar />
        {/* Truewerk inspired color variable options showcase */}
        <div className="bg-brand-gray text-white py-12 border-b border-gray-800 flex flex-col items-center">
             <div className="max-w-4xl mx-auto text-center px-4">
                 <h2 className="text-2xl font-black uppercase tracking-widest mb-4">Color System Engine</h2>
                 <p className="font-mono text-gray-400 mb-8 max-w-xl mx-auto">Change the primary accent color to instantly rebrand the entire interface via CSS variables.</p>
                 <div className="flex flex-wrap justify-center gap-6">
                    <button onClick={() => document.documentElement.style.setProperty('--color-accent', '#CF935E')} className="flex flex-col items-center gap-3 group">
                        <div className="w-14 h-14 rounded-full bg-[#CF935E] border-4 border-transparent group-hover:border-white transition-all shadow-lg cursor-pointer"></div>
                        <span className="font-mono text-xs font-bold text-gray-400 group-hover:text-white">Whiskey (Original)</span>
                    </button>
                    <button onClick={() => document.documentElement.style.setProperty('--color-accent', '#EDF73B')} className="flex flex-col items-center gap-3 group">
                        <div className="w-14 h-14 rounded-full bg-[#EDF73B] border-4 border-transparent group-hover:border-white transition-all shadow-lg cursor-pointer"></div>
                        <span className="font-mono text-xs font-bold text-gray-400 group-hover:text-white">High-Vis Yellow</span>
                    </button>
                    <button onClick={() => document.documentElement.style.setProperty('--color-accent', '#FF5A00')} className="flex flex-col items-center gap-3 group">
                        <div className="w-14 h-14 rounded-full bg-[#FF5A00] border-4 border-transparent group-hover:border-white transition-all shadow-lg cursor-pointer"></div>
                        <span className="font-mono text-xs font-bold text-gray-400 group-hover:text-white">Safety Orange</span>
                    </button>
                    <button onClick={() => document.documentElement.style.setProperty('--color-accent', '#00f2fe')} className="flex flex-col items-center gap-3 group">
                        <div className="w-14 h-14 rounded-full bg-[#00f2fe] border-4 border-transparent group-hover:border-white transition-all shadow-lg cursor-pointer"></div>
                        <span className="font-mono text-xs font-bold text-gray-400 group-hover:text-white">Tech Cyan</span>
                    </button>
                 </div>
             </div>
        </div>
        <ProductGrid />
      </main>
      <Footer />
    </div>
  )
}

export default App
