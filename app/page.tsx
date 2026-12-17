
import Blog from "@/components/about/Blog";
import Founder from "@/components/about/Founder";
import About from "@/components/home/About";
import Camera from "@/components/home/Camera";
import Expedition from "@/components/home/Expedition";
import Featured from "@/components/home/Featured";
import Hero from "@/components/home/Hero";
import ImageDivider from "@/components/home/ImageDivider";
import Testimonials from "@/components/home/Testimonials";
import TopDetination from "@/components/home/TopDetination";
import TripSearchBar from "@/components/home/TripSearchBar";

export default function Home() {
  return (
    <main>
      <Hero />
      {/* <TripSearchBar /> */}
      {/* <About /> */}
      <Founder/>
      <TopDetination />
      <Featured />
      <ImageDivider src={"/images/mountain.png"}/>
      <Expedition />
      {/* <Camera/> */}
      <Testimonials />
      <Blog/>
    </main>
  );
}
