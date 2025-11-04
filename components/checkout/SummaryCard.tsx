import { useMainContext } from "@/providers/MainProvider";
import Image from "next/image";

export default function SummaryCard({ loading }: { loading: boolean }) {
  const { cartItems } = useMainContext();

  const shipping = 100;
  const vat = 78.5;

  const total = cartItems.reduce(
    (acc, { price, quantity }) => price * quantity + acc,
    0
  );

  const gTotal = shipping + vat + total;
  return (
    <div className="summary-card">
      <h5>summary</h5>
      <div className="items">
        {cartItems.map((item) => (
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
        ))}
      </div>
      <div className="text-container">
        <div className="text-layout">
          <p className="left">total</p>
          <p className="right">$ {total}</p>
        </div>
        <div className="text-layout">
          <p className="left">shipping</p>
          <p className="right">$ {cartItems.length ? shipping : 0}</p>
        </div>
        <div className="text-layout">
          <p className="left">vat (included)</p>
          <p className="right">$ {cartItems.length ? vat : 0}</p>
        </div>
      </div>
      <div className="text-layout grand">
        <p className="left">grand total</p>
        <p className="right">$ {cartItems.length ? gTotal : 0}</p>
      </div>
      <button className="primary" type="submit">
        {loading ? "loading..." : "continue"}
      </button>
    </div>
  );
}
