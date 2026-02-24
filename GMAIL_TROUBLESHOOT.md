# 🔧 Khắc Phục Lỗi Gmail Authentication

## ❌ Lỗi: "Invalid login: Username and Password not accepted"

### Nguyên Nhân Phổ Biến & Cách Sửa

## 1️⃣ **Kiểm Tra 2FA (Two-Factor Authentication)**

Gmail yêu cầu 2FA TRƯỚC khi có thể tạo App Password.

**Kiểm tra xem đã bật 2FA chưa:**

1. Truy cập: https://myaccount.google.com/security
2. Tìm **"2-Step Verification"**
3. Nếu chưa bật → Nhấp "Enable 2-Step Verification"
4. Làm theo hướng dẫn (xác minh bằng điện thoại)

---

## 2️⃣ **Kiểm Tra & Tạo Lại App Password**

App Password khác với mật khẩu tài khoản Gmail thường.

**Bước để tạo lại:**

1. Đảm bảo 2FA **đã bật**
2. Truy cập: https://myaccount.google.com/apppasswords
3. Chọn:
   - **Select app**: `Mail`
   - **Select device**: `Windows` (hoặc OS của bạn)
4. Google sẽ hiển thị **16 ký tự** (có dấu cách giữa các nhóm)
5. **Sao chép toàn bộ 16 ký tự** bao gồm các dấu cách

**Ví dụ đúng:**

```
abcd efgh ijkl mnop
```

---

## 3️⃣ **Cập Nhật `.env`**

Mở `backend/.env` và đảm bảo định dạng đúng:

```dotenv
GMAIL_USER=conminh8833@gmail.com
GMAIL_PASSWORD=diux hqtd ajgm pzdh
MONGODB_URI=mongodb://127.0.0.1:27017/registration_229
PORT=5000
```

⚠️ **QUAN TRỌNG:**

- ❌ Không có dấu ngoặc kép
- ❌ Không có dấu = thêm
- ✅ App Password phải có **dấu cách giữa các nhóm**
- ✅ Đúng 16 ký tự (không kể dấu cách)

---

## 4️⃣ **Test Cấu Hình**

Nếu vẫn lỗi, hãy test email trực tiếp. Chạy:

```bash
cd backend
node test-email.js
```

---

## 5️⃣ **Những Điều Cần Kiểm Tra Lại**

- [ ] 2FA đã bật trên Gmail?
- [ ] App Password được tạo từ https://myaccount.google.com/apppasswords?
- [ ] Email trong `.env` giống email Google?
- [ ] Password trong `.env` có 16 ký tự (đếm không kể dấu cách)?
- [ ] Không có dấu cách ở đầu hoặc cuối trong `.env`?
- [ ] Backend đã restart sau khi thay đổi `.env`?

---

## 6️⃣ **Nếu Vẫn Không Hoạt Động**

Hãy thử cách này - cho phép "Ứng dụng ít bảo mật":

1. Truy cập: https://myaccount.google.com/lesssecureapps
2. Bật "Allow less secure apps" (nếu còn có tùy chọn này)
3. Restart backend và thử lại

⚠️ **Lưu ý:** Google đang loại bỏ tùy chọn này. Cách tốt nhất vẫn là sử dụng App Password với 2FA.

---

## 📋 Checklist Kiểm Tra

```
2FA Status: [ ] Enabled
App Password: [ ] Created at apppasswords
.env file: [ ] Updated correctly
Backend: [ ] Restarted after .env change
Test: [ ] Run test-email.js
```

Nếu vẫn gặp lỗi sau khi làm các bước này, vui lòng chia sẻ:

- ❌ Exact error message
- Kết quả từ `test-email.js`
- Xác nhận 2FA đã bật
