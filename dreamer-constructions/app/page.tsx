import CinematicExperience from "@/components/CinematicExperience";
import Navbar from "@/components/Navbar";
import ServicesShowcase from "@/components/ServicesShowcase";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-[#7bb5e3]">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Full-Screen Cinematic Scroll-Driven Experience (Sections 01 - 04) */}
      <CinematicExperience />

      {/* SECTION 05: HOW FIND CAN HELP YOU (Vertical Scrolling Interactive Showcase) */}
      <ServicesShowcase />

      {/* Editorial Continuation / Footer Section */}
      <section
        id="explore"
        className="relative z-30 bg-white text-neutral-900 py-32 px-6 sm:px-12 lg:px-24"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-neutral-200 pb-12 gap-8">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-neutral-500">
                Architectural Living
              </span>
              <h3 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900">
                Crafted for visionary living.
              </h3>
            </div>
            <p className="max-w-md text-neutral-600 text-sm sm:text-base leading-relaxed">
              Every curve, horizon, and elevation is curated to evoke harmony between
              timeless architecture and the natural atmospheric sky.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="p-8 rounded-2xl bg-neutral-50 border border-neutral-100 hover:shadow-md transition-shadow">
              <span className="text-2xl font-bold text-neutral-900">01</span>
              <h4 className="mt-4 text-xl font-semibold text-neutral-900">
                Iconic Horizons
              </h4>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Elevated penthouse designs floating above the morning clouds with
                panoramic skyline vistas.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-neutral-50 border border-neutral-100 hover:shadow-md transition-shadow">
              <span className="text-2xl font-bold text-neutral-900">02</span>
              <h4 className="mt-4 text-xl font-semibold text-neutral-900">
                Tailored Curation
              </h4>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Seamless guidance from elite property advisers who understand high-end
                architectural aesthetics.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-neutral-50 border border-neutral-100 hover:shadow-md transition-shadow">
              <span className="text-2xl font-bold text-neutral-900">03</span>
              <h4 className="mt-4 text-xl font-semibold text-neutral-900">
                Enduring Legacy
              </h4>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                Structures built to withstand generations with world-class materials and
                sustainable craftsmanship.
              </p>
            </div>
          </div>

          <div className="mt-24 pt-12 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-500">
            <p>© 2026 FIND Real Estate. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-black transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-black transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-black transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
