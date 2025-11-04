"use client";

import Image from "next/image";
import Link from "next/link";

import { useMainContext } from "@/providers/MainProvider";

export default function Header() {
  const { setShowSidebar, setShowCart } = useMainContext();
  return (
    <header>
      <div className="container">
        <div className="logo">
          <Image
            width={16}
            height={15}
            alt="hambugger"
            src="/assets/hamburger.svg"
            className="desktop-hidden menu"
            onClick={() => setShowSidebar((prev) => !prev)}
          />
          <Link href="/">
            <Image
              height={25}
              width={143}
              alt="audiophile logo"
              src="/assets/logo.svg"
            />
          </Link>
        </div>
        <nav className="tab-hidden">
          <ul>
            <li>
              <Link href="/">home</Link>
            </li>
            <li>
              {" "}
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
        <div onClick={() => setShowCart(true)}>
          <Image
            src="/assets/carts.svg"
            height={20}
            width={23.33}
            alt="cart logo"
          />
        </div>
      </div>
      <div className="line"></div>
    </header>
  );
}
