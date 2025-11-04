"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { useMainContext } from "@/providers/MainProvider";
import { useDeviceType } from "@/hooks/useDevice";

type Props = {
  title: string;
  src: { desktop: string; mobile: string; tablet: string };
  text: string;
  price: number;
  slug: string;
  cartImg: string;
};

export default function DetailHeader({
  title,
  src,
  text,
  price,
  slug,
  cartImg,
}: Props) {
  const router = useRouter();
  const [count, setCount] = useState<number>(1);
  const { setCartItems, cartItems } = useMainContext();
  const device = useDeviceType();

  const inc = () => setCount((prev) => prev + 1);
  const dec = () => setCount((prev) => (prev <= 1 ? 1 : prev - 1));

  const updateCartItem = () => {
    try {
      const index = cartItems.findIndex((item) => item.slug === slug);

      if (index !== -1) {
        setCartItems((prev) => {
          const newArr = [...prev];

          newArr[index].quantity = count;

          return newArr;
        });
      }
    } catch (error) {
      console.error("error updating cart item: ", error);
    }
  };

  useEffect(() => {
    updateCartItem();
  }, [count]);

  const addItemToCart = () =>
    setCartItems((prev) => [
      ...prev,
      {
        name: title.split(" ")[0],
        quantity: count,
        price,
        image: cartImg,
        slug,
      },
    ]);

  return (
    <section className="detail-header">
      <div className="container">
        <button className="back-btn" onClick={() => router.back()}>
          Go Back
        </button>
        <div className="header-layout">
          <div className="image-layout">
            <Image src={src[device]} alt={title} height={380} width={290} />
          </div>
          <div className="text-layout">
            <h2>{title}</h2>
            <p className="paragraph">{text}</p>
            <h6 className="price">$ {price}</h6>
            <div className="buttons">
              <div className="count-container">
                <button onClick={dec}> - </button>
                {count}
                <button onClick={inc}> + </button>
              </div>
              <button className="primary" onClick={addItemToCart}>
                add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
