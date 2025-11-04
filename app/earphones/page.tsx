"use client";

import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import DisplaySection from "@/components/DisplaySection";
import SectionHeader from "@/components/SectionHeader";
import data from "@/constants/data";
import { useDeviceType } from "@/hooks/useDevice";

export default function HeadPhones() {
  const device = useDeviceType();
  const earphones = data
    .filter(({ category }) => category === "earphones")
    .map((item) => ({
      title: item.name,
      src: item.image[device],
      overline: item.new ? "new product" : undefined,
      link: `/earphones/${item.slug}`,
      text: item.description,
    }));

  return (
    <main>
      <SectionHeader title="earphones" />
      {earphones.map((earphone, i) => (
        <DisplaySection key={earphone.title} {...earphone} invert={i === 1} />
      ))}
      <Categories />
      <Banner />
    </main>
  );
}
