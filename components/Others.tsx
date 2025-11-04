import Image from "next/image";
import Link from "next/link";
import React from "react";

type Props = {
  products: {
    slug: string;
    name: string;
    image: {
      mobile: string;
      tablet: string;
      desktop: string;
    };
  }[];
  category: string;
};

export default function Others({ products, category }: Props) {
  return (
    <section className="others">
      <div className="container">
        <h3>you may also like</h3>
        <div className="products">
          {products.map((product) => (
            <div className="product-container" key={product.name}>
              <div className="image-layout">
                <Image
                  height={193}
                  width={149}
                  alt={product.name}
                  src={product.image.desktop}
                />
              </div>
              <h5>{product.name}</h5>
              <Link className="primary" href={`/${category}/${product.slug}`}>
                see product
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
