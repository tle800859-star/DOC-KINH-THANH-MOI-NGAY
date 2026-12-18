# Đọc Kinh Thánh Mỗi Ngày — Bản v3 (khôi phục 5 lộ trình)

Bản v3 khôi phục **đủ 5 lộ trình gốc và bài kiểm tra của từng lộ trình** (giữ nguyên nội dung), đồng thời giữ các sửa lỗi và tiện ích của bản v2.

## 5 lộ trình

1. 📜 **Lộ Trình 1:** Theo Tiến Trình Lịch Sử & Lời Tiên Tri (Cựu Ước ➔ Tân Ước) — 12 tháng, 150 ngày đọc.
2. 🕊️ **Lộ Trình 2:** Theo Chuyên Đề Lẽ Thật Giao Ước Mới (Song Song 2 Ước - WATV.ORG) — 12 tháng, 264 ngày đọc, 1.189 chương. Đây là lộ trình mặc định như bản gốc.
3. ⚡ **Lộ Trình 3:** Lộ Trình 6 Tháng Nhanh (Tân Ước & Tiên Tri Trọng Tâm - 2 Chương/Ngày) — 6 tháng, 144 ngày đọc.
4. 🎒 **Lộ Trình 4:** Lộ Trình Học Sinh Cấp 2 (THCS: 11-14 Tuổi - Thiếu Niên Đức Tin) — 6 tháng, 67 ngày đọc.
5. 🎓 **Lộ Trình 5:** Lộ Trình Học Sinh Cấp 3 (THPT: 15-18 Tuổi - Định Hướng & Lẽ Thật) — 6 tháng, 66 ngày đọc.

Mỗi tháng có bài kiểm tra 3 câu như bản gốc: trắc nghiệm, Đúng/Sai và tự luận ngắn (có đáp án mẫu/gợi ý). Đổi lộ trình thì bài kiểm tra đổi theo. Riêng Lộ Trình 1 có bộ câu hỏi riêng cho Tháng 1–3, Tháng 4–12 dùng ngân hàng câu hỏi chung như bản gốc; Lộ Trình 3 cũng dùng ngân hàng chung như bản gốc.

## Tính năng

- Tiến độ lưu **riêng cho từng lộ trình** trên trình duyệt (localStorage), phần trăm tính đúng (ví dụ 2/264 ngày = 0,8%), không đánh dấu sẵn ngày nào.
- Lộ trình đang chọn được ghi nhớ cho lần mở sau.
- Tìm kiếm trong lộ trình theo tên sách, số ngày hoặc chủ đề; lọc đã đọc/chưa đọc.
- Nút "Tiếp tục đọc" và "Bài đọc hôm nay"; ghi chú cá nhân cho từng ngày.
- Câu gốc trong ngày xoay vòng, bài suy ngẫm đọc ngay trong trang, 2 video nhấn mới phát, trích dẫn câu gốc và thêm/xóa trích dẫn cá nhân.
- Đã sửa các lỗi chữ của bản cũ (ví dụ tiêu đề bài suy ngẫm về thói quen cầu nguyện buổi sáng), loại câu gốc trùng lặp.

## Cách đưa lên Vercel (qua GitHub)

Trang là trang tĩnh, không cần build, không cần API key.

1. Giải nén file zip, bạn sẽ có đúng 5 file: `index.html`, `styles.css`, `app.js`, `data.js`, `README.md`.
2. Vào kho GitHub hiện tại của trang, nhánh `main`, chọn **Add file → Upload files**.
3. Chọn cả 5 file trên (không tải file zip, không tải cả thư mục), giữ **Commit directly to the main branch**, nhấn **Commit changes**. GitHub sẽ hỏi ghi đè các file trùng tên — cứ xác nhận.
4. Vercel tự triển khai bản mới (Framework Preset: Other, các ô Build/Output/Install để trống như đã cài). Vào Vercel → **Deployments**, chờ bản mới nhất hiện **Ready**.
5. Mở lại địa chỉ trang, nhấn **Ctrl + F5** nếu vẫn thấy bản cũ.

## Cách sửa nội dung

- Toàn bộ dữ liệu (5 lộ trình, bài kiểm tra, câu gốc, suy ngẫm, video) nằm trong `data.js`. Sửa chữ trong file này rồi tải lại file đó lên GitHub.
- Giao diện nằm ở `index.html` và `styles.css`; logic nằm ở `app.js`. Không nên sửa tên các mã lộ trình (`chronological`, `doctrinal`, `fast6`, `cap2`, `cap3`) vì tiến độ đã lưu gắn với các mã này.

## Lưu ý về dữ liệu cá nhân

Tiến độ đọc, ghi chú, kết quả bài kiểm tra và trích dẫn cá nhân chỉ lưu trong trình duyệt/thiết bị đang dùng (localStorage), chưa đồng bộ giữa điện thoại và máy tính. Xóa dữ liệu trình duyệt sẽ mất các thông tin này.
