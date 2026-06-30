import "dotenv/config";
import { render } from "@react-email/render";
import { db } from "@/lib/database";
import OrganizerApplicationsTemplate from "@/lib/emails/org-apps-open";
import NodeMailer from "nodemailer";

if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
  console.error("SMTP_USER or SMTP_PASSWORD not set");
  process.exit(1);
}

const transporter = NodeMailer.createTransport({
  host: "smtp.privateemail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

async function loadEmails(): Promise<string[]> {
  const rows = await db<{ email: string }[]>`
    select email
    from hackathon_applications
    where age < 18 and email is not null
  `;

  // De-duplicate and drop any blanks.
  return [
    ...new Set(
      rows
        .map((row) => row.email?.trim())
        .filter((email): email is string => !!email && email.length > 0)
    ),
  ];
}

(async () => {
  try {
    console.log("Loading email list from hackathon_applications (age < 18)...");
    const emails = await loadEmails();

    if (emails.length === 0) {
      console.log("No matching emails found.");
      return;
    }

    console.log(`Found ${emails.length} email(s)`);

    console.log("Rendering template...");
    const rawHtml = await render(OrganizerApplicationsTemplate());

    console.log("Sending emails...");
    for (const email of emails) {
      try {
        const info = await transporter.sendMail({
          from: '"EurekaHACKS" <hello@eurekahacks.ca>',
          to: email,
          subject: "We're hiring organizers for EurekaHACKS 2026! 🎯",
          html: rawHtml,
        });

        console.log(`Sent to ${email}: ${info.messageId}`);
      } catch (err) {
        console.error(`Failed to send to ${email}:`, err);
      }
    }

    console.log("Done.");
  } catch (err) {
    console.error("Fatal error:", err);
    process.exit(1);
  } finally {
    await db.end();
  }
})();
