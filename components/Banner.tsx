"use client";

import Image from "next/image";
import { useDeviceType } from "@/hooks/useDevice";

export default function Banner() {
  const device = useDeviceType();
  return (
    <section className="banner">
      <div className="container">
        <div className="text-layout">
          <h2>
            bringing you the <span>best</span> audio gear
          </h2>
          <p>
            Located at the heart of New York City, Audiophile is the premier
            store for high end headphones, earphones, speakers, and audio
            accessories. We have a large showroom and luxury demonstration rooms
            available for you to browse and experience a wide range of our
            products. Stop by our store to meet some of the fantastic people who
            make Audiophile the best place to buy your portable audio equipment.
          </p>
        </div>
        <div className="image-layout">
          <Image
            src={`/assets/shared/${device}/image-best-gear.jpg`}
            width={540}
            height={588}
            alt="audio gear"
          />
        </div>
      </div>
    </section>
  );
}
