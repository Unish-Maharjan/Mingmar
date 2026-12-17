
import Hero from "@/components/about/Hero";
import WhyChooseUs from "@/components/about/Whyus";
import OurMission from "@/components/about/OurMission";
import OurVision from "@/components/about/OurVision";
import HisPhilosophy from "@/components/about/HisPhilosophy";
import WhoWeAre from "@/components/about/Who-we-are";
import BeyondMountain from "@/components/about/Beyond-mountain";
import Blog from "@/components/about/Blog";
import AboutDocument from "@/components/about/AboutDocument";
import Camera from "@/components/home/Camera";
import ImageDivider from "@/components/home/ImageDivider";


export default function AboutPage() {
  return (
    <main className="about-page">
      <Hero />
      <WhoWeAre />
      <Camera/>
     
      <WhyChooseUs />
      <OurMission />
      <ImageDivider src={"/images/about.png"} className="grayscale"/>
      <OurVision />
      <HisPhilosophy />
      <BeyondMountain/>
      <AboutDocument />
      <Blog />
      {/* <OurStory /> */}
      {/* <Discover /> */}
    </main>
  );
}
