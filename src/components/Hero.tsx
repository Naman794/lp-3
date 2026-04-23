export default function Hero() {
  return (
    <section className="bg-white border-b border-gray-50 flex flex-col md:flex-row min-h-[400px] md:h-[400px]">
      <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center max-w-[600px] md:ml-auto">
        <h1 className="text-4xl md:text-5xl leading-tight font-serif text-brand-navy mb-4">
          Compassionate Care,<br />World-Class Expertise.
        </h1>
        <p className="text-[12px] text-gray-500 mb-6 font-sans uppercase tracking-widest font-bold">
          Everyone, Everywhere, Equally
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <button className="w-full sm:w-auto bg-brand-teal text-white px-8 py-3 rounded-sm font-semibold hover:bg-brand-teal-hover transition-colors">
            Book an appointment
          </button>
          <a href="tel:+919599565977" className="text-brand-navy font-semibold border-b border-brand-navy hover:text-brand-teal hover:border-brand-teal transition-colors">
            Call: +91-9599565977
          </a>
        </div>
      </div>
      <div className="w-full md:w-1/2 relative bg-brand-gray-light overflow-hidden h-64 md:h-auto">
        <div className="absolute inset-0 flex items-end justify-center">
          <div className="w-[80%] h-[90%] bg-gray-300 rounded-t-full overflow-hidden flex items-center justify-center text-gray-500 text-sm italic relative">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800" 
              alt="Doctor with patient" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
