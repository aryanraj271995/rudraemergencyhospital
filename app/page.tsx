import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import DoctorSection from "@/components/DoctorSection";
import DepartmentsSection from "@/components/DepartmentsSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <DepartmentsSection />
      <DoctorSection />
      
      {/* Appointment CTA Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-900 opacity-95"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-20 blur-3xl rounded-full mix-blend-screen translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400 opacity-20 blur-3xl rounded-full mix-blend-screen -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center justify-center space-x-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-medium text-sm mb-6 backdrop-blur-sm">
            <span className="text-xl">📅</span>
            <span>Appointment CTA</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold font-heading text-white mb-6 leading-tight">
            Book Your Appointment Today
          </h2>
          
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Consult with <span className="font-semibold text-white">Dr. Avinash Singh</span> for expert medical advice and quality healthcare. Your well-being is our priority.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="/appointment"
              className="bg-white text-primary px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:bg-slate-50 hover:scale-105 transition-all duration-300 w-full sm:w-auto"
            >
              Book an Appointment
            </a>
            
            <div className="flex flex-col items-center sm:items-start text-white">
              <span className="text-sm text-blue-200 mb-1">Or Call Now:</span>
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <a href="tel:+917546876220" className="bg-accent text-white px-6 py-3 rounded-xl font-bold shadow-xl hover:bg-emerald-400 hover:scale-105 transition-all duration-300">
                  +91 7546876220
                </a>
                <span className="text-blue-200 font-bold hidden sm:inline">/</span>
                <a href="tel:+916386872705" className="bg-white/10 border border-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-bold shadow-xl hover:bg-white/20 hover:scale-105 transition-all duration-300">
                  +91 6386872705
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Google Map Integration */}
      <section className="h-[400px] md:h-[500px] w-full relative">
        <iframe 
          src="https://www.google.com/maps?q=26.8023,84.5074+(Rudra+Emergency+Hospital)&t=&z=15&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Rudra Emergency Hospital Location"
          className="w-full h-full grayscale-[20%] contrast-125 hover:grayscale-0 transition-all duration-700"
        ></iframe>
      </section>
    </>
  );
}
