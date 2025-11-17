import Header from "@/components/Header";
import Hero from "@/components/Hero";
import DownloadApp from "@/components/DownloadApp";
import WhatWeOffer from "@/components/WhatWeOffer";
import ExploreProjects from "@/components/ExploreProjects";
import Testimonials from "@/components/Testimonials";
import JoinInnovation from "@/components/JoinInnovation";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <DownloadApp />
      <WhatWeOffer />
      <ExploreProjects />
      <Testimonials />
      <JoinInnovation />
      <Footer />
    </main>
  );
}

