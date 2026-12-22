import Hero from "@/components/home/Hero/Hero";
import About from "@/components/home/About/About";
import Join from "@/components/home/Join/Join";
import Popular from "@/components/home/Popular/Popular";
import OurAuthors from "@/components/home/OurAuthors/OurAuthors";


export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Popular />
      <OurAuthors />
      <Join/>
    </>
  );
}