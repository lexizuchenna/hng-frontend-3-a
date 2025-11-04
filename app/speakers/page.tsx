import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import DisplaySection from "@/components/DisplaySection";
import SectionHeader from "@/components/SectionHeader";
import data from "@/constants/data";

export default function Speakers() {
  const speakers = data
    .filter(({ category }) => category === "speakers")
    .map((item) => ({
      title: item.name,
      src: item.image.desktop,
      overline: item.new ? "new product" : undefined,
      link: `/speakers/${item.slug}`,
      text: item.description,
    }));

  return (
    <main>
      <SectionHeader title="speakers" />
      {speakers.map((speaker, i) => (
        <DisplaySection key={speaker.title} {...speaker} invert={i === 1} />
      ))}
      <Categories />
      <Banner />
    </main>
  );
}
