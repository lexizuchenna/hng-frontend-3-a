import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  const socialIcons = [
    {
      src: "/assets/shared/desktop/icon-facebook.svg",
      alt: "facebook",
      href: "https://facebook.com",
    },
    {
      src: "/assets/shared/desktop/icon-twitter.svg",
      alt: "twitter.com",
      href: "https://twitter.com",
    },
    {
      src: "/assets/shared/desktop/icon-instagram.svg",
      alt: "instagram",
      href: "https://instagram.com",
    },
  ];
  return (
    <footer>
      <div className="container">
        <div className="footer-line"></div>
        <section className="nav">
          <Link href={"/"}>
            <Image
              height={25}
              width={143}
              alt="audiophile logo"
              src="/assets/logo.svg"
            />
          </Link>

          <nav>
            <ul>
              <li>
                <Link href="/">home</Link>
              </li>
              <li>
                <Link href="/headphones">headphones</Link>
              </li>
              <li>
                <Link href="/speakers">speakers</Link>
              </li>
              <li>
                <Link href="/earphones">earphones</Link>
              </li>
            </ul>
          </nav>
        </section>
        <section className="text">
          <p>
            Audiophile is an all in one stop to fulfill your audio needs. We're
            a small team of music lovers and sound specialists who are devoted
            to helping you get the most out of personal audio. Come and visit
            our demo facility - we’re open 7 days a week.
          </p>
        </section>

        <div className="footnote">
          <section className="copyright">
            <p>Copyright 2021. All Rights Reserved</p>
          </section>

          <section className="social-icons">
            {socialIcons.map((icon) => (
              <Image height={24} width={24} key={icon.alt} {...icon} />
            ))}
          </section>
        </div>
      </div>
    </footer>
  );
}
