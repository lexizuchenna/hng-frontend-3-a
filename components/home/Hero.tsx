"use client";

import { useDeviceType } from "@/hooks/useDevice";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const device = useDeviceType();

  return (
    <section
      className="hero"
      style={
        device === "desktop"
          ? {}
          : { backgroundImage: `url(/assets/home/${device}/image-hero.jpg)` }
      }
    >
      <div className="container">
        <div className="text-layout">
          <div>
            <p className="overline">new product</p>
            <h1>xx99 mark ii headphones</h1>
            <p>
              Experience natural, lifelike audio and exceptional build quality
              made for passionate music enthusiast
            </p>
            <Link
              href="/headphones/xx99-mark-two-headphones"
              className="primary"
            >
              see product
            </Link>
          </div>
        </div>
        <div className="image-layout">
          <Image
            alt="hero-headphone"
            src="/assets/headphone.svg"
            width={708}
            height="100"
          />
        </div>
      </div>
    </section>
  );
}
