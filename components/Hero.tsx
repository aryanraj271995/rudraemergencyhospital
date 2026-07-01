"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, PhoneCall, ShieldPlus, Activity } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-40 lg:pt-48 pb-20 overflow-hidden bg-gradient-to-br from-blue-50/50 via-slate-50 to-emerald-50/30">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full mix-blend-multiply" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-accent/5 to-transparent rounded-tr-full mix-blend-multiply" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pb-10 lg:pb-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm text-sm font-medium text-primary border border-primary/10">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
              <span>24/7 Emergency Care Available</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-extrabold font-heading text-slate-900 leading-tight tracking-tight">
              Premium Healthcare, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
                Compassionate Care.
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              Experience world-class medical facilities with our expert team of doctors. 
              Your health and well-being are our highest priorities at Rudra Emergency Hospital.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link
                href="/appointment"
                className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 group"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="tel:+917546876220"
                className="bg-white/80 backdrop-blur-md hover:bg-white text-slate-900 border border-slate-200/50 px-8 py-4 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md flex items-center justify-center space-x-2"
              >
                <PhoneCall className="h-5 w-5 text-secondary" />
                <span>Emergency Call</span>
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
              <div>
                <p className="text-3xl font-bold text-primary font-heading">15+</p>
                <p className="text-sm text-slate-500 font-medium mt-1">Expert Doctors</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary font-heading">24/7</p>
                <p className="text-sm text-slate-500 font-medium mt-1">Emergency</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary font-heading">10k+</p>
                <p className="text-sm text-slate-500 font-medium mt-1">Happy Patients</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Image/Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full opacity-10 animate-pulse" />
              <div className="absolute inset-4 bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 p-2">
                <div className="w-full h-full bg-slate-100 rounded-2xl relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-transparent z-10" />
                  <img 
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop" 
                    alt="Premium Hospital Facility" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-8 top-1/4 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-primary">
                  <ShieldPlus className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Certified</p>
                  <p className="font-bold text-slate-900">Hospital</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-4 bottom-1/4 bg-white p-4 rounded-xl shadow-xl border border-slate-100 flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-accent">
                  <Activity className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Advanced</p>
                  <p className="font-bold text-slate-900">ICU & IPD</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
