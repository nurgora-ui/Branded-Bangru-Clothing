import express from "express";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { sendContactEmail } from "./contactHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(join(__dirname, "../dist")));

app.post("/api/contact", async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, error: "validation_failed", message: "All fields are required." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ success: false, error: "validation_failed", message: "Invalid email address." });
  }

  const result = await sendContactEmail({ name, email, subject, message });

  if (!result.success) {
    const status = result.error === "not_configured" ? 503 : 500;
    return res.status(status).json(result);
  }

  res.json({ success: true, message: "Message sent successfully." });
});

app.get("*", (req, res) => {
  res.sendFile(join(__dirname, "../dist/index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});