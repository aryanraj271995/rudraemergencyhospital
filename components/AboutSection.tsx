"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AboutSection() {
  const features = [
    "24/7 Emergency Services",
    "Highly Experienced Doctors",
    "Modern Medical Technology",
    "Advanced ICU & IPD Facilities",
    "Comprehensive Patient Care",
    "In-house Pharmacy & Labs"
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-100 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2000&auto=format&fit=crop" 
                alt="Modern Hospital Facility" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs hidden md:block">
              <div className="flex items-center space-x-4 mb-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200" />
                  ))}
                </div>
                <div className="text-sm font-bold text-slate-900">10k+ Patients</div>
              </div>
              <p className="text-sm text-slate-500">Trusted by thousands of families in Bihar.</p>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-primary font-medium text-sm">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <span>About Our Hospital</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold font-heading text-slate-900 leading-tight">
              A Legacy of <span className="text-primary">Excellence</span> in Medical Care
            </h2>
            
            <p className="text-lg text-slate-600 leading-relaxed">
              Rudra Emergency Hospital is a premier healthcare institution dedicated to providing comprehensive and compassionate medical services. Equipped with state-of-the-art technology and a team of distinguished medical professionals, we ensure the highest standards of patient care.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-slate-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <Link
                href="/about"
                className="inline-flex items-center space-x-2 text-primary font-semibold hover:text-primary/80 transition-colors group"
              >
                <span>Discover More About Us</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
