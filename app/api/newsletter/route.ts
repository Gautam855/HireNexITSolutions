import { NextResponse } from "next/server";
import { sendNewsletterSubscriptionEmail } from "@/lib/mail";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    await sendNewsletterSubscriptionEmail(email.trim());

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for subscribing to HireNex IT Solutions updates!",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error processing newsletter subscription:", error);
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to subscribe. Please try again later.",
      },
      { status: 500 }
    );
  }
}
