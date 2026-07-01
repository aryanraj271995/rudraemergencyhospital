"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 mb-4">Contact Us</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We are here to help you 24/7. Reach out to us for emergencies, appointments, or any medical inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {[
            { icon: Phone, title: "Phone", details: "+91 7546876220 (Emergency)\n+91 6386872705 (Reception)" },
            { icon: Mail, title: "Email", details: "rudraemergencyhospital@gmail.com" },
            { icon: MapPin, title: "Location", details: "Main Road, Bettiah\nBihar - 845438, India" }
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-primary mb-6">
                <item.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 whitespace-pre-line">{item.details}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12">
            <h2 className="text-3xl font-bold font-heading text-slate-900 mb-6">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"></textarea>
              </div>
              <button className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all shadow-md">
                <span>Send Message</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
          <div className="bg-slate-200 h-[500px] lg:h-auto relative flex items-center justify-center overflow-hidden">
            <iframe 
              src="https://www.google.com/maps?q=26.8023,84.5074+(Rudra+Emergency+Hospital)&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '100%' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Rudra Emergency Hospital Location"
              className="absolute inset-0 w-full h-full grayscale-[20%] contrast-125 hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
        </div>
        
      </div>
    </div>
  );
}
