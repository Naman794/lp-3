import { Phone, ChevronDown } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4AA4DB] to-[#1E3B83] p-[5px] shrink-0">
            <div className="w-full h-full bg-white rounded-full"></div>
          </div>
          <div className="flex flex-col border-l-[2px] border-gray-300 pl-3 py-0.5 pt-1">
            <span className="font-sans font-bold text-[22px] text-[#222222] leading-none tracking-tight">ClearMedi Healthcare</span>
            <span className="font-sans text-[12px] font-medium text-[#222222] mt-1 mb-0.5 leading-none">Everyone, Everywhere, Equally</span>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 justify-center flex-1">
          <div className="flex gap-8 text-[13px] font-semibold text-brand-navy uppercase tracking-wider">
            {/* Specialities */}
            <div className="relative group/nav">
              <a href="#" className="flex items-center gap-1 hover:text-brand-teal transition-colors py-5">
                Specialities <ChevronDown size={14} className="mt-[-1px] group-hover/nav:rotate-180 transition-transform duration-200" />
              </a>
              <div className="absolute top-14 left-0 w-48 bg-white border border-gray-100 shadow-sm opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200 z-50 flex flex-col py-2 rounded-sm origin-top">
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Cardiology</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Oncology</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Neurology</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Orthopaedics</a>
              </div>
            </div>
            
            {/* Doctors */}
            <div className="relative group/nav">
              <a href="#" className="flex items-center gap-1 hover:text-brand-teal transition-colors py-5">
                Doctors <ChevronDown size={14} className="mt-[-1px] group-hover/nav:rotate-180 transition-transform duration-200" />
              </a>
              <div className="absolute top-14 left-0 w-48 bg-white border border-gray-100 shadow-sm opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200 z-50 flex flex-col py-2 rounded-sm origin-top">
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Find a Doctor</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Our Experts</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Book Appointment</a>
              </div>
            </div>

            {/* Hospitals */}
            <div className="relative group/nav">
              <a href="#" className="flex items-center gap-1 hover:text-brand-teal transition-colors py-5">
                Hospitals <ChevronDown size={14} className="mt-[-1px] group-hover/nav:rotate-180 transition-transform duration-200" />
              </a>
              <div className="absolute top-14 left-0 w-48 bg-white border border-gray-100 shadow-sm opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200 z-50 flex flex-col py-2 rounded-sm origin-top">
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Gurugram</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Lucknow</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Noida</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Patna</a>
              </div>
            </div>

            {/* Patient Care */}
            <div className="relative group/nav">
              <a href="#" className="flex items-center gap-1 hover:text-brand-teal transition-colors py-5">
                Patient Care <ChevronDown size={14} className="mt-[-1px] group-hover/nav:rotate-180 transition-transform duration-200" />
              </a>
              <div className="absolute top-14 left-0 w-48 bg-white border border-gray-100 shadow-sm opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-200 z-50 flex flex-col py-2 rounded-sm origin-top">
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Health Packages</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">Insurance</a>
                <a href="#" className="px-4 py-2.5 hover:bg-gray-50 hover:text-brand-teal text-gray-700 capitalize text-[12px] tracking-normal font-medium transition-colors">International Patients</a>
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden md:flex items-center gap-2 text-brand-navy">
          <Phone size={16} />
          <span className="font-bold text-sm">+91-9599565977</span>
        </div>
      </div>
    </header>
  );
}
