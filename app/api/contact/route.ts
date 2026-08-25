import { NextResponse } from "next/server";
import { sendContactFormEmail } from "@/lib/mail";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, service, message } = body;

    // Basic validation
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { success: false, message: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json(
        { success: false, message: "Please provide a message with at least 5 characters." },
        { status: 400 }
      );
    }

    // Send email using SMTP
    await sendContactFormEmail({
      name: name.trim(),
      email: email.trim(),
      phone: phone ? String(phone).trim() : undefined,
      service: service ? String(service).trim() : undefined,
      message: message.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been sent successfully. We will get back to you shortly.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error processing contact form submission:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          error?.message || "Failed to send your message. Please try again later or reach out via WhatsApp.",
      },
      { status: 500 }
    );
  }
}
