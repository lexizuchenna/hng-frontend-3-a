"use client";

import { useDeviceType } from "@/hooks/useDevice";
import Image from "next/image";
import Link from "next/link";

type Props = {
  overline?: string;
  title: string;
  src: string;
  text: string;
  link: string;
  invert?: boolean;
};

export default function DisplaySection({
  overline,
  title,
  src,
  text,
  link,
  invert,
}: Props) {
  const device = useDeviceType();
  return (
    <section className="display-section">
      <div
        className="container"
        style={
          device === "desktop"
            ? { flexDirection: invert ? "row-reverse" : "row" }
            : {}
        }
      >
        <div className="image-layout">
          <Image src={src} alt={title} height={380} width={290} />
        </div>
        <div className="text-layout">
          {overline && <p className="overline">{overline}</p>}
          <h2>{title}</h2>
          <p className="paragraph">{text}</p>
          <Link href={link} className="primary">
            see product
          </Link>
        </div>
      </div>
    </section>
  );
}
