
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const ALLOWED_TYPES = [
  "contact",
  "quote",
  "fleet_customer",
  "fleet_supplier",
];

const MAX_BODY_SIZE = 15_000;

function sendJson(res, status, data) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  return res.status(status).json(data);
}

function cleanString(value, maxLength = 2000) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, {
      success: false,
      message: "Method not allowed.",
    });
  }

  // Only accept requests from the same host.
  const origin = req.headers.origin;
  const host = req.headers.host;

  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return sendJson(res, 403, {
          success: false,
          message: "Request origin not allowed.",
        });
      }
    } catch {
      return sendJson(res, 403, {
        success: false,
        message: "Invalid request origin.",
      });
    }
  }

  const contentLength = Number(req.headers["content-length"] || 0);

  if (contentLength > MAX_BODY_SIZE) {
    return sendJson(res, 413, {
      success: false,
      message: "Submission is too large.",
    });
  }

  const body = req.body;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return sendJson(res, 400, {
      success: false,
      message: "Invalid submission.",
    });
  }

  // Honeypot: legitimate users should leave this field empty.
  if (cleanString(body.website, 200)) {
    return sendJson(res, 200, {
      success: true,
      message: "Submission received.",
    });
  }

  const requestType = cleanString(body.request_type, 40);
  const fullName = cleanString(body.full_name, 150);
  const companyName = cleanString(body.company_name, 200);
  const email = cleanString(body.email, 254).toLowerCase();
  const phone = cleanString(body.phone, 40);
  const serviceCategory = cleanString(body.service_category, 150);
  const subject = cleanString(body.subject, 200);
  const message = cleanString(body.message, 5000);

  if (!ALLOWED_TYPES.includes(requestType)) {
    return sendJson(res, 400, {
      success: false,
      message: "Invalid enquiry type.",
    });
  }

  if (!fullName || fullName.length < 2) {
    return sendJson(res, 400, {
      success: false,
      message: "Please provide your full name.",
    });
  }

  if (!isValidEmail(email)) {
    return sendJson(res, 400, {
      success: false,
      message: "Please provide a valid email address.",
    });
  }

  if (!message && !body.request_details) {
    return sendJson(res, 400, {
      success: false,
      message: "Please provide details about your request.",
    });
  }

  const requestDetails =
    body.request_details &&
    typeof body.request_details === "object" &&
    !Array.isArray(body.request_details)
      ? body.request_details
      : {};

  if (JSON.stringify(requestDetails).length > 8000) {
    return sendJson(res, 400, {
      success: false,
      message: "Request details are too large.",
    });
  }

  if (
    !process.env.SUPABASE_URL ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    console.error("Supabase environment variables are missing.");

    return sendJson(res, 500, {
      success: false,
      message: "The submission service is temporarily unavailable.",
    });
  }

  try {
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      },
    );

    const { data, error } = await supabase
      .from("enquiries")
      .insert({
        request_type: requestType,
        full_name: fullName,
        company_name: companyName || null,
        email,
        phone: phone || null,
        service_category: serviceCategory || null,
        subject: subject || null,
        message: message || null,
        request_details: requestDetails,
      })
      .select("reference_number")
      .single();

    if (error) {
      console.error("Supabase submission error:", error.message);

      return sendJson(res, 500, {
        success: false,
        message: "We could not save your submission. Please try again.",
      });
    }

    const reference = data.reference_number;

    // Email delivery is optional until Resend is configured.
    if (
      process.env.RESEND_API_KEY &&
      process.env.RESEND_FROM_EMAIL
    ) {
      try {
        const resend = new Resend(process.env.RESEND_API_KEY);

        const notification = [
          `New Kobbs Global enquiry: ${reference}`,
          "",
          `Type: ${requestType}`,
          `Name: ${fullName}`,
          `Company: ${companyName || "Not provided"}`,
          `Email: ${email}`,
          `Phone: ${phone || "Not provided"}`,
          `Service: ${serviceCategory || "Not specified"}`,
          `Subject: ${subject || "Not provided"}`,
          "",
          "Message:",
          message || "See additional request details below.",
          "",
          "Additional details:",
          JSON.stringify(requestDetails, null, 2),
        ].join("\n");

        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL,
          to: [
            process.env.ENQUIRY_NOTIFICATION_EMAIL ||
              "info@kobbsglobal.com",
          ],
          replyTo: email,
          subject: `New ${requestType.replace("_", " ")} — ${reference}`,
          text: notification,
        });

        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL,
          to: [email],
          subject: `We received your enquiry — ${reference}`,
          text: [
            `Hello ${fullName},`,
            "",
            "Thank you for contacting Kobbs Global Services Nigeria Ltd.",
            "We have received your submission and our team will review it.",
            "",
            `Your reference number is: ${reference}`,
            "",
            "Please keep this reference for future correspondence.",
            "",
            "Kobbs Global Services Nigeria Ltd",
            "info@kobbsglobal.com",
          ].join("\n"),
        });
      } catch (emailError) {
        // The database submission has already succeeded.
        console.error("Enquiry email delivery failed:", emailError);
      }
    }

    return sendJson(res, 201, {
      success: true,
      message: "Your submission has been received.",
      reference,
    });
  } catch (error) {
    console.error("Enquiry API error:", error);

    return sendJson(res, 500, {
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
}
