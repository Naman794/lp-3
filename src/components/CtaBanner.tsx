export default function CtaBanner() {
  return (
    <section className="bg-[#0B2B5C] border-b border-white/10">
      <div className="max-w-[1200px] mx-auto p-8 md:p-16 flex flex-col md:flex-row items-center justify-between text-center md:text-left">
        <div className="mb-6 md:mb-0">
          <h2 className="text-2xl font-serif text-white mb-2">
            Prioritizing your health, every step of the way.
          </h2>
          <p className="text-[12px] text-white/70 tracking-wide">Take the step. Book your consultation today.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <button className="w-full sm:w-auto bg-brand-teal text-white px-8 py-3 rounded-sm text-[12px] font-bold uppercase tracking-wider hover:bg-brand-teal-hover transition-colors">
            Book Appointment
          </button>
          <button className="w-full sm:w-auto bg-white/5 border border-white/20 text-white px-8 py-3 rounded-sm text-[12px] font-bold uppercase tracking-wider hover:bg-white hover:text-[#0B2B5C] transition-colors">
            Call Clinic
          </button>
        </div>
      </div>
    </section>
  );
}
