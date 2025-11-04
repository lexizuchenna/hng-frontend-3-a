import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import DisplaySection from "@/components/DisplaySection";
import SectionHeader from "@/components/SectionHeader";
import data from "@/constants/data";

export default function HeadPhones() {
  const headphones = data
    .filter(({ category }) => category === "headphones")
    .map((item) => ({
      title: item.name,
      src: item.image.desktop,
      overline: item.new ? "new product" : undefined,
      link: `/headphones/${item.slug}`,
      text: item.description,
    }));

  return (
    <main>
      <SectionHeader title="headphones" />
      {headphones.map((headphone, i) => (
        <DisplaySection key={headphone.title} {...headphone} invert={i === 1} />
      ))}
      <Categories />
      <Banner />
    </main>
  );
}
