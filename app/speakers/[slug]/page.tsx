import Banner from "@/components/Banner";
import Categories from "@/components/Categories";
import DetailHeader from "@/components/DetailHeader";
import FeaturesSection from "@/components/FeaturesSection";
import Gallery from "@/components/Gallery";
import Others from "@/components/Others";

import data from "@/constants/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function SpeakerDetail({ params }: Props) {
  const { slug } = await params;

  const speaker = data.find((z) => z.slug === slug);

  if (!speaker) return <h1>Head with slug {slug} not found </h1>;

  const detailHeaderProps = {
    title: speaker.name,
    src: speaker.image,
    text: speaker.description,
    price: speaker.price,
    slug: speaker.slug,
    cartImg: speaker.cartImage,
  };

  const images = {
    image1: speaker.gallery.third,
    image2: speaker.gallery.first,
    image3: speaker.gallery.second,
  };
  return (
    <main>
      <DetailHeader {...detailHeaderProps} />
      <FeaturesSection {...speaker} />
      <Gallery {...images} />
      <Others category="speakers" products={speaker.others} />
      <Categories />
      <Banner />
    </main>
  );
}
