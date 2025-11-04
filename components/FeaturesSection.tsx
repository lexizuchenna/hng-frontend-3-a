import React from "react";

type Props = {
  features: string;
  includes: {
    quantity: number;
    item: string;
  }[];
};

function FeaturesSection({ includes, features }: Props) {
  return (
    <section className="features">
      <div className="container">
        <div className="feature">
          <h3>features</h3>
          {features.split("\n\n").map((string, i) => (
            <p style={{ marginBottom: i === 0 ? "30px" : "0" }} key={i + 50}>
              {string}
            </p>
          ))}
        </div>
        <div className="in-the-box">
          <h3>in the box</h3>
          <ul>
            {includes.map(({ quantity, item }) => (
              <li key={item}>
                <span className="number">{quantity}x</span>
                <span className="item">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;
