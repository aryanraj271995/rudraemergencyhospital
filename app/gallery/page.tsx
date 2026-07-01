"use client";

import { motion } from "framer-motion";

export default function GalleryPage() {
  const images = [
    { category: "Facilities", title: "Modern ICU", src: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop" },
    { category: "Exterior", title: "Hospital Building", src: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=2000&auto=format&fit=crop" },
    { category: "Facilities", title: "Operation Theatre", src: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=2000&auto=format&fit=crop" },
    { category: "Rooms", title: "Private Ward", src: "https://images.unsplash.com/photo-1587351021759-3e566d6af7bf?q=80&w=2000&auto=format&fit=crop" },
    { category: "Facilities", title: "24/7 Pharmacy", src: "https://images.unsplash.com/photo-1576602976047-174e57a47881?q=80&w=2000&auto=format&fit=crop" },
    { category: "Staff", title: "Our Medical Team", src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2000&auto=format&fit=crop" },
  ];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 mb-4">Hospital Gallery</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Take a virtual tour of our state-of-the-art facilities, modern equipment, and comfortable patient rooms.
          </p>
        </div>

        <div className="flex justify-center space-x-4 mb-12 overflow-x-auto pb-4">
          {["All", "Facilities", "Rooms", "Exterior", "Staff"].map((tab, idx) => (
            <button 
              key={tab} 
              className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${idx === 0 ? "bg-primary text-white shadow-md" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-200 mb-4 shadow-sm group-hover:shadow-xl transition-all duration-300">
                <img src={item.src} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-accent text-sm font-bold mb-1">{item.category}</span>
                  <h3 className="text-white text-lg font-bold font-heading">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </div>
  );
}
