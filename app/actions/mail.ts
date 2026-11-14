"use server";
import { MailerSend, EmailParams, Sender, Recipient } from "mailersend";

const mailerSend = new MailerSend({
  apiKey: process.env.MAILERSEND_API_KEY || "",
});

export type ContactPayload = {
  name: string;
  email: string;
  message: string;
  phone?: string;
  company?: string;
  service?: string;
};

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function sendContactEmail(payload: ContactPayload) {
  try {
    if (!process.env.MAILERSEND_API_KEY) {
      throw new Error("MAILERSEND_API_KEY is not configured");
    }

    const data = {
      name: clean(payload.name, 120),
      email: clean(payload.email, 200),
      phone: clean(payload.phone, 40),
      company: clean(payload.company, 160),
      service: clean(payload.service, 80),
      message: clean(payload.message, 5000),
    };

    if (!data.name || !/^\S+@\S+\.\S+$/.test(data.email) || !data.message) {
      return { success: false, message: "Invalid contact data" };
    }

    const sentFrom = new Sender(
      process.env.MAILERSEND_SENDER_EMAIL || "",
      process.env.MAILERSEND_SENDER_NAME || ""
    );

    const recipients = [
      new Recipient(
        process.env.MAILERSEND_SENDER_EMAIL || "",
        process.env.MAILERSEND_SENDER_NAME || ""
      ),
    ];

    const rows: [string, string][] = [
      ["Nombre", data.name],
      ["Email", data.email],
      ["WhatsApp / Teléfono", data.phone || "—"],
      ["Empresa", data.company || "—"],
      ["Servicio de interés", data.service || "—"],
    ];

    const html = `<h1>Nuevo contacto desde el sitio web</h1>
      ${rows
        .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`)
        .join("")}
      <p><strong>Mensaje:</strong></p>
      <p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`;

    const text = `Nuevo contacto desde el sitio web\n\n${rows
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n")}\n\nMensaje:\n${data.message}`;

    const emailParams = new EmailParams()
      .setFrom(sentFrom)
      .setTo(recipients)
      .setReplyTo(new Sender(data.email, data.name))
      .setSubject(
        `Nuevo contacto DAZZSOFT${data.service ? ` · ${data.service}` : ""} · ${data.name}`
      )
      .setHtml(html)
      .setText(text);

    await mailerSend.email.send(emailParams);
    return { success: true, message: "Email sent successfully" };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, message: "Failed to send email" };
  }
}
