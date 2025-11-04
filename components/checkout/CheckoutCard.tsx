"use client";

import Image from "next/image";
import { ChangeEvent } from "react";

import InputGroup from "./InputGroup";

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

export default function CheckoutCard({
  formData,
  setFormData,
  errors,
  setErrors,
}: {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  errors: FormErrors;
  setErrors: React.Dispatch<React.SetStateAction<FormErrors>>;
}) {
  const handleShippingInput = (e: ChangeEvent<HTMLInputElement>) =>
    setFormData((prev) => ({
      ...prev,
      shipping_info: { ...prev.shipping_info, [e.target.name]: e.target.value },
    }));

  const handlePaymentInput = (e: ChangeEvent<HTMLInputElement>) =>
    setFormData((prev) => ({
      ...prev,
      payment_details: {
        ...prev.payment_details,
        [e.target.name]: e.target.value,
      },
    }));

  const handleBillInput = (e: ChangeEvent<HTMLInputElement>) =>
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  const handleBillType = (name: string, value: string) => {
    setErrors((prev) => ({
      ...prev,
      [name]: value === "" ? `${name} is required` : null,
    }));
  };

  return (
    <div className="checkout-card">
      <h3>checkout</h3>

      <section className="bill-details">
        <h6>bill details</h6>
        <div className="full-half">
          <InputGroup
            label="Name"
            placeholder="Alexander"
            error={errors.name}
            onChange={handleBillInput}
            value={formData.name}
            name="name"
            onKeyUp={handleBillType}
          />
          <InputGroup
            label="Email"
            placeholder="mail@example.com"
            error={errors.email}
            onChange={handleBillInput}
            value={formData.email}
            name="email"
            onKeyUp={(_, value) =>
              setErrors((prev) => ({
                ...prev,
                email:
                  value === ""
                    ? "email is required"
                    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
                      ? "invalid email"
                      : null,
              }))
            }
          />
        </div>
        <div className="half">
          <InputGroup
            label="Phone Number"
            placeholder="+234 80 652 8887"
            error={errors.phone}
            onChange={handleBillInput}
            value={formData.phone}
            name="phone"
            onKeyUp={handleBillType}
          />
        </div>
      </section>
      <section className="shipping-info">
        <h6>shipping info</h6>
        <InputGroup
          label="Address"
          placeholder="17 Bank Street"
          error={errors.address}
          onChange={handleShippingInput}
          value={formData.shipping_info.address}
          name="address"
          onKeyUp={handleBillType}
        />
        <div className="full-half">
          <InputGroup
            label="ZIP Code"
            placeholder="300202"
            error={errors.zip}
            onChange={handleShippingInput}
            value={formData.shipping_info.zip}
            name="zip"
            onKeyUp={handleBillType}
          />
          <InputGroup
            label="City"
            placeholder="Enugu"
            error={errors.city}
            onChange={handleShippingInput}
            value={formData.shipping_info.city}
            name="city"
            onKeyUp={handleBillType}
          />
        </div>
        <div className="half">
          <InputGroup
            label="Country"
            placeholder="Nigeria"
            error={errors.country}
            onChange={handleShippingInput}
            value={formData.shipping_info.country}
            name="country"
            onKeyUp={handleBillType}
          />
        </div>
      </section>

      <section className="payment-details">
        <h6>payment details</h6>
        <div className="input-group">
          <p>Payment Method</p>
          <div>
            <label>
              <input
                type="radio"
                value="e-money"
                name="method"
                defaultChecked
                onChange={handlePaymentInput}
              />
              e-Money
            </label>

            <label>
              <input
                type="radio"
                value="cod"
                name="method"
                onChange={handlePaymentInput}
              />
              Cash on Delivery
            </label>
          </div>
        </div>
        {formData.payment_details.method === "e-money" ? (
          <div className="full-half" style={{ marginTop: "24px" }}>
            <InputGroup
              label="e-Money Number"
              placeholder="6735277937"
              error={errors.number}
              onChange={handlePaymentInput}
              value={formData.payment_details.number}
              name="number"
              onKeyUp={handleBillType}
            />
            <InputGroup
              label="e-Money PIN"
              placeholder="7826"
              error={errors.pin}
              onChange={handlePaymentInput}
              value={formData.payment_details.pin}
              name="pin"
              onKeyUp={handleBillType}
            />
          </div>
        ) : (
          <div className="cod">
            <Image
              height={48}
              width={48}
              alt="cash on delivery logo"
              src="/assets/checkout/icon-cash-on-delivery.svg"
            />
            <p style={{ marginTop: "30px" }}>
              The ‘Cash on Delivery’ option enables you to pay in cash when our
              delivery courier arrives at your residence. Just make sure your
              address is correct so that your order will not be cancelled.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
