import DoctorSection from "@/components/DoctorSection";

export default function DoctorPage() {
  return (
    <div className="pt-24 bg-slate-50 min-h-screen">
      <div className="bg-white py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 mb-4">Our Medical Experts</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Meet our highly qualified and experienced medical professionals dedicated to providing the best healthcare.
          </p>
        </div>
      </div>
      
      <DoctorSection />
    </div>
  );
}
