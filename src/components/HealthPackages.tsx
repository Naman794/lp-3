export default function HealthPackages() {
  const packages = [
    {
      name: "Basic",
      price: "₹2,499",
      popular: false,
      tests: ["Complete Blood Count (CBC)", "Lipid Profile", "Liver Function Test", "Kidney Function Test", "Fasting Blood Sugar"]
    },
    {
      name: "Comprehensive",
      price: "₹4,999",
      popular: true,
      tests: ["Everything in Basic", "Thyroid Profile (T3, T4, TSH)", "Vitamin D & B12", "HbA1c", "Urine Routine", "ECG"]
    },
    {
      name: "Advanced",
      price: "₹8,999",
      popular: false,
      tests: ["Everything in Comprehensive", "Cardiac Risk Markers", "Cancer Markers (PSA/CA-125)", "Pulmonary Function Test", "Ultrasound Whole Abdomen"]
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="text-center mb-10">
          <h2 className="text-xl font-serif text-brand-navy mb-2">Preventive Health Packages</h2>
          <p className="text-[12px] text-gray-500 max-w-2xl mx-auto uppercase tracking-wider font-bold">Early detection saves lives</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {packages.map((pkg, i) => (
            <div 
              key={i} 
              className={`bg-white rounded-sm border p-6 flex flex-col h-full ${
                pkg.popular ? "border-brand-teal" : "border-gray-100"
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-brand-navy">{pkg.name}</h3>
                {pkg.popular && (
                  <span className="bg-brand-teal text-white px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider">
                    Popular
                  </span>
                )}
              </div>
              <div className="text-3xl font-serif text-brand-navy mb-6">{pkg.price}</div>
              
              <ul className="space-y-3 mb-8 flex-1">
                {pkg.tests.map((test, j) => (
                  <li key={j} className="flex gap-2 text-[12px] text-gray-600 font-medium">
                    <span className="text-brand-teal">✓</span>
                    {test}
                  </li>
                ))}
              </ul>
              
              <button className={`w-full py-2.5 rounded-sm text-[12px] font-bold uppercase transition-colors ${
                pkg.popular 
                  ? "bg-brand-teal text-white hover:bg-brand-teal-hover" 
                  : "bg-gray-50 text-brand-navy border border-gray-200 hover:bg-gray-100"
              }`}>
                Book now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
