import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import Navigation from "@/components/Navigation";
import LuxuryExperience from "@/components/LuxuryExperience";

export default function Home() {
  return (
    <SmoothScrollProvider>
      <main className="relative min-h-screen bg-[#0a0a08] overflow-x-hidden selection:bg-[#c9a86a] selection:text-[#0a0a08]">
        <Navigation />
        <LuxuryExperience />
      </main>
    </SmoothScrollProvider>
  );
}
