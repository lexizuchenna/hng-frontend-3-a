import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import Hero from "@/components/home/Hero";
import Showcase from "@/components/home/Showcase";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <Showcase />
      <Banner />
    </>
  );
}
