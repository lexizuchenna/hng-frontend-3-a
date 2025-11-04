import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    name: "earphones",
    link: "/earphones",
    image: "/assets/shared/desktop/image-category-thumbnail-earphones.png",
  },
  {
    name: "headphones",
    link: "/headphones",
    image: "/assets/shared/desktop/image-category-thumbnail-headphones.png",
  },
  {
    name: "speakers",
    link: "/speakers",
    image: "/assets/shared/desktop/image-category-thumbnail-speakers.png",
  },
];

export default function Categories({ onClick }: { onClick?: () => void }) {
  return (
    <section className="categories">
      <div className="container">
        {categories.map((cat) => (
          <div className="category" key={cat.name}>
            <Image
              src={cat.image}
              width={125}
              height={125}
              alt={cat.name}
              className="cat-image"
            />
            <h6>{cat.name}</h6>
            <Link href={cat.link} className="btn" onClick={onClick}>
              Shop{" "}
              <Image
                width={5}
                height={10}
                src="/assets/shared/desktop/icon-arrow-right.svg"
                alt="right arrow"
              />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
