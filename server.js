const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

let otpStore = {};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "EMAILKAMU@gmail.com",
    pass: "APP_PASSWORD_GMAIL"
  }
});

app.post("/send-otp", async (req, res) => {
  const { email } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[email] = otp;

  try {
    await transporter.sendMail({
      from: "XS Community <EMAILKAMU@gmail.com>",
      to: email,
      subject: "Kode Verifikasi",
      text: `Kode verifikasi kamu adalah: ${otp}`
    });

    res.json({ success: true });
  } catch (err) {
    res.json({ success: false });
  }
});

app.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;

  if (otpStore[email] === otp) {
    delete otpStore[email];
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

app.listen(3000, () => console.log("Server jalan di port 3000"));
