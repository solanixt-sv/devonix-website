import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { Resend } from "resend";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // Use JSON middleware
  app.use(express.json());

  // API Routes
  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;
    const resendKey = process.env.RESEND_API_KEY;

    if (!resendKey) {
      console.warn("RESEND_API_KEY is missing. Add it to your project secrets.");
      return res.status(500).json({ 
        error: "Server configuration error. Please try again later.",
        details: "API key for email service is missing."
      });
    }

    const resend = new Resend(resendKey);

    try {
      const data = await resend.emails.send({
        from: "Devonix Contact <onboarding@resend.dev>",
        to: ["devonix110@gmail.com"],
        subject: `New Contact Form Submission: ${subject}`,
        html: `
          <h3>New Message from Devonix Website</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
        replyTo: email,
      });

      console.log("Resend API Response:", data);
      res.status(200).json({ success: true, data });
    } catch (error) {
      console.error("Resend Error:", error);
      res.status(500).json({ error: "Failed to send email." });
    }
  });

  app.post("/api/newsletter", async (req, res) => {
    const { email } = req.body;
    const resendKey = process.env.RESEND_API_KEY;

    if (!resendKey) {
      return res.status(500).json({ error: "Missing API key." });
    }

    const resend = new Resend(resendKey);

    try {
      await resend.emails.send({
        from: "Devonix Newsletter <onboarding@resend.dev>",
        to: ["devonix110@gmail.com"],
        subject: "New Newsletter Subscription",
        html: `<p>New subscriber: <strong>${email}</strong></p>`,
        replyTo: email,
      });
      res.status(200).json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to subscribe." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
