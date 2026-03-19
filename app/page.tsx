import ScrollySection from "@/components/ScrollySection";
import Portfolio from "@/components/Portfolio";
import Experience from "@/components/Experience";

export default function Home() {
  return (
    <main className="w-full relative bg-[#121212]">
      <ScrollySection />
      <Portfolio />
      <Experience />
    </main>
  );
}
