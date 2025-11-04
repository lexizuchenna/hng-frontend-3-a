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

export default async function HeadPhoneDetail({ params }: Props) {
  const { slug } = await params;

  const headphone = data.find((z) => z.slug === slug);

  if (!headphone) return <h1>Head with slug {slug} not found </h1>;

  const detailHeaderProps = {
    title: headphone.name,
    src: headphone.image,
    text: headphone.description,
    price: headphone.price,
    slug: headphone.slug,
    cartImg: headphone.cartImage,
  };

  const images = {
    image1: headphone.gallery.third,
    image2: headphone.gallery.first,
    image3: headphone.gallery.second,
  };
  return (
    <main>
      <DetailHeader {...detailHeaderProps} />
      <FeaturesSection {...headphone} />
      <Gallery {...images} />
      <Others category="headphones" products={headphone.others} />
      <Categories />
      <Banner />
    </main>
  );
}
