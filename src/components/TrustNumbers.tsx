export default function TrustNumbers() {
  const stats = [
    { number: "30+", label: "Years Excellence" },
    { number: "5,000+", label: "Beds" },
    { number: "1,200+", label: "Doctors" },
    { number: "5M+", label: "Patients" }
  ];

  return (
    <section className="bg-brand-navy p-6 md:p-12 flex flex-col justify-center">
      <div className="max-w-[1200px] mx-auto w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 text-white">
          {stats.map((stat, i) => (
            <div 
              key={i} 
              className={`p-2 flex flex-col items-center justify-center text-center ${
                i !== stats.length - 1 ? 'md:border-r border-white/20' : ''
              } ${
                i < 2 ? 'border-b border-white/20 md:border-b-0' : ''
              } ${
                i === 0 ? 'border-r border-white/20 md:border-r-white/20' : ''
              } ${
                i === 2 ? 'border-r border-white/20 md:border-r-white/20' : ''
              }`}
            >
              <div className="text-3xl md:text-2xl font-serif mb-1">{stat.number}</div>
              <div className="text-[10px] text-white/70 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
