type OrderItem = {
  name: string;
  quantity: number;
  price: number;
};

type ShippingInfo = {
  address: string;
  city: string;
  zip: string;
  country: string;
};

type GenerateEmailProps = {
  name: string;
  orderId: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  grandTotal: number;
  shippingInfo: ShippingInfo;
  orderLink: string;
  supportEmail?: string;
};

export default function generateEmail({
  name,
  orderId,
  items,
  subtotal,
  shipping,
  tax,
  grandTotal,
  shippingInfo,
  orderLink,
  supportEmail = process.env.MAIL_USER,
}: GenerateEmailProps): string {
  const currentYear = new Date().getFullYear();

  // Build the items table dynamically
  const itemsHtml = items
    .map(
      (item) => `
      <tr>
        <td>${item.name}</td>
        <td>${item.quantity}</td>
        <td>$${item.price.toFixed(2)}</td>
      </tr>`,
    )
    .join("");

  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Order Confirmation</title>
    <style>
      body {
        font-family: Arial, Helvetica, sans-serif;
        background-color: #f6f6f6;
        margin: 0;
        padding: 0;
        color: #333;
      }
      .container {
        max-width: 600px;
        margin: 40px auto;
        background-color: #ffffff;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
      }
      .header {
        background-color: #d87d4a;
        color: white;
        text-align: center;
        padding: 24px 20px;
      }
      .header h1 {
        margin: 0;
        font-size: 24px;
        text-transform: uppercase;
        letter-spacing: 1px;
      }
      .content {
        padding: 24px 20px;
      }
      .content h2 {
        font-size: 20px;
        margin-top: 0;
      }
      .order-info {
        margin: 20px 0;
        background: #fafafa;
        border: 1px solid #eee;
        border-radius: 6px;
        padding: 16px;
      }
      .order-info p {
        margin: 6px 0;
        font-size: 14px;
      }
      .items-table {
        width: 100%;
        border-collapse: collapse;
        margin: 20px 0;
      }
      .items-table th,
      .items-table td {
        text-align: left;
        padding: 8px;
        border-bottom: 1px solid #eee;
        font-size: 14px;
      }
      .totals {
        margin-top: 10px;
        font-size: 15px;
        text-align: right;
      }
      .shipping {
        margin-top: 20px;
        background: #fafafa;
        border: 1px solid #eee;
        border-radius: 6px;
        padding: 16px;
      }
      .cta {
        display: block;
        background-color: #d87d4a;
        color: white;
        text-align: center;
        text-decoration: none;
        font-weight: bold;
        padding: 14px;
        border-radius: 6px;
        margin: 30px 0 10px;
      }
      .footer {
        text-align: center;
        font-size: 13px;
        color: #777;
        padding: 16px 0;
      }
      @media (max-width: 600px) {
        .content, .header {
          padding: 16px;
        }
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h1>Order Confirmation</h1>
      </div>
      <div class="content">
        <h2>Hi ${name},</h2>
        <p>Thank you for your purchase! Your order has been received and is now being processed.</p>

        <div class="order-info">
          <p><strong>Order ID:</strong> ${orderId}</p>
          <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
          <p><strong>Status:</strong> Confirmed</p>
        </div>

        <h3>Order Summary</h3>
        <table class="items-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <div class="totals">
          <p><strong>Subtotal:</strong> $${subtotal.toFixed(2)}</p>
          <p><strong>Shipping:</strong> $${shipping.toFixed(2)}</p>
          <p><strong>Tax:</strong> $${tax.toFixed(2)}</p>
          <p><strong>Total:</strong> <strong>$${grandTotal.toFixed(2)}</strong></p>
        </div>

        <div class="shipping">
          <p><strong>Shipping Address:</strong></p>
          <p>
            ${shippingInfo.address}<br>
            ${shippingInfo.city}, ${shippingInfo.zip}<br>
            ${shippingInfo.country}
          </p>
        </div>

        <a href="${orderLink}" class="cta">View Your Order</a>

        <p>If you have any questions or need assistance, feel free to contact our support team.</p>

        <div class="footer">
          <p>Need help? <a href="mailto:${supportEmail}">${supportEmail}</a></p>
          <p>&copy; ${currentYear} Lexiz Technologies. All rights reserved.</p>
        </div>
      </div>
    </div>
  </body>
  </html>
  `;
}

export const NON = "";
