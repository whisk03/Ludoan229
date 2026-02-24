require("dotenv").config(); // Load biến môi trường từ .env
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// KẾT NỐI MONGODB LOCAL
// 'military_visitation' là tên Database, nó sẽ tự tạo nếu chưa có
const mongoURI = "mongodb://127.0.0.1:27017/registration_229";

mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ Đã kết nối MongoDB Local thành công!"))
  .catch((err) => console.error("❌ Lỗi kết nối:", err));

// Schema (Giữ nguyên như cũ)
const RegistrationSchema = new mongoose.Schema({
  soldierName: String,
  enlistmentYear: String,
  unit: String,
  visitorName: String,
  dob: String,
  idCard: String,
  phone: String,
  address: String,
  relationship: String,
  visitorCount: String,
  soldierDob: String,
  soldierAddress: String,
  email: { type: String, default: "" }, // Thêm trường email, mặc định là chuỗi rỗng
  reason: { type: String, default: "" },
  status: { type: String, default: "pending" },
  submittedAt: { type: Date, default: Date.now },
  status: { type: String, default: "pending" },
});

const Registration = mongoose.model("Registration", RegistrationSchema);

app.post("/api/registrations", async (req, res) => {
  try {
    const newRegistration = new Registration(req.body);
    await newRegistration.save();
    res.status(201).json({ message: "Lưu thành công!" });
  } catch (error) {
    res.status(500).json({ error: "Lỗi lưu dữ liệu" });
  }
});

app.listen(5000, () => {
  console.log(`🚀 Server Backend chạy tại: http://localhost:5000`);
});

const ExcelJS = require("exceljs");

app.get("/api/export-excel", async (req, res) => {
  try {
    // Lấy toàn bộ dữ liệu từ MongoDB
    const registrations = await Registration.find({}).sort({ submittedAt: -1 });

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet("Danh Sách Đăng Ký");

    // 1. Định nghĩa các cột (Phải khớp chính xác với key trong Database)
    worksheet.columns = [
      { header: "Họ tên Quân nhân", key: "soldierName", width: 25 },
      { header: "Năm nhập ngũ", key: "enlistmentYear", width: 15 },
      { header: "Đơn vị", key: "unit", width: 20 },
      { header: "Ngày sinh QN", key: "soldierDob", width: 15 },
      { header: "Địa chỉ QN", key: "soldierAddress", width: 30 },
      { header: "Họ tên Người thăm", key: "visitorName", width: 25 },
      { header: "Ngày sinh Người thăm", key: "dob", width: 15 },
      { header: "Số CCCD", key: "idCard", width: 20 },
      { header: "Số điện thoại", key: "phone", width: 15 },
      { header: "Địa chỉ Người thăm", key: "address", width: 30 },
      { header: "Mối quan hệ", key: "relationship", width: 15 },
      { header: "Số lượng người", key: "visitorCount", width: 15 },
      { header: "Trạng thái", key: "statusText", width: 15 }, // Cột trạng thái đã xử lý
      { header: "Ngày đăng ký", key: "createdAt", width: 25 },
    ];

    // 2. Duyệt qua dữ liệu và thêm dòng vào Excel
    registrations.forEach((item) => {
      worksheet.addRow({
        soldierName: item.soldierName,
        enlistmentYear: item.enlistmentYear,
        unit: item.unit,
        soldierDob: item.soldierDob,
        soldierAddress: item.soldierAddress,
        visitorName: item.visitorName,
        dob: item.dob,
        idCard: item.idCard,
        phone: item.phone,
        address: item.address,
        relationship: item.relationship,
        visitorCount: item.visitorCount,
        // Chuyển đổi trạng thái sang tiếng Việt cho dễ đọc
        statusText:
          item.status === "approved"
            ? "Đã duyệt"
            : item.status === "rejected"
              ? "Từ chối"
              : "Chờ xử lý",
        createdAt: item.submittedAt
          ? new Date(item.submittedAt).toLocaleString("vi-VN")
          : "",
      });
    });

    // Định dạng header (in đậm, màu nền) cho chuyên nghiệp
    worksheet.getRow(1).font = { bold: true, color: { argb: "FFFFFF" } };
    worksheet.getRow(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "1F4E78" }, // Màu xanh đậm
    };

    // 3. Thiết lập Header trả về file
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=Danh_Sach_Dang_Ky_229.xlsx",
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Lỗi xuất Excel:", error);
    res.status(500).send("Không thể xuất file Excel");
  }
});

// Middleware xác thực đơn giản
const authMiddleware = (req, res, next) => {
  const adminKey = req.headers["x-admin-key"];
  if (adminKey === "QUAN_NHAN_229_SECURE") {
    next();
  } else {
    res.status(401).json({ error: "Truy cập bị từ chối!" });
  }
};

