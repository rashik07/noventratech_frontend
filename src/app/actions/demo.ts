"use server";

import nodemailer from "nodemailer";

export type DemoRequestState = { success?: boolean; simulated?: boolean; error?: string };

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Solaris ERP "Book a free demo" form. */
export async function sendDemoRequest(formData: FormData): Promise<DemoRequestState> {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  const name = get("name");
  const email = get("email");
  const phone = get("phone");
  const company = get("company");
  const businessType = get("businessType");
  const teamSize = get("teamSize");
  const modules = formData.getAll("modules").map(String).filter(Boolean);
  const message = get("message");

  if (!name || !email || !phone || !company) {
    return { error: "Please fill in your name, email, phone and company." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  const fields: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone],
    ["Company", company],
    ["Business type", businessType || "-"],
    ["Team size", teamSize || "-"],
    ["Modules of interest", modules.length ? modules.join(", ") : "-"],
    ["Message", message || "-"],
  ];

  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    console.warn("SMTP credentials (EMAIL_USER, EMAIL_PASS) not set. Simulating demo request success.", fields);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { success: true, simulated: true };
  }

  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });

  try {
    await transporter.sendMail({
      from: `"Solaris ERP Demo" <${user}>`,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      to: "saif67090707@gmail.com",
      subject: `Solaris ERP demo request: ${company}`,
      text: fields.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `
        <h3>New Solaris ERP demo request</h3>
        <table cellpadding="6" style="border-collapse:collapse">
          ${fields
            .map(
              ([k, v]) =>
                `<tr><td style="font-weight:bold;vertical-align:top">${k}</td><td>${escapeHtml(v).replace(/\n/g, "<br/>")}</td></tr>`
            )
            .join("")}
        </table>
      `,
    });
    return { success: true };
  } catch (error) {
    console.error("Failed to send demo request:", error);
    return { error: "Something went wrong. Please try again or email us directly." };
  }
}
