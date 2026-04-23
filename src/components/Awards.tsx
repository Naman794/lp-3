export default function Awards() {
  const logos = [
    { text: "JCI", sub: "Accredited" },
    { text: "NABH", sub: "Accredited" },
    { text: "NABL", sub: "Certified" },
    { text: "India Today", sub: "Best Hospital 2023" },
    { text: "NDTV", sub: "Healthcare Award" },
    { text: "Times", sub: "Health Excellence" }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <h2 className="text-sm font-bold uppercase tracking-widest text-brand-navy mb-8">
          Recognised for excellence
        </h2>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-30 grayscale items-center">
          {logos.map((logo, i) => (
            <div key={i} className="text-center">
              <div className="text-lg font-sans font-black text-[#0B2B5C] tracking-tight">{logo.text}</div>
              <div className="text-[8px] uppercase font-bold text-[#0B2B5C] tracking-widest mt-0.5">{logo.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
