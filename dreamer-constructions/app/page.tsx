import CinematicExperience from "@/components/CinematicExperience";
import ConstructionTimeline from "@/components/ConstructionTimeline";
import FeaturedProperties from "@/components/FeaturedProperties";
import FinalCTA from "@/components/FinalCTA";
import HouseToPlanTransformation from "@/components/HouseToPlanTransformation";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import WhyChooseDreamer from "@/components/WhyChooseDreamer";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-[#7bb5e3]">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Full-Screen Cinematic Scroll-Driven Experience (Sections 01 - 04) */}
      <CinematicExperience />

      {/* SECTION 05: HOUSE TO FLOOR PLAN TRANSFORMATION */}
      <HouseToPlanTransformation />

      {/* SECTION 06: FEATURED PROPERTIES (Horizontal Scroll-Driven Showcase) */}
      <FeaturedProperties />

      {/* SECTION 07: ARCHITECTURAL CONSTRUCTION ANIMATION */}
      <ConstructionTimeline />

      {/* SECTION 08: WHY CHOOSE DREAMER (Dark Luxury Transition) */}
      <WhyChooseDreamer />

      {/* SECTION 08: HOW IT WORKS (Sticky Storytelling) */}
      <HowItWorks />

      {/* SECTION 09: CINEMATIC FINAL CALL TO ACTION */}
      <FinalCTA />

      {/* Dark Architectural Footer (Seamless continuation from FinalCTA #080808) */}
      <footer
        id="contact"
        className="relative z-30 bg-[#080808] text-neutral-200 pt-20 pb-14 px-6 sm:px-12 lg:px-20 border-t border-white/10"
      >
        <div
          id="explore"
          className="max-w-7xl mx-auto flex flex-col gap-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
            <div className="md:col-span-6 space-y-4">
              <span className="text-xl font-black tracking-tight uppercase text-white">
                DREAMER
              </span>
              <p className="max-w-md text-sm text-neutral-400 font-light leading-relaxed">
                Architectural residences and private real estate advisory shaped by light,
                proportion, and enduring craft.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-500 font-medium">
                Navigation
              </p>
              <ul className="space-y-2 text-neutral-300 font-light">
                <li>
                  <a href="#properties" className="hover:text-white transition-colors">
                    Featured Properties
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    Why Dreamer
                  </a>
                </li>
                <li>
                  <a href="#cta" className="hover:text-white transition-colors">
                    Private Advisory
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3 text-sm">
              <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-500 font-medium">
                Inquiries
              </p>
              <ul className="space-y-2 text-neutral-300 font-light">
                <li>
                  <a
                    href="mailto:advisory@dreamerrealestate.com"
                    className="hover:text-white transition-colors"
                  >
                    advisory@dreamerrealestate.com
                  </a>
                </li>
                <li className="text-neutral-400">Private Consultations by Appointment</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-500">
            <p>© 2026 Dreamer Real Estate. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-neutral-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-neutral-300 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
