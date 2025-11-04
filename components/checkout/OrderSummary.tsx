"use client";

import { useMainContext } from "@/providers/MainProvider";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function OrderSummary() {
  const { orderSummary, setShowOrder } = useMainContext();
  const [showAll, setShowAll] = useState<boolean>(true);

  if (!orderSummary) return <h1>No summary</h1>;

  const singleItem = orderSummary.products[0];

  return (
    <div className="order-summary">
      <div className="order-summary-card">
        <Image
          height={64}
          width={64}
          alt="checkmark"
          src="/assets/checkout/icon-order-confirmation.svg"
        />
        <h3>thank you for your order</h3>
        <p>You will receive an email confirmation shortly</p>

        <div className="summary-details">
          <div className="products-section">
            <div className="products">
              {showAll ? (
                orderSummary.products.map((item) => (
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
                    <p>x{item.quantity}</p>
                  </div>
                ))
              ) : (
                <div className="summary-item">
                  <div>
                    <div className="image-layout">
                      <Image
                        height={40}
                        width={40}
                        alt={singleItem.name}
                        src={singleItem.image}
                      />
                    </div>
                    <div className="text-layout">
                      <h6>{singleItem.name}</h6>
                      <p> ${singleItem.price.toLocaleString()} </p>
                    </div>
                  </div>
                  <p>x{singleItem.quantity}</p>
                </div>
              )}
            </div>
            <button className="btn" onClick={() => setShowAll((prev) => !prev)}>
              {showAll
                ? "View less"
                : orderSummary.products.length > 1
                  ? `and other ${orderSummary.products.length - 1}`
                  : "View less"}
            </button>
          </div>
          <div className="grand-total">
            <p>GRAND TOTAL</p>
            <h6>{orderSummary.grandTotal.toLocaleString()}</h6>
          </div>
        </div>
        <Link href="/" className="primary" onClick={() => setShowOrder(false)}>
          back to home
        </Link>
      </div>
    </div>
  );
}
