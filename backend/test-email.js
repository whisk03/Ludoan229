const nodemailer = require("nodemailer");
require("dotenv").config();

console.log("🔍 Gmail Configuration Test");
console.log("=".repeat(50));

// Hiển thị thông tin cấu hình (ẩn một phần email)
const email = process.env.GMAIL_USER;
const emailHidden = email ? email.replace(/.(?=..@)/g, "*") : "NOT SET";
const password = process.env.GMAIL_PASSWORD;
const passwordLength = password ? password.length : 0;

console.log(`📧 Email: ${emailHidden}`);
console.log(`🔐 Password length: ${passwordLength} characters`);
console.log(`✓ Expected length: 19 characters (16 chars + 3 spaces)`);
console.log("=".repeat(50));

if (!email || !password) {
  console.error("❌ Error: GMAIL_USER or GMAIL_PASSWORD not set in .env");
  console.log("\nPlease check your .env file:");
  console.log("GMAIL_USER=your-email@gmail.com");
  console.log("GMAIL_PASSWORD=xxxx xxxx xxxx xxxx");
  process.exit(1);
}

// Kiểm tra định dạng
if (!password.includes(" ")) {
  console.warn("⚠️  Warning: Password might be missing spaces!");
  console.log("   Expected format: xxxx xxxx xxxx xxxx");
}

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: email,
    pass: password,
  },
});

console.log("\n🔐 Verifying Gmail credentials...\n");

transporter.verify((error, success) => {
  if (error) {
    console.error("❌ Authentication Failed!");
    console.error("Error:", error.message);
    console.log("\n💡 Common causes:");
    console.log("   1. 2FA not enabled on Gmail");
    console.log("   2. App Password is incorrect");
    console.log("   3. Wrong email address");
    console.log("   4. Password format is incorrect");
    console.log("\n✅ Solution:");
    console.log("   1. Go to: https://myaccount.google.com/apppasswords");
    console.log("   2. Make sure 2FA is enabled first");
    console.log("   3. Create a new App Password");
    console.log("   4. Update .env file");
    console.log("   5. Restart the server");
    process.exit(1);
  } else {
    console.log("✅ Gmail credentials verified successfully!\n");
    console.log("Sending test email to:", email);
    console.log("=".repeat(50));

    // Gửi email test
    transporter.sendMail(
      {
        from: email,
        to: email,
        subject: "✅ Test Email from Form Registration 229",
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #4CAF50;">✅ Email Configuration Success!</h2>
            <p>Your email setup is working correctly.</p>
            <hr>
            <p><strong>Test Details:</strong></p>
            <ul>
              <li>From: ${email}</li>
              <li>Timestamp: ${new Date().toLocaleString("vi-VN")}</li>
            </ul>
            <p style="color: #666; font-size: 12px;">
              You can now delete this email. Your system is ready to send registration notifications.
            </p>
          </div>
        `,
      },
      (error, info) => {
        if (error) {
          console.error("❌ Failed to send test email:");
          console.error("Error:", error.message);
          process.exit(1);
        } else {
          console.log("✅ Test email sent successfully!\n");
          console.log(`📨 Message ID: ${info.messageId}`);
          console.log(`✓ Your Gmail is correctly configured`);
          console.log(`✓ Check your inbox for the test email`);
          console.log(
            `✓ Your registration system is ready to send notifications`,
          );
          console.log("\n" + "=".repeat(50));
          console.log("🎉 All systems go! You can now:");
          console.log("   1. Restart backend server");
          console.log("   2. Test the registration form");
          console.log("   3. Approve/Reject registrations");
          console.log("   4. Users will receive email notifications");
          console.log("=".repeat(50));
          process.exit(0);
        }
      },
    );
  }
});
