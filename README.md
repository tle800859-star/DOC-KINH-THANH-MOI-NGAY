# Đọc Kinh Thánh Mỗi Ngày — Bản nâng cấp v2

Trang web tĩnh (static) giúp đọc trọn 66 sách Kinh Thánh trong 365 ngày, kèm ôn tập trắc nghiệm, bài suy ngẫm, video và bộ sưu tập trích dẫn câu gốc. Không cần cài đặt, không cần khóa API, không cần máy chủ riêng.

## Cấu trúc thư mục

| File | Vai trò |
| --- | --- |
| `index.html` | Cấu trúc trang |
| `styles.css` | Giao diện (xanh trời / trắng / vàng kim, dùng tốt trên điện thoại và máy tính) |
| `data.js` | Toàn bộ dữ liệu: 66 sách, chủ đề 12 tháng, câu gốc, 24 câu trắc nghiệm, bài suy ngẫm, video |
| `app.js` | Logic: lộ trình, tiến độ, tìm kiếm, ôn tập, hộp thoại, trích dẫn |

## Những gì đã nâng cấp so với bản v1.0.3

- **Lộ trình đủ và đúng**: tự động sinh 365 ngày đọc bao phủ đủ **66 sách, 1189 chương**, mỗi chương xuất hiện đúng một lần theo thứ tự sách (3–4 chương/ngày). Mỗi ngày hiển thị rõ phần đọc, ví dụ “Sáng-thế-ký 1–3”.
- **Tiến độ chính xác**: phần trăm = số ngày đã đọc ÷ 365 (làm tròn 1 chữ số thập phân). Ví dụ đọc 2 ngày hiển thị **0,5%**. Không còn ngày nào bị đánh dấu sẵn; chỉ những ngày bạn tự đánh dấu mới được tính.
- **Lưu tiến độ thật**: đánh dấu “đã đọc xong” từng ngày, nút “Tiếp tục đọc” nhảy đến ngày chưa đọc đầu tiên, nút “Bài đọc hôm nay” theo ngày trong năm, và đặt lại tiến độ có hỏi xác nhận.
- **Tìm kiếm & lọc**: tìm theo tên sách (gõ có dấu hoặc không dấu đều được) hoặc số ngày; lọc tất cả / đã đọc / chưa đọc; tab chọn 12 tháng kèm chủ đề và câu gốc của tháng. Tháng 1 giữ nguyên chủ đề Đức Chúa Trời Elohim, Ngày Sa-bát và Lễ Vượt Qua Giao Ước Mới cùng các câu gốc nền tảng.
- **Chi tiết từng ngày**: nhấn vào một ngày để xem phần đọc, chủ đề tháng, câu gốc của tháng và viết ghi chú cá nhân.
- **Câu gốc trong ngày** tự xoay vòng theo ngày, lấy từ danh sách đã loại trùng và sửa lỗi chính tả.
- **Ôn tập**: 24 câu trắc nghiệm (2 câu/tháng), chọn ôn theo tháng hoặc tất cả, chấm đúng/sai ngay kèm giải thích và câu Kinh Thánh tham chiếu, có điểm và nút làm lại.
- **Bài suy ngẫm**: 3 bài đọc trọn vẹn ngay trên trang (đã sửa lỗi chính tả ở tiêu đề bài về thói quen cầu nguyện buổi sáng).
- **Video tải nhanh hơn**: 2 video hiện có chỉ tải khi bạn nhấn nút phát.
- **Trích dẫn**: bộ sưu tập câu gốc đã loại trùng, sửa lỗi chữ; thêm trích dẫn của riêng bạn và xóa được trích dẫn đã thêm.
- **Dễ dùng hơn**: giao diện đáp ứng mọi kích thước màn hình, có nhãn cho trình đọc màn hình, trạng thái tập trung (focus) rõ ràng, hộp thoại đóng bằng phím Esc và giữ tiêu điểm bên trong.

## Cách đưa lên Vercel

Trang này không cần bước build. Có hai cách:

**Cách 1 — Thay file trong repo hiện tại (khuyến nghị nếu trang đang nối với Git):**
1. Giải nén file zip.
2. Sao chép 5 file (`index.html`, `styles.css`, `app.js`, `data.js`, `README.md`) vào thư mục gốc của repo, ghi đè các file cũ.
3. Commit và push; Vercel sẽ tự triển khai bản mới. Giữ nguyên tên miền hiện tại.

**Cách 2 — Tạo project mới từ thư mục:**
1. Vào Vercel → **Add New… → Project**.
2. Chọn import repo chứa các file trên, hoặc kéo-thả thư mục đã giải nén nếu tài khoản của bạn hỗ trợ.
3. Ở phần cấu hình: **Framework Preset: Other**, để trống **Build Command** và **Output Directory** (hoặc để mặc định thư mục gốc).
4. Nhấn **Deploy**.

Sau khi triển khai, nếu trình duyệt vẫn hiện bản cũ, hãy tải lại trang bằng tổ hợp phím Ctrl+F5 (hoặc thêm `?v=2` vào cuối địa chỉ).

## Lưu ý về dữ liệu cá nhân

- Tiến độ đọc, ghi chú từng ngày và trích dẫn bạn tự thêm được lưu trong **localStorage của trình duyệt** trên thiết bị đang dùng. Không cần tài khoản, không gửi dữ liệu đi đâu.
- Vì lưu theo trình duyệt nên **chưa đồng bộ giữa điện thoại và máy tính**; xóa dữ liệu trình duyệt sẽ xóa tiến độ. Nếu sau này muốn đồng bộ tài khoản, cần bổ sung backend và đăng nhập.
- Đặt lại tiến độ chỉ xóa dấu “đã đọc”, ghi chú cá nhân vẫn được giữ.

## Cách chỉnh sửa nội dung

Mở `data.js` bằng bất kỳ trình soạn thảo văn bản nào:

- **Chủ đề tháng**: sửa `title`, `summary`, `coreVerse` trong mảng `MONTHS` (tháng 1 có thêm `corePoints` và `foundationVerses`).
- **Câu trắc nghiệm**: sửa hoặc thêm phần tử trong mảng `QUIZ`. Mỗi câu gồm `month` (1–12), `question`, `options` (4 lựa chọn), `answer` (chỉ số đáp án đúng, đếm từ 0), `explanation`, `reference`.
- **Câu gốc / trích dẫn**: sửa mảng `VERSES` (mỗi mục gồm `text`, `reference`, `topic`).
- **Bài suy ngẫm**: sửa mảng `REFLECTIONS` (`title`, `excerpt`, `body` là các đoạn văn).
- **Video**: sửa mảng `VIDEOS` (`id` là mã video YouTube, `title` là tiêu đề hiển thị).

Không nên sửa bảng `BOOKS` (tên sách và số chương) trừ khi bạn chắc chắn, vì lộ trình 365 ngày được sinh tự động từ bảng này.
