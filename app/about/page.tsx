
import Founder from "@/components/about/Founder";
import Hero from "@/components/about/Hero";
import WhyChooseUs from "@/components/about/Whyus";
import MissionPage from "@/components/about/MissionPage";
import WhoWeAre from "@/components/about/Who-we-are";


export default function AboutPage() {
  return (
    <main className="about-page">
      <Hero />
      <WhoWeAre />
      <MissionPage/>
      <WhyChooseUs />
      <Founder />
      {/* <OurStory /> */}
      {/* <Discover /> */}
    </main>
  );
}
