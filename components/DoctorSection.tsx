"use client";

import { Award, Stethoscope, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DoctorSection() {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center space-x-2 px-3 py-1 rounded-full bg-blue-100 text-primary font-medium text-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span>Chief Medical Officer</span>
          </div>
          <h2 className="text-4xl font-bold font-heading text-slate-900 mb-4">Meet Our Expert Doctor</h2>
          <p className="text-lg text-slate-600">
            Led by one of the most distinguished medical professionals, ensuring you receive the highest standard of clinical excellence.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Doctor Image */}
            <div className="relative bg-slate-200 aspect-[3/4] md:aspect-auto">
              <img 
                src="https://res.cloudinary.com/dsfvszjbk/image/upload/v1782908638/WhatsApp_Image_2026-07-01_at_5.49.46_PM_naq9ul.jpg" 
                alt="Dr. Avinash Singh" 
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent flex items-end p-8 z-10">
              </div>
            </div>

            {/* Doctor Details */}
            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
              <h3 className="text-3xl lg:text-4xl font-bold font-heading text-slate-900 mb-2">Dr. Avinash Singh</h3>
              <p className="text-xl text-primary font-medium mb-6">MBBS, MD</p>
              
              <div className="mb-8">
                <p className="text-slate-600 leading-relaxed">
                  Dr. Avinash Singh is a highly esteemed General Physician & Surgeon with years of dedicated experience in handling complex medical emergencies and surgeries. His commitment to patient-centric care has made him a trusted name in the medical community.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                    <Stethoscope className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Specialization</h4>
                    <p className="text-sm text-slate-600 mt-1">General Physician & Surgeon</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-accent flex-shrink-0">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Experience</h4>
                    <p className="text-sm text-slate-600 mt-1">15+ Years of Clinical Excellence</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-10">
                <h4 className="font-bold text-slate-900 text-lg mb-4">Areas of Expertise:</h4>
                <div className="flex flex-wrap gap-2">
                  {["Emergency Medicine", "General Surgery", "Gastro Care", "Liver Care", "Kidney Care"].map((item) => (
                    <span key={item} className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <Link
                  href="/appointment"
                  className="inline-flex items-center justify-center space-x-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl w-full sm:w-auto group"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
