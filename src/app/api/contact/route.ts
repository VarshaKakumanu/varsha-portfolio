/**
 * Contact Form API Route
 * Handles form submissions on the server side
 * Demonstrates security best practices
 */

import type { ContactFormData } from "@/types";
import { NextRequest, NextResponse } from "next/server";

// Validate email format
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate form data
function validateFormData(data: unknown): data is ContactFormData {
  if (typeof data !== "object" || data === null) return false;

  const { name, email, message } = data as Record<string, unknown>;

  return (
    typeof name === "string" &&
    name.trim().length > 0 &&
    typeof email === "string" &&
    isValidEmail(email) &&
    typeof message === "string" &&
    message.trim().length > 0
  );
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate data
    if (!validateFormData(body)) {
      return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
    }

    // Here you would:
    // 1. Save to database
    // 2. Send email
    // 3. Call third-party service

    // Example: Send email (would need setup)
    // await sendEmail({
    //   to: process.env.CONTACT_EMAIL,
    //   subject: `New contact from ${body.name}`,
    //   message: body.message,
    // });

    console.log("Contact form submitted:", {
      name: body.name,
      email: body.email,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "Message received! We'll get back to you soon.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 },
    );
  }
}
