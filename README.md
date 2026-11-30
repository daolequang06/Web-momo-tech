# Privacy-First AI

Ứng dụng web hỗ trợ mua sắm và bán hàng an toàn, gồm hai vai trò người mua và người bán. Luồng AI tập trung vào trợ lý mua sắm và sàng lọc link/tin nhắn đáng ngờ.

## Công nghệ

- Frontend: HTML, CSS và JavaScript thuần.
- Backend: ASP.NET Core Minimal API.
- Lưu trữ: SQLite.
- AI tùy chọn: API tương thích OpenAI, chỉ được gọi từ backend.

## Chạy trên máy cá nhân

1. Cài .NET SDK 10.
2. Mở PowerShell tại thư mục `Privacy-First-AI-App-UI`.
3. Chạy `./start-sqlite.ps1`.
4. Script tự mở `http://127.0.0.1:8765/`. Nếu trình duyệt chưa mở, truy cập địa chỉ này và tạo tài khoản người mua hoặc người bán.

Không cần cấu hình khóa AI để thử ứng dụng. Khi chưa có `AI_API_KEY`, chức năng quét dùng bộ quy tắc trên máy chủ và giao diện đánh dấu rõ chế độ dự phòng.

## Cấu hình AI và CORS

Sao chép `.env.example` làm danh sách biến môi trường tham khảo và đặt giá trị vào môi trường của tiến trình backend. PowerShell không tự nạp tệp `.env`.

- `AI_API_KEY`: khóa bí mật cho API tương thích OpenAI. Không đặt khóa này trong HTML, JavaScript hoặc repo.
- `AI_BASE_URL`, `AI_MODEL`: địa chỉ và model của nhà cung cấp.
- `PRIVACY_FIRST_AI_ALLOWED_ORIGINS`: danh sách origin chính xác, phân cách bằng dấu phẩy. Khi triển khai, thay các origin local bằng origin HTTPS của frontend.
- `PRIVACY_FIRST_AI_DATA_DIR`: thư mục lưu `app.sqlite`.
- `PORT`: cổng backend; nền tảng hosting thường tự cung cấp biến này.

Nếu frontend và backend chạy trên hai máy chủ khác nhau, cập nhật `window.PRIVACY_FIRST_AI_API_BASE` trong `api-config.js` thành URL HTTPS của backend.

Ví dụ đặt biến trong PowerShell trước khi chạy server:

```powershell
$env:AI_API_KEY = "your-secret-key"
$env:AI_MODEL = "gpt-4o-mini"
$env:PRIVACY_FIRST_AI_ALLOWED_ORIGINS = "http://127.0.0.1:8765"
./start-sqlite.ps1
```

Trước khi gửi văn bản đến LLM, backend che số điện thoại, email và các dãy số dài. Kết quả quét được lưu theo tài khoản trong `scan_history`. Nội dung ảnh không được tải lên; hiện người dùng cần dùng OCR riêng, tự che thông tin cá nhân rồi dán phần chữ vào màn hình quét. Điểm rủi ro chỉ là sàng lọc, không xác nhận một website an toàn tuyệt đối.

## Tính năng còn dùng dữ liệu minh họa

Danh mục Shop, giá, đơn hàng, số liệu tài chính và phân tích thị trường vẫn là dữ liệu mẫu. Tìm kiếm trên sàn mở trang tìm kiếm công khai, chưa kết nối API sản phẩm hay thanh toán. Trợ lý gọi công cụ nội bộ đơn giản; dữ liệu mua sắm trực tiếp của các sàn chưa khả dụng.

## Triển khai

Backend hiện lắng nghe HTTP và phù hợp để chạy local hoặc sau reverse proxy. Khi triển khai công khai, cần cấu hình HTTPS tại hosting, đặt `AI_API_KEY` trong kho bí mật của nền tảng, đặt `PRIVACY_FIRST_AI_ALLOWED_ORIGINS` thành đúng origin HTTPS của frontend, và gắn lưu trữ bền vững cho thư mục SQLite. Tài liệu này chưa đại diện cho một bản đã triển khai trực tuyến.
