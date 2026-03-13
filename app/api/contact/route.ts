import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  organisation: z.string().optional(),
  region: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Please provide more detail").max(5000),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = contactSchema.parse(body);

    // Send email via Resend
    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import("resend");
      const resend = new Resend(process.env.RESEND_API_KEY);

      await resend.emails.send({
        from: "TruVis Tech <noreply@truvistech.com>",
        to: [process.env.CONTACT_EMAIL || "tech@truvis.com"],
        replyTo: data.email,
        subject: `New enquiry from ${data.firstName} ${data.lastName} — ${data.service || "General"}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <table cellpadding="8" style="border-collapse:collapse;width:100%">
            <tr><td><strong>Name</strong></td><td>${data.firstName} ${data.lastName}</td></tr>
            <tr><td><strong>Email</strong></td><td>${data.email}</td></tr>
            <tr><td><strong>Phone</strong></td><td>${data.phone || "—"}</td></tr>
            <tr><td><strong>Organisation</strong></td><td>${data.organisation || "—"}</td></tr>
            <tr><td><strong>Region</strong></td><td>${data.region || "—"}</td></tr>
            <tr><td><strong>Service</strong></td><td>${data.service || "—"}</td></tr>
            <tr><td><strong>Message</strong></td><td>${data.message.replace(/\n/g, "<br>")}</td></tr>
          </table>
        `,
      });

      // Auto-reply to enquirer
      await resend.emails.send({
        from: "TruVis Tech <noreply@truvistech.com>",
        to: [data.email],
        subject: "We received your enquiry — TruVis Tech",
        html: `
          <p>Hi ${data.firstName},</p>
          <p>Thank you for reaching out to TruVis Tech. We have received your enquiry and one of our advisors will respond within <strong>24 business hours</strong>.</p>
          <p>If your matter is urgent, please contact us directly at <a href="mailto:tech@truvis.com">tech@truvis.com</a> or via WhatsApp at +971 2 000 0000.</p>
          <br>
          <p>Best regards,<br><strong>TruVis Tech Team</strong><br>Abu Dhabi · London · New York · Nairobi</p>
        `,
      });
    }

    return NextResponse.json({ success: true, message: "Enquiry sent successfully." });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.flatten().fieldErrors },
        { status: 400 }
      );
    }
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, message: "An error occurred. Please try again." },
      { status: 500 }
    );
  }
}
