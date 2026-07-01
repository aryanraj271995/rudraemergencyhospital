import Link from "next/link";
import { Phone, Mail, MapPin, Globe, MessageCircle, AtSign, Share2, ArrowRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f172a] text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-3">
              <img
                src="https://res.cloudinary.com/dsfvszjbk/image/upload/v1782908153/AS_logoo_torik7.png"
                alt="Rudra Emergency Hospital Logo"
                className="h-12 w-auto object-contain brightness-0 invert"
              />
              <div className="flex flex-col">
                <span className="text-xl font-bold font-heading leading-none text-white">Rudra</span>
                <span className="text-sm font-medium text-slate-400 leading-none">Emergency Hospital</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">
              Providing world-class healthcare with 24/7 emergency services, advanced technology, and compassionate care to ensure the well-being of our community.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <AtSign className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary transition-colors text-white">
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold font-heading text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {["Home", "About Hospital", "Our Doctors", "Gallery", "Contact Us", "Careers"].map((item) => (
                <li key={item}>
                  <Link href="#" className="flex items-center hover:text-white transition-colors group">
                    <ArrowRight className="h-4 w-4 mr-2 text-primary group-hover:translate-x-1 transition-transform" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div>
            <h3 className="text-white font-bold font-heading text-lg mb-6 relative inline-block">
              Departments
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-3">
              {["24/7 Emergency", "General Medicine", "General Surgery", "Gastro Care", "ICU & IPD", "Laboratory"].map((item) => (
                <li key={item}>
                  <Link href="#" className="flex items-center hover:text-white transition-colors group">
                    <ArrowRight className="h-4 w-4 mr-2 text-primary group-hover:translate-x-1 transition-transform" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold font-heading text-lg mb-6 relative inline-block">
              Contact Us
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-accent rounded-full"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-accent mr-3 mt-1 flex-shrink-0" />
                <span>Rudra Emergency Hospital, Main Road, Bettiah, Bihar - 845438</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+917546876220" className="hover:text-white">+91 7546876220 (Emergency)</a>
                  <a href="tel:+916386872705" className="hover:text-white">+91 6386872705 (Reception)</a>
                </div>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                <a href="mailto:rudraemergencyhospital@gmail.com" className="hover:text-white">rudraemergencyhospital@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {currentYear} Rudra Emergency Hospital. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
