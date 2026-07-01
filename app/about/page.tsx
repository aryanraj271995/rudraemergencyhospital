import AboutSection from "@/components/AboutSection";

export default function AboutPage() {
  return (
    <div className="pt-24 bg-white min-h-screen">
      <div className="bg-slate-50 py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading text-slate-900 mb-4">About Rudra Emergency Hospital</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Committed to providing world-class healthcare with state-of-the-art infrastructure and compassionate medical professionals.
          </p>
        </div>
      </div>
      
      <AboutSection />
      
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold font-heading mb-6">Our Mission</h2>
              <p className="text-blue-100 text-lg leading-relaxed">
                To provide high-quality, affordable, and compassionate healthcare services to all sections of society. We strive to continuously improve our clinical outcomes and patient safety, setting new benchmarks in medical excellence.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold font-heading mb-6">Our Vision</h2>
              <p className="text-blue-100 text-lg leading-relaxed">
                To be the most trusted healthcare partner in the region, recognized for our commitment to clinical excellence, innovative medical technologies, and ethical practices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