// API lấy danh sách đăng ký (có bảo mật)
app.get("/api/registrations", authMiddleware, async (req, res) => {
  try {
    const list = await Registration.find().sort({ submittedAt: -1 });
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: "Lỗi lấy danh sách" });
  }
});

// API Xóa một bản ghi theo ID
app.get("/api/registrations/delete/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await Registration.findByIdAndDelete(id);
    res.json({ message: "Xóa thành công!" });
  } catch (error) {
    res.status(500).json({ error: "Lỗi khi xóa dữ liệu" });
  }
});

const nodemailer = require("nodemailer");

// ⚙️ CẤU HÌNH EMAIL - CẦN ĐIỀN THÔNG TIN CỦA BẠN
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER || "your-email@gmail.com", // Điền email Gmail của bạn
    pass: process.env.GMAIL_PASSWORD || "xxxx xxxx xxxx xxxx", // Điền App Password (16 ký tự)
  },
});

// Hàm gửi email thông báo
const sendStatusEmail = async (userEmail, status, userName, reason = "") => {
  if (!userEmail) return; // Bỏ qua nếu không có email

  const isApproved = status === "approved";
  const statusVN = isApproved ? "ĐÃ DUYỆT" : "TỪ CHỐI";
  const statusMessage = isApproved
    ? "Yêu cầu thăm thân của bạn đã được phê duyệt! Vui lòng đến đúng giờ quy định."
    : "Rất tiếc, yêu cầu thăm thân của bạn chưa được chấp nhận. Vui lòng liên hệ để biết thêm chi tiết.";

  const reasonBlock = reason
    ? `<p style="color:#555;"><strong>Lý do:</strong> ${reason}</p>`
    : "";

  const mailOptions = {
    from: `"Lữ Đoàn 229" <${process.env.GMAIL_USER || "your-email@gmail.com"}>`,
    to: userEmail,
    subject: `[Lữ Đoàn 229] Thông báo kết quả: ${statusVN}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <!-- Header -->
        <div style="background-color: ${isApproved ? "#4CAF50" : "#f44336"}; color: white; padding: 20px; text-align: center;">
          <h2 style="margin: 0;">Thông Báo Kết Quả Đăng Ký</h2>
        </div>
        
        <!-- Body -->
        <div style="padding: 30px;">
          <p style="font-size: 16px; color: #333;">Xin chào <strong>${userName}</strong>,</p>
          
          <div style="background-color: ${isApproved ? "#f1f8f4" : "#fef5f5"}; padding: 15px; border-left: 4px solid ${isApproved ? "#4CAF50" : "#f44336"}; margin: 20px 0;">
            <p style="margin: 0; font-size: 18px; font-weight: bold; color: ${isApproved ? "#2e7d32" : "#c62828"};">
              Trạng thái: ${statusVN}
            </p>
          </div>
          
          <p style="font-size: 15px; color: #555; line-height: 1.6;">
            ${statusMessage}
          </p>
          
          ${reasonBlock}

          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          
          <p style="font-size: 14px; color: #888;">
            <strong>Thông tin đăng ký:</strong><br>
            • Ngày nhận: <span id="currentDate" style="font-weight: bold;"></span><br>
            • Người liên hệ: ${userName}
          </p>
          
          <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;">
          
          <p style="font-size: 12px; color: #aaa; text-align: center;">
            Đây là email tự động từ Hệ Thống Quản Lý Lữ Đoàn 229. Vui lòng không trả lời email này.
          </p>
        </div>
      </div>
      
      <script>
        document.getElementById('currentDate').innerText = new Date().toLocaleString('vi-VN');
      </script>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✉️ Email gửi thành công đến: ${userEmail}`);
  } catch (error) {
    console.error(`❌ Lỗi gửi email: ${error.message}`);
  }
};

// API cập nhật trạng thái và gửi email thông báo
app.put("/api/registrations/status/:id", async (req, res) => {
  try {
    const { status, reason } = req.body;
    const id = req.params.id;

    // Tìm bản ghi trước khi cập nhật
    const record = await Registration.findById(id);
    if (!record) {
      return res.status(404).json({ error: "Không tìm thấy bản ghi" });
    }

    // Cập nhật trạng thái và lý do (nếu có)
    record.status = status;
    if (typeof reason !== "undefined") record.reason = reason;
    await record.save();

    // Gửi email thông báo nếu có email, kèm lý do
    if (record.email) {
      await sendStatusEmail(
        record.email,
        status,
        record.visitorName,
        record.reason,
      );
    }

    res.json({ message: "✅ Đã cập nhật trạng thái và gửi email thành công!" });
  } catch (error) {
    console.error("Lỗi:", error);
    res.status(500).json({ error: "Lỗi cập nhật trạng thái" });
  }
});
