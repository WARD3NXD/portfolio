import Hero from "./src/components/Hero";
import SiteNavigation from "./src/components/SiteHeader";
import Stats from "./src/components/StatsBlock";

export default function Home() {

  return (
    // <div className="flex flex-col flex-1 items-center font-sans ">
      <main>

        {/* Navigation*/}
        <SiteNavigation />

        {/* Upper Part */}
        <Hero />

        {/* Stats Block */}
        <Stats />
        
      </main>
    // </div>
  );
}
