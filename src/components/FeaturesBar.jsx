import { Shield, Zap, Droplets, ArrowUpRight } from 'lucide-react';

export default function FeaturesBar() {
  const features = [
    { icon: <Shield size={24} />, title: 'Tear Resistant', desc: 'Built for the toughest sites' },
    { icon: <ArrowUpRight size={24} />, title: '4-Way Stretch', desc: 'Unrestricted movement' },
    { icon: <Droplets size={24} />, title: 'Water Repellent', desc: 'Stay dry in all conditions' },
    { icon: <Zap size={24} />, title: 'Breathable', desc: 'Active temperature control' },
  ];

  return (
    <div className="bg-white border-y border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center group cursor-default">
              <div className="w-16 h-16 bg-brand-light rounded-full flex items-center justify-center text-brand-black mb-4 group-hover:bg-brand-accent group-hover:scale-110 transition-all duration-300 shadow-sm">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg mb-1 uppercase tracking-wider">{item.title}</h3>
              <p className="font-mono text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
