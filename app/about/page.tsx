
import Hero from "@/components/about/Hero";
import WhyChooseUs from "@/components/about/Whyus";
import MissionPage from "@/components/about/MissionPage";
import HisPhilosophy from "@/components/about/HisPhilosophy";
import WhoWeAre from "@/components/about/Who-we-are";
import BeyondMountain from "@/components/about/Beyond-mountain";
import Blog from "@/components/about/Blog";


export default function AboutPage() {
  return (
    <main className="about-page">
      <Hero />
      <WhoWeAre />
     
      <MissionPage/>
      <WhyChooseUs />
      <HisPhilosophy />
      <BeyondMountain/>
      <Blog />
      {/* <OurStory /> */}
      {/* <Discover /> */}
    </main>
  );
}
