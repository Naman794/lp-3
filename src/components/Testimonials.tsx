export default function Testimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      city: "Gurugram",
      quote: "The care I received during my cardiac surgery was exceptional.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100"
    },
    {
      name: "Rajiv Gupta",
      city: "Lucknow",
      quote: "The level of care and transparency was exceptional.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100"
    },
    {
      name: "Sneha Patel",
      city: "Noida",
      quote: "The facility is immaculately clean, the staff is courteous.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100"
    }
  ];

  return (
    <section className="bg-brand-gray-warm border-t border-gray-100 flex items-center p-6 md:p-12 h-auto md:h-48 text-[11px] text-gray-500">
      <div className="max-w-[1200px] mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center items-center">
        
        <div className="flex flex-col gap-2 border-b md:border-b-0 md:border-r border-gray-200 pb-6 md:pb-0 md:pr-12">
          <div className="font-bold text-brand-navy mb-1 uppercase tracking-tighter text-sm">Accreditations</div>
          <div className="flex justify-center gap-4 opacity-50 grayscale mix-blend-multiply">
            <div className="w-10 h-6 border border-gray-400 flex items-center justify-center text-[9px] font-bold">JCI</div>
            <div className="w-10 h-6 border border-gray-400 flex items-center justify-center text-[9px] font-bold">NABH</div>
            <div className="w-10 h-6 border border-gray-400 flex items-center justify-center text-[9px] font-bold">NABL</div>
          </div>
        </div>
        
        <div className="flex-1 flex justify-center pb-6 md:pb-0">
          <div className="text-center max-w-sm">
            <p className="text-brand-navy font-serif text-lg italic">
              "{testimonials[1].quote}"
            </p>
            <p className="text-[9px] uppercase font-bold tracking-widest mt-2 text-gray-400">
              - {testimonials[1].name}, {testimonials[1].city}
            </p>
          </div>
        </div>
        
        <div className="flex justify-center md:justify-start md:border-l border-gray-200 md:pl-12">
          <button className="bg-brand-navy text-white px-6 py-3 md:py-2 rounded-sm font-bold text-[11px] hover:bg-opacity-90 transition-opacity whitespace-nowrap">
            HELPLINE: +91-9599565977
          </button>
        </div>
        
      </div>
    </section>
  );
}
