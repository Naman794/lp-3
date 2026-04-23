import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy-dark text-white pt-16 flex flex-col font-sans">
      <div className="max-w-[1200px] w-full mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-16 border-b border-white/10">
          
          {/* Brand & Contact Column */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4AA4DB] to-[#1E3B83] p-[5px] shrink-0 opacity-90">
                <div className="w-full h-full bg-brand-navy-dark rounded-full"></div>
              </div>
              <div className="flex flex-col border-l-[2px] border-white/20 pl-3 py-0.5 pt-1">
                <span className="font-sans font-bold text-[20px] text-white leading-none tracking-tight">ClearMedi Healthcare</span>
                <span className="font-sans text-[11px] font-medium text-white/80 mt-1 mb-0.5 leading-none">Everyone, Everywhere, Equally</span>
              </div>
            </div>
            <p className="text-[12px] text-white/60 mb-8 leading-relaxed max-w-xs">
              Setting the highest standard for accessible healthcare excellence across regions. Equipped with world-class medical intelligence.
            </p>
            <div className="flex flex-col gap-3 text-[12px] text-white/70">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-brand-teal shrink-0 mt-0.5" />
                <span>2nd floor , C7, Block D, Noida Sector 3, Noida, Uttar Pradesh 201301</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-brand-teal shrink-0" />
                <span>+91-9599565977</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-brand-teal shrink-0" />
                <span>contact@clearmedi.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-white font-bold text-[13px] uppercase tracking-wider mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3 text-[12px] font-medium text-white/70">
              <a href="#" className="hover:text-brand-teal transition-colors">About Us</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Leadership Team</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Careers & Opportunities</a>
              <a href="#" className="hover:text-brand-teal transition-colors">News & Media</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Investors</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Blogs</a>
            </div>
          </div>

          {/* Specialities Column */}
          <div>
            <h4 className="text-white font-bold text-[13px] uppercase tracking-wider mb-6">Centres of Excellence</h4>
            <div className="flex flex-col gap-3 text-[12px] font-medium text-white/70">
              <a href="#" className="hover:text-brand-teal transition-colors">Cardiology</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Oncology</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Neurology</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Orthopaedics</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Gastroenterology</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Transplants</a>
            </div>
          </div>

          {/* Patient Care Column */}
          <div>
            <h4 className="text-white font-bold text-[13px] uppercase tracking-wider mb-6">Patient Care</h4>
            <div className="flex flex-col gap-3 text-[12px] font-medium text-white/70">
              <a href="#" className="hover:text-brand-teal transition-colors">Find a Doctor</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Book an Appointment</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Preventive Health Packages</a>
              <a href="#" className="hover:text-brand-teal transition-colors">International Patients</a>
              <a href="#" className="hover:text-brand-teal transition-colors">Feedback & Grievances</a>
            </div>
            <div className="mt-6">
              <h4 className="text-white font-bold text-[13px] uppercase tracking-wider mb-3">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-teal transition-colors group">
                  <Facebook size={14} className="text-white group-hover:text-white transition-colors" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-teal transition-colors group">
                  <Twitter size={14} className="text-white group-hover:text-white transition-colors" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-teal transition-colors group">
                  <Linkedin size={14} className="text-white group-hover:text-white transition-colors" />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-teal transition-colors group">
                  <Instagram size={14} className="text-white group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright & Bottom Bar */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/50">
          <p>
            © {currentYear} ClearMedi Healthcare. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-4 font-medium">
            <a href="#" className="hover:text-white transition-colors">Disclaimer</a>
            <span className="opacity-30 hidden md:inline">|</span>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="opacity-30 hidden md:inline">|</span>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <span className="opacity-30 hidden md:inline">|</span>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
      
      {/* Absolute Bottom Disclaimer Ribbon */}
      <div className="w-full bg-[#051121] py-4 px-6 md:px-12 text-[9px] text-white/30 text-center flex flex-col items-center">
        <p className="max-w-[1200px]">
          Disclaimer: ClearMedi Healthcare provides healthcare services according to established protocols. Any health information provided on this website is for general educational purposes only and is not intended to substitute professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider.
        </p>
      </div>
    </footer>
  );
}
