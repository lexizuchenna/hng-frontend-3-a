"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import CheckoutCard from "@/components/checkout/CheckoutCard";
import SummaryCard from "@/components/checkout/SummaryCard";
import OrderSummary from "@/components/checkout/OrderSummary";

import { useMainContext } from "@/providers/MainProvider";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

type FormData = {
  name: string;
  email: string;
  phone: string;
  shipping_info: {
    address: string;
    zip: string;
    city: string;
    country: string;
  };
  payment_details: {
    method: "e-money" | "cod";
    number: string;
    pin: string;
  };
};

type FormErrors = {
  name: null | string;
  email: null | string;
  phone: null | string;
  address: null | string;
  zip: null | string;
  city: null | string;
  country: null | string;
  number: null | string;
  pin: null | string;
};

export default function Checkout() {
  const router = useRouter();
  const {
    showOrder,
    orderSummary,
    cartItems,
    setOrderSummary,
    setShowOrder,
    setCartItems,
  } = useMainContext();

  const initalState = {
    name: "",
    email: "",
    phone: "",
    shipping_info: {
      address: "",
      zip: "",
      city: "",
      country: "",
    },
    payment_details: {
      method: "e-money" as "e-money",
      number: "",
      pin: "",
    },
  };

  const [formData, setFormData] = useState<FormData>(initalState);
  const [loading, setLoading] = useState<boolean>(false);

  const [errors, setErrors] = useState<FormErrors>({
    name: null,
    email: null,
    phone: null,
    address: null,
    zip: null,
    city: null,
    country: null,
    number: null,
    pin: null,
  });

  const shipping = 100;
  const vat = 78.5;

  const total = cartItems.reduce(
    (acc, { price, quantity }) => price * quantity + acc,
    0
  );

  const grandTotal = shipping + vat + total;

  const createOrder = useMutation(api.orders.createOrder);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      if (!formData.name) {
        setErrors((prev) => ({ ...prev, name: "name is required" }));
        return;
      }
      if (!formData.email) {
        setErrors((prev) => ({ ...prev, email: "email is required" }));
        return;
      }
      if (!formData.phone) {
        setErrors((prev) => ({ ...prev, phone: "phone is required" }));
        return;
      }
      if (!formData.shipping_info.address) {
        setErrors((prev) => ({ ...prev, address: "address is required" }));
        return;
      }
      if (!formData.shipping_info.country) {
        setErrors((prev) => ({ ...prev, country: "country is required" }));
        return;
      }
      if (!formData.shipping_info.zip) {
        setErrors((prev) => ({ ...prev, zip: "zip is required" }));
        return;
      }
      if (!formData.shipping_info.city) {
        setErrors((prev) => ({ ...prev, city: "city is required" }));
        return;
      }

      if (!formData.payment_details.number) {
        setErrors((prev) => ({ ...prev, number: "number is required" }));
        return;
      }
      if (!formData.payment_details.number) {
        setErrors((prev) => ({ ...prev, pin: "pin is required" }));
        return;
      }

      if (!cartItems.length) return;

      setLoading(true);

      setOrderSummary({
        products: cartItems,
        grandTotal,
      });

      const orderData = {
        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
        },
        shipping: {
          ...formData.shipping_info,
        },
        items: cartItems.map((item) => ({
          id: item.slug,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        totals: {
          subtotal: total,
          shipping,
          taxes: vat,
          grandTotal,
        },
        payment: {
          method: formData.payment_details.method,
          number: !formData.payment_details.number
            ? null
            : formData.payment_details.number,
          pin: !formData.payment_details.pin
            ? null
            : formData.payment_details.pin,
        },
      };

      const orderId = await createOrder(orderData);

      console.log(orderId);

      const body = JSON.stringify({
        name: formData.name,
        orderId,
        items: orderData.items,
        subtotal: total,
        shipping,
        tax: vat,
        grandTotal,
        shippingInfo: orderData.shipping,
        orderLink: `${process.env.NEXT_PUBLIC_URL}/checkout/${orderId}`,
        mail: formData.email,
      });

      await fetch("/api/send-mail", { body, method: "POST" });

      setFormData(initalState);
      setCartItems([]);
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      setShowOrder(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout" style={{ overflow: "hidden" }}>
      <div className="container">
        <button
          className="back-btn"
          style={{ marginBottom: "38px" }}
          onClick={() => router.back()}
        >
          Go Back
        </button>
        <form className="cards" onSubmit={handleSubmit}>
          <CheckoutCard
            setErrors={setErrors}
            errors={errors}
            formData={formData}
            setFormData={setFormData}
          />
          <SummaryCard loading={loading} />
        </form>
      </div>

      {showOrder && orderSummary !== null ? <OrderSummary /> : <></>}
    </div>
  );
}
