"use client";

import Image from "next/image";
import Link from "next/link";
import { MouseEvent, MouseEventHandler } from "react";

import { useMainContext } from "@/providers/MainProvider";

export default function Cart() {
  const { cartItems, setCartItems, setShowCart } = useMainContext();

  //   setCount((prev) => prev + 1);
  const inc = (slug: string) =>
    setCartItems((prev) => {
      const newArr = [...prev];

      const index = newArr.findIndex((item) => item.slug === slug);

      if (index !== -1) newArr[index].quantity++;

      return newArr;
    });

  // setCount((prev) => (prev <= 1 ? 1 : prev - 1));
  const dec = (slug: string) =>
    setCartItems((prev) => {
      const newArr = [...prev];

      const index = newArr.findIndex((item) => item.slug === slug);

      if (index !== -1)
        newArr[index].quantity =
          newArr[index].quantity <= 1 ? 1 : newArr[index].quantity - 1;

      return newArr;
    });

  const handleHideCart: MouseEventHandler<HTMLDivElement> = (e: MouseEvent) => {
    if (
      // @ts-ignore
      e.target.classList[0] !== "cart" &&
      // @ts-ignore
      e.target.classList[0] !== "container"
    )
      return;

    setShowCart(false);
  };

  return (
    <div className="cart" onClick={handleHideCart}>
      <div className="container">
        <div className="cart-card">
          <div className="heading">
            <h6>CART ({cartItems.length})</h6>
            <button className="btn" onClick={() => setCartItems([])}>
              Remove All
            </button>
          </div>

          <div className="items">
            {cartItems.map((item) => (
              <div className="summary-item" key={item.slug}>
                <div>
                  <div className="image-layout">
                    <Image
                      height={40}
                      width={40}
                      alt={item.name}
                      src={item.image}
                    />
                  </div>
                  <div className="text-layout">
                    <h6>{item.name}</h6>
                    <p> ${item.price.toLocaleString()} </p>
                  </div>
                </div>
                <div className="count-container">
                  <button onClick={() => dec(item.slug)}> - </button>
                  {item.quantity}
                  <button onClick={() => inc(item.slug)}> + </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-container">
            <p className="left">total</p>
            <p className="right">$0</p>
          </div>
          <Link
            href="/checkout"
            className="primary"
            onClick={() => setShowCart(false)}
          >
            checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
