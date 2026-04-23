export default function FindDoctor() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Arvind Kumar",
      specialty: "Cardiac Surgery",
      experience: "24 Yrs Experience",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      id: 2,
      name: "Dr. Meera Santhosh",
      specialty: "Neurosciences",
      experience: "18 Yrs Experience",
      image: "https://images.unsplash.com/photo-1594824432258-fdb9e2ed3633?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      id: 3,
      name: "Dr. Rahul Sharma",
      specialty: "Orthopaedics",
      experience: "21 Yrs Experience",
      image: "https://images.unsplash.com/photo-1537368910025-7028a47fd395?auto=format&fit=crop&q=80&w=200&h=200"
    }
  ];

  return (
    <section className="bg-brand-gray-light md:p-6 pb-0">
      <div className="bg-white p-6 md:p-12 max-w-[1200px] mx-auto border border-gray-100 rounded-sm">
        <h2 className="text-xl font-serif text-brand-navy mb-4">Find a doctor</h2>
        
        <div className="flex flex-col sm:flex-row gap-2 mb-6">
          <select className="flex-1 border border-gray-200 text-[12px] p-2 rounded-sm text-gray-500 focus:outline-none focus:border-brand-teal">
            <option>Select Speciality</option>
            <option>Cardiac Care</option>
            <option>Neurosciences</option>
            <option>Orthopaedics</option>
          </select>
          <select className="flex-1 border border-gray-200 text-[12px] p-2 rounded-sm text-gray-500 focus:outline-none focus:border-brand-teal">
            <option>Select Location</option>
            <option>Gurugram</option>
            <option>Lucknow</option>
            <option>Noida</option>
          </select>
          <input 
            type="text" 
            placeholder="Search by doctor name..." 
            className="flex-1 border border-gray-200 text-[12px] p-2 rounded-sm text-gray-500 focus:outline-none focus:border-brand-teal"
          />
          <button className="bg-brand-teal text-white px-6 py-2 text-[12px] font-bold rounded-sm uppercase hover:bg-brand-teal-hover transition-colors">
            Search
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {doctors.map(doc => (
            <div key={doc.id} className="flex gap-4 p-3 border border-gray-100 rounded-sm hover:border-brand-teal/30 transition-colors bg-white">
              <img src={doc.image} alt={doc.name} className="w-12 h-12 rounded-full object-cover shrink-0 bg-gray-200" />
              <div>
                <div className="text-sm font-bold text-brand-navy">{doc.name}</div>
                <div className="text-[10px] text-brand-teal font-bold tracking-wide uppercase mt-0.5">{doc.specialty}</div>
                <div className="text-[10px] text-gray-500 mb-2 mt-0.5">{doc.experience}</div>
                <button className="border border-brand-teal text-brand-teal text-[9px] font-bold px-3 py-1 rounded-sm uppercase hover:bg-brand-teal hover:text-white transition-colors">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
