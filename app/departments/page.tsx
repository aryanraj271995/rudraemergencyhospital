import DepartmentsSection from "@/components/DepartmentsSection";

export default function DepartmentsPage() {
  return (
    <div className="pt-24 bg-white min-h-screen">
      <div className="bg-slate-50 py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 mb-4">Our Departments</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive healthcare services under one roof. We offer specialized treatments across various medical disciplines.
          </p>
        </div>
      </div>
      
      <DepartmentsSection />
    </div>
  );
}
