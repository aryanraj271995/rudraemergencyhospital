"use client";

import { motion } from "framer-motion";
import { Activity, Heart, ShieldPlus, Brain, Pill, Stethoscope, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function DepartmentsSection() {
  const departments = [
    {
      title: "Emergency",
      description: "24/7 dedicated trauma and emergency care center with life-saving equipment.",
      icon: Activity,
      color: "text-red-500",
      bg: "bg-red-50",
    },
    {
      title: "General Medicine",
      description: "Comprehensive primary and specialized care for all medical conditions.",
      icon: Stethoscope,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      title: "General Surgery",
      description: "Advanced surgical procedures performed by highly skilled surgeons.",
      icon: ShieldPlus,
      color: "text-indigo-500",
      bg: "bg-indigo-50",
    },
    {
      title: "Gastro Care",
      description: "Expert diagnosis and treatment for digestive and gastrointestinal disorders.",
      icon: Heart,
      color: "text-emerald-500",
      bg: "bg-emerald-50",
    },
    {
      title: "Liver & Kidney Care",
      description: "Specialized care and dialysis facilities for hepatic and renal health.",
      icon: Pill,
      color: "text-purple-500",
      bg: "bg-purple-50",
    },
    {
      title: "ICU & IPD",
      description: "State-of-the-art intensive care units for critical patient monitoring.",
      icon: Brain,
      color: "text-amber-500",
      bg: "bg-amber-50",
    },
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-6 md:space-y-0">
          <div className="max-w-2xl">
            <div className="inline-flex items-center justify-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-primary font-medium text-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <span>Our Specialities</span>
            </div>
            <h2 className="text-4xl font-bold font-heading text-slate-900 mb-4">Centers of Excellence</h2>
            <p className="text-lg text-slate-600">
              We provide highly specialized medical treatments across various disciplines to ensure the best healthcare outcomes.
            </p>
          </div>
          <div>
            <Link
              href="/departments"
              className="inline-flex items-center text-primary font-bold hover:text-primary/80 transition-colors group"
            >
              <span>View All Departments</span>
              <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.map((dept, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-slate-50 to-transparent rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
              
              <div className={`w-16 h-16 rounded-2xl ${dept.bg} ${dept.color} flex items-center justify-center mb-6 shadow-inner`}>
                <dept.icon className="h-8 w-8" />
              </div>
              
              <h3 className="text-xl font-bold font-heading text-slate-900 mb-3 group-hover:text-primary transition-colors">
                {dept.title}
              </h3>
              
              <p className="text-slate-600 mb-6 line-clamp-3">
                {dept.description}
              </p>
              
              <Link
                href={`/departments`}
                className="inline-flex items-center text-sm font-semibold text-slate-700 group-hover:text-primary transition-colors"
              >
                Learn More
                <ArrowRight className="h-4 w-4 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
