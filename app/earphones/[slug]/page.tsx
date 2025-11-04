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

export default async function EarPhoneDetail({ params }: Props) {
  const { slug } = await params;

  const earphone = data.find((z) => z.slug === slug);

  if (!earphone) return <h1>Head with slug {slug} not found </h1>;

  const detailHeaderProps = {
    title: earphone.name,
    src: earphone.image,
    text: earphone.description,
    price: earphone.price,
    slug: earphone.slug,
    cartImg: earphone.cartImage,
  };

  const images = {
    image1: earphone.gallery.third,
    image2: earphone.gallery.first,
    image3: earphone.gallery.second,
  };
  return (
    <main>
      <DetailHeader {...detailHeaderProps} />
      <FeaturesSection {...earphone} />
      <Gallery {...images} />
      <Others category="earphones" products={earphone.others} />
      <Categories />
      <Banner />
    </main>
  );
}
