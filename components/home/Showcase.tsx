"use client";

import { useDeviceType } from "@/hooks/useDevice";
import Image from "next/image";
import Link from "next/link";

export default function Showcase() {
  const device = useDeviceType();

  return (
    <>
      <section className="zx9">
        <div className="container">
          <div className="image-layout">
            <Image
              alt="zx9 speaker"
              src={
                device !== "desktop"
                  ? `/assets/home/${device}/image-speaker-zx9.png`
                  : `/assets/home/desktop/image-removebg-preview.png`
              }
              width={410.23}
              height={493}
            />
          </div>
          <div className="text-layout">
            <div>
              <h1>zx9 speaker</h1>
              <p>
                Experience natural, lifelike audio and exceptional build quality
                made for passionate music enthusiast
              </p>
              <Link href="/speakers/zx9-speaker" className="primary">
                see product
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="zx7">
        <div
          className="container"
          style={{
            backgroundImage: `url("/assets/home/${device}/image-speaker-zx7.jpg")`,
          }}
        >
          <div className="text-layout">
            <div>
              <h4>zx7 speaker</h4>
              <Link href="/speakers/zx7-speaker" className="secondary">
                see product
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="yx1">
        <div className="container">
          <div className="image-layout">
            <Image
              alt="hero-headphone"
              src={`/assets/home/${device}/image-earphones-yx1.jpg`}
              width={540}
              height="320"
            />
          </div>
          <div className="text-layout">
            <div>
              <h4>yx1 earphones</h4>
              <Link href="/earphones/yx1-earphones" className="secondary">
                see product
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
