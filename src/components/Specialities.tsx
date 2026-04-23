import { ArrowRight } from 'lucide-react';

export default function Specialities() {
  const specialities = [
    { id: 1, name: "Cardiac Care" },
    { id: 2, name: "Cancer Care" },
    { id: 3, name: "Neurosciences" },
    { id: 4, name: "Orthopaedics" },
    { id: 5, name: "Gastrosciences" },
    { id: 6, name: "Renal Care" },
    { id: 7, name: "Pulmonology" },
    { id: 8, name: "Transplant" }
  ];

  return (
    <section className="bg-white p-6 md:p-12 border-b border-gray-100">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-xl text-brand-navy mb-6 relative pb-2 inline-block font-serif">
          Our Specialities
          <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-brand-teal"></span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {specialities.map((spec) => (
            <a 
              key={spec.id} 
              href="#" 
              className="p-3 border border-gray-100 rounded-sm text-[12px] font-semibold text-gray-700 hover:text-brand-teal cursor-pointer flex justify-between items-center transition-colors bg-white"
            >
              {spec.name}
              <ArrowRight size={14} className="opacity-50" />
            </a>
          ))}
        </div>

        <div className="mt-6 text-right">
          <a href="#" className="inline-block text-[11px] font-bold text-brand-teal uppercase hover:text-brand-teal-hover transition-colors">
            View all specialities →
          </a>
        </div>
      </div>
    </section>
  );
}
