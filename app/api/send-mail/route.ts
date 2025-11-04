import { NextResponse } from "next/server";
import generateMail from "@/utils/generate-mail";
import sendmail from "@/lib/send-mail";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      name,
      orderId,
      items,
      subtotal,
      shipping,
      tax,
      grandTotal,
      shippingInfo,
      orderLink,
      mail,
    } = body;

    if (
      !name ||
      !orderId ||
      !items ||
      !subtotal ||
      !shipping ||
      !tax ||
      !grandTotal ||
      !shippingInfo ||
      !orderLink
    ) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const mailOptions = {
      from: `"Noreply" <${process.env.MAIL_USER}>`,
      to: mail,
      subject: "ORDER CONFIRMATION",
      html: generateMail({
        name,
        orderId,
        items,
        subtotal,
        shipping,
        tax,
        grandTotal,
        shippingInfo,
        orderLink,
      }),
    };

    const info = await sendmail(mailOptions);

    console.log(info);

    return NextResponse.json({ message: "Email sent", info });
  } catch (error: any) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { message: "Email failed", error: error.message },
      { status: 500 }
    );
  }
}
