"use client";

import { useDeviceType } from "@/hooks/useDevice";
import Image from "next/image";

export default function Gallery({
  image1,
  image2,
  image3,
}: {
  image1: { desktop: string; mobile: string; tablet: string };
  image2: { desktop: string; mobile: string; tablet: string };
  image3: { desktop: string; mobile: string; tablet: string };
}) {
  const device = useDeviceType();
  return (
    <section className="gallery">
      <div className="container">
        <div className="div1">
          <Image
            height={592}
            width={635}
            alt="gallery-image-1"
            src={image1[device]}
          />
        </div>
        <div className="div2">
          <Image
            height={280}
            width={445}
            alt="gallery-image-2"
            src={image2[device]}
          />
        </div>
        <div className="div3">
          <Image
            height={280}
            width={445}
            alt="gallery-image-3"
            src={image3[device]}
          />
        </div>
      </div>
    </section>
  );
}
