import type { Metadata } from "next";

// @ts-ignore
import "@/styles/style.css";
import { MainProvider } from "@/providers/MainProvider";
import { Convex } from "@/providers/Convex";

export const metadata: Metadata = {
  title: "Audiophile | Home",
  description: "",
  keywords: [""],
  authors: [{ name: "Alexander Ukwueze" }],
  creator: "Alexander Ukwueze",
  publisher: "Alexander Ukwueze",
  icons: {
    icon: [
      { url: "/assets/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Convex>
        <MainProvider>{children}</MainProvider>
      </Convex>
    </html>
  );
}
