# Triển khai Privacy-First AI trên Render

Hướng dẫn này giữ nguyên đăng nhập ASP.NET và SQLite. Giao diện và API được phục vụ cùng một origin HTTPS; không đưa file cơ sở dữ liệu hoặc khóa bí mật vào Git.

## Chuẩn bị mã nguồn

1. Đưa thư mục `Privacy-First-AI-App-UI` lên một repository GitHub riêng tư.
2. Xác nhận `database/app.sqlite`, `.env` và các khóa API không có trong commit. `.gitignore` và `.dockerignore` đã loại trừ các tệp này.
3. Nếu cần chuyển tài khoản hiện có, sao lưu `database/app.sqlite` riêng. Không tải file đó lên GitHub.

## Tạo dịch vụ

1. Trong Render, chọn **New → Web Service** rồi kết nối repository.
2. Chọn **Docker**. Nếu repository chính là thư mục app, đặt Dockerfile path là `server/Dockerfile` và build context là thư mục gốc của repository.
3. Tạo persistent disk cho web service, mount path `/var/data`.
4. Chỉ chạy một instance khi dùng SQLite. Dockerfile đặt `DATABASE_DIR=/var/data`; dữ liệu tài khoản và workspace sẽ được ghi trên disk này.
5. Deploy. Render cấp URL HTTPS; dùng cùng URL trên mọi thiết bị.

Render yêu cầu persistent disk gắn với dịch vụ trả phí. Không xóa hoặc thay disk khi còn cần dữ liệu. Hãy giữ bản sao lưu riêng trước khi thay đổi cấu hình lưu trữ.

## Khóa AI tùy chọn

Nếu bật tính năng AI, thêm `AI_API_KEY` trong **Service → Environment** của Render. Không ghi khóa này vào mã nguồn, `api-config.js`, `render.yaml` hay file `.env` được commit.

## Tài khoản đã tạo ở máy cá nhân

Lần deploy đầu tiên sẽ tạo database mới trên cloud. Tài khoản trong database local không tự chuyển lên. Nếu cần giữ chúng, dừng local server và tạo bản sao lưu SQLite nhất quán; sau khi dịch vụ cloud đã mount disk, chuyển file vào `/var/data/app.sqlite` qua kênh quản trị riêng rồi khởi động lại dịch vụ. Không dùng GitHub làm kênh chuyển database. Nếu chưa cần giữ tài khoản cũ, hãy tạo tài khoản mới trên URL cloud.

## Bảo vệ đăng nhập

- Mật khẩu chỉ được lưu dạng PBKDF2-HMAC-SHA256 hash với salt riêng; mã mới dùng 600.000 vòng. Database cũ được nhận diện theo work factor 210.000 và được nâng cấp hash sau lần đăng nhập thành công đầu tiên.
- Đăng ký và đổi mật khẩu giới hạn độ dài 8–256 ký tự; đăng nhập và đăng ký được giới hạn tốc độ theo IP.
- Phiên đăng nhập có thời hạn 12 giờ, chỉ giữ trong bộ nhớ backend và bị thu hồi khi đăng xuất. Người dùng cần đăng nhập lại sau khi dịch vụ khởi động lại.
- Chỉ chia sẻ URL HTTPS. Không gửi hoặc ghi mật khẩu, token phiên, database hay khóa API vào log/chats/issues.

## Quyền riêng tư giữa người dùng

- Tên hiển thị là tên duy nhất được đưa ra giao diện. Email không được trả về trong phản hồi đăng nhập/đăng ký hoặc hồ sơ; API hồ sơ chỉ trả dữ liệu của phiên đã xác thực. App không có API công khai liệt kê tài khoản.
- Mật khẩu không được trả lại từ API và chỉ lưu dưới dạng hash có salt riêng.
- Email vẫn được lưu trong SQLite để máy chủ tra cứu tài khoản khi đăng nhập. Người dùng khác không truy cập được trường này qua API, nhưng người có quyền quản trị máy chủ hoặc đọc disk/database có thể xem email. Muốn ẩn email cả khỏi đơn vị vận hành cloud cần thiết kế mã hóa dữ liệu/nhà cung cấp xác thực riêng.
- `database/app.sqlite` bị loại khỏi Git và Docker build. Nếu file này từng được commit lên repository trước đây, cần xóa cả lịch sử chứa file và đổi thông tin xác thực liên quan.
