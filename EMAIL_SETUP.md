# 📧 Hướng Dẫn Cấu Hình Gửi Email Gmail

## Bước 1: Kích hoạt 2FA (Two Factor Authentication) trên Gmail

1. Truy cập: https://myaccount.google.com/
2. Chọn "Security" (Bảo mật) ở menu bên trái
3. Kéo xuống tìm "2-Step Verification"
4. Nhấp vào "2-Step Verification" và làm theo hướng dẫn
5. Xác minh bằng điện thoại của bạn

## Bước 2: Tạo App Password

Sau khi kích hoạt 2FA:

1. Quay lại Security: https://myaccount.google.com/apppasswords
2. Chọn:
   - **Select app**: Choose "Mail"
   - **Select device**: Choose "Windows" (hoặc hệ điều hành của bạn)
3. Google sẽ tạo ra một mật khẩu ứng dụng **16 ký tự** (có dấu cách)
4. **Sao chép** mật khẩu này

## Bước 3: Cấu Hình File `.env`

Mở file `backend/.env` và điền thông tin:

```
GMAIL_USER=your-email@gmail.com
GMAIL_PASSWORD=xxxx xxxx xxxx xxxx
MONGODB_URI=mongodb://127.0.0.1:27017/registration_229
PORT=5000
```

### Ví dụ:

```
GMAIL_USER=my.company.2024@gmail.com
GMAIL_PASSWORD=abcd efgh ijkl mnop
MONGODB_URI=mongodb://127.0.0.1:27017/registration_229
PORT=5000
```

## Bước 4: Chạy Backend

```bash
cd backend
npm install
npm start
# hoặc
nodemon server.js
```

## Bước 5: Test Gửi Email

1. Đăng ký form thông thường (nhập email của bạn)
2. Sau khi submit, đi đến trang Admin (`/admin`)
3. Nhấn nút "Duyệt" hoặc "Từ chối" cho bản ghi
4. Kiểm tra email - bạn sẽ nhận được thông báo tự động

## ⚠️ Lưu Ý Quan Trọng

- **Mật khẩu ứng dụng** khác với mật khẩu tài khoản Gmail thường
- Nếu tài khoản không có 2FA, bạn không thể tạo App Password
- Không chia sẻ file `.env` công khai hoặc lên GitHub
- Nếu email gửi không hoạt động, kiểm tra:
  - Email chính xác chưa?
  - App Password (16 ký tự) chính xác chưa?
  - Đã bật 2FA chưa?
  - MongoDB đang chạy chưa?

## 🔍 Debug: Kiểm tra Logs

Khi cập nhật status, bạn sẽ thấy log trong console:

```
✉️ Email gửi thành công đến: user@example.com
```

hoặc

```
❌ Lỗi gửi email: [lỗi chi tiết]
```

## 📋 Các Trường Email Được Hỗ Trợ

Hệ thống sẽ gửi email khi:

- ✅ Người dùng nhập email khi đăng ký
- ✅ Admin nhấp "Duyệt" hoặc "Từ chối"
- ✅ Email tự động điều chỉnh dựa trên trạng thái

Nếu email trống, hệ thống sẽ bỏ qua việc gửi email (không có lỗi).

---

**Cần giúp?** Kiểm tra console backend để xem thông báo lỗi chi tiết.
