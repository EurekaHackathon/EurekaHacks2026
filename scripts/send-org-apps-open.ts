import NodeMailer from "nodemailer";
import "dotenv/config";
import { render } from "@react-email/components";
import { sendMailAsync } from "@/lib/actions/auth";
import OrganizerApplicationsTemplate from "@/lib/emails/org-apps-open";

// Recipient: pass as the first CLI arg, or use the hardcoded address below.
const recipient = process.argv[2] || "1xudan4@hdsb.ca";

if (!recipient || !recipient.includes("@")) {
    console.error("Please provide a valid recipient email address.");
    console.error("Usage: tsx scripts/send-org-apps-open.ts <email>");
    process.exit(1);
}

async function main() {
    const transporter = NodeMailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
        },
        tls: {
            rejectUnauthorized: false,
        }
    });

    const emailHTML = await render(OrganizerApplicationsTemplate());

    const mailOptions = {
        to: recipient,
        from: `"EurekaHACKS" hello@eurekahacks.ca`,
        subject: "We're hiring organizers for EurekaHACKS 2026! 🎯",
        html: emailHTML,
    };

    console.log("Sending org-apps-open email to", recipient);

    try {
        await sendMailAsync(transporter, mailOptions);
        console.log("Sent email to", recipient);
    } catch (e) {
        console.log("Failed to send email to", recipient);
        console.error(e);
    }
}

main();
