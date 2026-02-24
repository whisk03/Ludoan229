# ⚡ Hướng Dẫn Nhanh Sửa Lỗi Gmail

## 🎯 Vấn Đề Hiện Tại

Lỗi gửi email: **Invalid login: Username and Password not accepted**

---

## ✅ Các Bước Sửa

### Bước 1: Xác Minh 2FA Đã Bật

Truy cập: https://myaccount.google.com/security

Tìm **"2-Step Verification"** và kiểm tra:

- ✅ Nó phải hiển thị "Status: On"
- Nếu chưa bật → Nhấp "Enable 2-Step Verification"

### Bước 2: Tạo/Kiểm Tra Lại App Password

1. Truy cập: https://myaccount.google.com/apppasswords
2. Chọn:
   - **App**: `Mail`
   - **Device**: `Windows PC`
3. Google sẽ tạo/hiển thị mật khẩu **16 ký tự** (có dấu cách)
4. **Sao chép** toàn bộ (bao gồm dấu cách)

**Ví dụ:**

```
abcd efgh ijkl mnop
```

### Bước 3: Cập Nhật `.env`

Mở file `backend/.env` và cập nhật:

```dotenv
GMAIL_USER=conminh8833@gmail.com
GMAIL_PASSWORD=diux hqtd ajgm pzdh
MONGODB_URI=mongodb://127.0.0.1:27017/registration_229
PORT=5000
```

⚠️ **QUAN TRỌNG:**

- Không có dấu ngoặc kép
- Password phải có dấu cách giữa các nhóm
- Đúng 16 ký tự (không kể dấu cách)
- Lưu file sau khi sửa

### Bước 4: Chạy Test Lại

Mở PowerShell và chạy:

```bash
cd "d:\Quang\Web code\Main project\Form_registration_229\backend"
node test-email.js
```

**Kết quả mong muốn:**

```
✅ Gmail credentials verified successfully!
✅ Test email sent successfully!
✅ Your Gmail is correctly configured
```

---

## 🐛 Nếu Vẫn Lỗi

Kiểm tra:

1. ❓ Bạn dùng App Password hay mật khẩu tài khoản Gmail? → **Phải dùng App Password**
2. ❓ Password có bao gồm dấu cách? → **Có, phải giữ dấu cách**
3. ❓ Kiểm tra email có typo? → **Kiểm tra lại từng ký tự**
4. ❓ Đã save `.env`? → **Lưu file**
5. ❓ Đã close editor? → **Để chắc chắn thay đổi được lưu**

---

## 📞 Cần Hỗ Trợ?

Sau khi làm các bước trên, chạy lại:

```bash
node test-email.js
```

Và chia sẻ kết quả (nếu vẫn có lỗi).
