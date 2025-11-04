"use client";

import React, { createContext, useContext, useState } from "react";
import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin"] });

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import Cart from "@/components/Cart";

type CartItems = {
  quantity: number;
  name: string;
  price: number;
  image: string;
  slug: string;
};

type OrderSummaryType = {
  products: CartItems[];
  grandTotal: number;
};

type MainProviderType = {
  cartItems: CartItems[];
  setCartItems: React.Dispatch<React.SetStateAction<CartItems[]>>;

  orderSummary: OrderSummaryType | null;
  setOrderSummary: React.Dispatch<
    React.SetStateAction<OrderSummaryType | null>
  >;

  showOrder: boolean;
  setShowOrder: React.Dispatch<React.SetStateAction<boolean>>;

  showSidebar: boolean;
  setShowSidebar: React.Dispatch<React.SetStateAction<boolean>>;

  showCart: boolean;
  setShowCart: React.Dispatch<React.SetStateAction<boolean>>;
};

const MainContext = createContext<MainProviderType | null>(null);

export function MainProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItems[]>([]);
  const [orderSummary, setOrderSummary] = useState<OrderSummaryType | null>(
    null
  );
  const [showOrder, setShowOrder] = useState<boolean>(false);
  const [showSidebar, setShowSidebar] = useState<boolean>(false);
  const [showCart, setShowCart] = useState<boolean>(false);

  const value = {
    cartItems,
    setCartItems,
    orderSummary,
    setOrderSummary,

    showOrder,
    setShowOrder,

    showSidebar,
    setShowSidebar,

    showCart,
    setShowCart,
  };
  return (
    <MainContext.Provider value={value}>
      <body
        className={manrope.className}
        style={
          showSidebar || showOrder || showCart ? { overflow: "hidden" } : {}
        }
      >
        <Header />
        {children}
        {showSidebar && <Sidebar />}
        {showCart && <Cart />}
        <Footer />
      </body>
    </MainContext.Provider>
  );
}

export const useMainContext = () => {
  const context = useContext(MainContext);

  if (!context)
    throw Error("useMainContext must be used inside a MainProvider");

  return context;
};
