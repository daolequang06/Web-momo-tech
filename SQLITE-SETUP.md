# Kết nối SQLite trong VS Code

Ứng dụng dùng SQLite cục bộ cho tài khoản và dữ liệu workspace. Backend .NET cũng phục vụ giao diện; gói Portable tự phục vụ cả giao diện và API để máy nhận không cần VS Code.

## Chạy ứng dụng

1. Mở thư mục dự án trong VS Code.
2. Chạy `start-sqlite.ps1` trong PowerShell. Backend sẽ chạy tại `http://127.0.0.1:8765` và tự mở giao diện ở địa chỉ này.
3. Nếu trình duyệt không tự mở, truy cập `http://127.0.0.1:8765/`. Không mở `index.html` qua Live Server hoặc `file://` khi dùng SQLite.
4. Tạo tài khoản hoặc đăng nhập. Tài khoản và dữ liệu workspace được lưu trong `database/app.sqlite`.

Lần đầu chạy cần .NET 10 SDK và kết nối mạng để tải gói `Microsoft.Data.Sqlite`. API chỉ lắng nghe trên máy này. Token đăng nhập chỉ tồn tại trong bộ nhớ và cần đăng nhập lại sau khi tải lại trang hoặc khởi động lại API.

## Cấu trúc SQLite

- `users`: email, tên, vai trò, salt và hash PBKDF2 của mật khẩu, thời điểm tạo.
- `workspace_state`: trạng thái ứng dụng JSON riêng cho từng tài khoản.

VS Code Explorer hiển thị tệp database trong `database/`. Có thể mở tệp bằng tiện ích SQLite Viewer/Explorer để xem bảng; tiện ích không cần thiết để ứng dụng hoạt động.

## AI backend

Backend đọc `AI_BASE_URL`, `AI_MODEL`, `AI_API_KEY` từ môi trường máy chủ (mẫu trong `server/.env.example`). Không đặt khóa trong JavaScript hoặc commit khóa thật. `/api/ai/scan` kết hợp luật URL/từ khóa với LLM, lưu kết quả vào `scan_history`, và trả fallback nếu LLM lỗi. `/api/ai/assistant` dùng công cụ nội bộ cho tìm sản phẩm minh họa, sàng lọc link và tổng hợp chi tiêu; chỉ gửi nội dung hội thoại đã che số điện thoại/email/dãy số cùng kết quả tổng hợp cần thiết.

Giới hạn gọi hiện tại theo tiến trình, không thay thế rate limit dùng chung cho triển khai nhiều instance. Ảnh chưa gửi tới LLM vì chưa có OCR/che PII ở phía máy chủ; API trả thông báo fallback để không tải ảnh nhạy cảm lên nhà cung cấp AI.

## Đóng gói gửi sang máy Windows khác

Chạy `publish-portable.ps1`. Gửi cả thư mục `portable/PrivacyFirstAI` cho người nhận. Họ chạy `Start-PrivacyFirstAI.bat`; trình duyệt sẽ mở giao diện và SQLite được tạo cạnh ứng dụng. Gói này dành cho Windows x64, tự chứa .NET và không cần SDK, VS Code, Live Server hay Internet sau khi đã tạo gói.

Mỗi bản sao dùng SQLite riêng trong thư mục `database`. Tài khoản của máy này không tự đồng bộ sang máy khác; để dùng chung tài khoản/dữ liệu giữa nhiều máy cần triển khai backend và database trên một máy chủ dùng chung.
