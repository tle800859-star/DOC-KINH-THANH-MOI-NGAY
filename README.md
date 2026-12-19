# Đọc Kinh Thánh Mỗi Ngày — Bản v5.7 (tối ưu tìm kiếm Google / SEO)

Bản v5.7 **giữ nguyên toàn bộ nội dung và tính năng v5.6** (5 lộ trình, bài kiểm tra, 42 bài suy ngẫm, 168 video, 120 trích dẫn), chỉ tối ưu để Google tìm thấy trang: thêm `robots.txt` và `sitemap.xml`, thẻ canonical chỉ về địa chỉ chính https://doc-kinh-thanh-moi-ngay.vercel.app/ (tránh Google nhầm với địa chỉ -g4z3), thẻ chia sẻ Open Graph/Twitter, dữ liệu cấu trúc JSON-LD (WebSite/WebApplication), `meta robots index, follow`, `theme-color` và tiêu đề/mô tả giàu từ khóa tự nhiên (đọc Kinh Thánh mỗi ngày, lộ trình đọc Kinh Thánh, WATV). Không thay đổi nội dung hiển thị.

## Đưa trang lên Google (Google Search Console)

1. Tải bản v5.7 lên GitHub như mục "Cách đưa lên Vercel" bên dưới (nay có **7 file**, thêm `robots.txt` và `sitemap.xml`), chờ Vercel triển khai **Ready**.
2. Kiểm tra mở được: https://doc-kinh-thanh-moi-ngay.vercel.app/robots.txt và https://doc-kinh-thanh-moi-ngay.vercel.app/sitemap.xml
3. Vào https://search.google.com/search-console , đăng nhập tài khoản Google, chọn **Thêm tài sản (Add property)** → **Tiền tố URL (URL prefix)** → nhập `https://doc-kinh-thanh-moi-ngay.vercel.app/` → **Tiếp tục**.
4. Xác minh quyền sở hữu bằng cách **Thẻ HTML (HTML tag)**: Google đưa một thẻ `<meta name="google-site-verification" ...>` — thẻ này cần được dán vào phần `<head>` của `index.html` rồi tải lại file lên GitHub, chờ Vercel Ready, rồi mới nhấn **Xác minh (Verify)**. (Không gửi mã xác minh qua chat công khai; chỉ dán vào file trang của mình.)
5. Sau khi xác minh, vào mục **Sơ đồ trang web (Sitemaps)** ở cột trái, nhập `sitemap.xml` rồi nhấn **Gửi (Submit)**.
6. Vào **Kiểm tra URL (URL Inspection)**, dán địa chỉ trang chính, nhấn **Yêu cầu lập chỉ mục (Request indexing)**.
7. Google thường cần vài ngày đến vài tuần để đưa trang vào kết quả tìm kiếm; thứ hạng phụ thuộc nội dung và mức độ liên quan, không đảm bảo lên top ngay. Chia sẻ địa chỉ chính (không đuôi -g4z3) khi giới thiệu trang để Google dồn tín hiệu về một địa chỉ.

Bản v5.6 **giữ nguyên toàn bộ v5.5** (5 lộ trình, bài kiểm tra, 42 bài suy ngẫm, 42 video ngắn, 42 video bài giảng dài, 120 trích dẫn), chỉ thêm **84 video Giảng đạo** từ trang Thờ phượng trực tuyến (worship1.watv.org/vi/sermon): mỗi tháng của mỗi lộ trình thêm 2 video khớp chủ đề tháng — Lộ Trình 1 và 2 mỗi lộ trình 24 video, Lộ Trình 3, 4, 5 mỗi lộ trình 12 video. Mục Video có thêm nút lọc **Giảng đạo** bên cạnh **Tất cả / Ngắn / Dài**; mỗi video Giảng đạo có nhãn **Giảng đạo** kèm thời lượng, tháng, chủ đề tháng, tiêu đề, nhấn hình để phát tại chỗ và link “Xem trên trang Giảng đạo”. Tổng số video trên trang: **168**.

Bản v5.5 **giữ nguyên toàn bộ v5.4** (5 lộ trình, bài kiểm tra, 42 bài suy ngẫm, 84 video, 120 trích dẫn), chỉ đổi tên nhãn tình trạng **“Muốn bỏ nhóm/bỏ Đức Chúa Trời”** trong bộ lọc trích dẫn.

Bản v5.4 **giữ nguyên toàn bộ v5.3** (5 lộ trình, bài kiểm tra, 42 bài suy ngẫm, 84 video), chỉ bổ sung chủ đề trích dẫn **Muối và sự sáng**: gộp Ma-thi-ơ 5:13, 5:14, 5:16 thành đoạn **Ma-thi-ơ 5:13-16** và thêm **7 đoạn** Phan Khôi 1925 (Rô-ma 12:1-2; I Cô-rinh-tô 6:15-20; Hê-bơ-rơ 12:14-17; Hê-bơ-rơ 13:4; Ê-phê-sô 4:17-24; Ê-phê-sô 5:1-5; Rô-ma 15:2, 4), tổng **120 trích dẫn**, chủ đề Muối và sự sáng có **11 đoạn**, **11 chủ đề**, mọi tổ hợp lọc **11 chủ đề × 8 tình trạng** đều có câu. Nguyên văn các câu còn lại giữ nguyên.

Bản v5.3 **giữ nguyên toàn bộ v5.2** (5 lộ trình, bài kiểm tra, 42 bài suy ngẫm, 84 video, 109 trích dẫn cũ), chỉ thêm chủ đề trích dẫn mới **Muối và sự sáng** với **6 câu** Phan Khôi 1925 (Ma-thi-ơ 5:13, 5:14, 5:16; Giăng 8:12; I Phi-e-rơ 2:9; Ê-sai 60:1), tổng **115 trích dẫn**, **11 chủ đề**. Chủ đề mới được gắn nhãn tình trạng theo mẫu 2-2-2-2-2-2-1-1 nên mọi tổ hợp lọc **11 chủ đề × 8 tình trạng** đều có câu. Nguyên văn 109 câu cũ giữ nguyên.

Bản v5.2 **giữ nguyên toàn bộ v5.1** (5 lộ trình, bài kiểm tra, 42 bài suy ngẫm, 84 video), chỉ bổ sung mục trích dẫn: gắn **133 nhãn chéo** chủ đề/tình trạng vào các câu sẵn có và thêm **2 câu mới** Phan Khôi 1925 (Giê-rê-mi 6:14; Xuất Ê-díp-tô Ký 20:10), tổng **109 trích dẫn**. Nhờ vậy mọi tổ hợp lọc **10 chủ đề × 8 tình trạng** đều có câu: mỗi chủ đề có ít nhất 2 câu cho từng tình trạng khích lệ (Yếu đức tin; Bị áp lực, bắt bớ; Khó khăn, hoạn nạn; Nản lòng, mất hy vọng; Lo sợ, bất an; Muốn bỏ nhóm/bỏ Đức Chúa Trời) và ít nhất 1 câu cho Gia đình và Gặp tiên tri giả, giáo lý sai. Nguyên văn 107 câu cũ giữ nguyên.

Bản v5.1 **giữ nguyên toàn bộ v5**, chỉ thay 12 video đã hỏng (hình thu nhỏ xám, không phát được) bằng video cùng kênh chính thức @wmscog_vi: 2 video ngắn Lộ Trình 2 (Tháng 2 “Các lễ trọng thể trong Siôn và sự cứu rỗi” 4:10; Tháng 3 “Hãy nhớ ngày Sabát đặng làm nên ngày thánh” 4:03), 3 video ngắn Lộ Trình 4 (Tháng 3, 5, 6), 4 video ngắn Lộ Trình 5 (Tháng 1, 4, 5, 6) và 3 video bài giảng dài (Lộ Trình 2 Tháng 6, Lộ Trình 3 Tháng 3, Lộ Trình 5 Tháng 5). Toàn bộ 84 video đã được kiểm tra hình thu nhỏ còn hoạt động.

Bản v5 **giữ nguyên toàn bộ v4**: 5 lộ trình gốc, bài kiểm tra của từng lộ trình, 42 bài suy ngẫm, 107 trích dẫn Phan Khôi 1925 và 42 video ngắn. Điểm mới duy nhất là thêm **42 video bài giảng dài**.

## Điểm mới của v5

- **Video Giảng đạo (thêm 84 video ở v5.6, tổng 168 video):** như mô tả ở đầu file.
- **Video bài giảng dài (thêm 42 video, tổng 84 video ở v5):** mỗi tháng của mỗi lộ trình nay có một video ngắn như v4 và một video bài giảng dài khoảng 19–36 phút bên cạnh, đều từ kênh chính thức @wmscog_vi — Lộ Trình 1 và 2 mỗi lộ trình 12 video ngắn + 12 video dài, Lộ Trình 3, 4, 5 mỗi lộ trình 6 video ngắn + 6 video dài. Mục Video có nút lọc **Tất cả / Ngắn / Dài**; mỗi video có nhãn **Ngắn** hoặc **Dài** kèm thời lượng, ghi rõ tháng, chủ đề tháng và tiêu đề; hiện hình thu nhỏ, nhấn mới phát, và tự đổi theo lộ trình đang chọn.
- **Suy ngẫm theo lộ trình (42 bài):** mục Suy ngẫm tự đổi theo lộ trình đang chọn — Lộ Trình 1 và 2 mỗi lộ trình 12 bài, Lộ Trình 3, 4, 5 mỗi lộ trình 6 bài, theo chủ đề từng tháng của lộ trình đó. Mỗi bài có câu gốc chính, nội dung ngắn, câu hỏi tự xét và lời cầu nguyện kết thúc, kèm nút “Đọc bài gốc trên WATV” dẫn tới bài giảng chính thức trên watv.org. Bài của tháng hiện tại được làm nổi bật.
- **Trích dẫn Kinh Thánh bản dịch Phan Khôi 1925 (120 câu):** các câu theo 11 chủ đề (Đức tin, Bình an, Hy vọng, Tình yêu thương, Cầu nguyện, Ngày Sa-bát, Lễ Vượt Qua, Đức Chúa Trời Mẹ, Sự khôn ngoan, Muối và sự sáng, Nước Thiên Đàng) gộp với các nhóm theo tình trạng người cần giúp (Yếu đức tin; Bị áp lực, bắt bớ; Khó khăn, hoạn nạn; Nản lòng, mất hy vọng; Lo sợ, bất an; Muốn bỏ nhóm/bỏ Đức Chúa Trời; Gia đình; Gặp tiên tri giả, giáo lý sai), đã gắn nhãn chéo để lọc kết hợp chủ đề + tình trạng luôn có câu. Có lọc theo chủ đề, lọc theo tình trạng, tìm kiếm, nút Sao chép và Chia sẻ. Câu gốc trong ngày xoay vòng qua 60 câu theo chủ đề. Vẫn thêm/xóa được trích dẫn cá nhân như trước.

## 5 lộ trình (giữ nguyên)

1. 📜 **Lộ Trình 1:** Theo Tiến Trình Lịch Sử & Lời Tiên Tri (Cựu Ước ➔ Tân Ước) — 12 tháng, 150 ngày đọc.
2. 🕊️ **Lộ Trình 2:** Theo Chuyên Đề Lẽ Thật Giao Ước Mới (Song Song 2 Ước - WATV.ORG) — 12 tháng, 264 ngày đọc, 1.189 chương. Đây là lộ trình mặc định như bản gốc.
3. ⚡ **Lộ Trình 3:** Lộ Trình 6 Tháng Nhanh (Tân Ước & Tiên Tri Trọng Tâm - 2 Chương/Ngày) — 6 tháng, 144 ngày đọc.
4. 🎒 **Lộ Trình 4:** Lộ Trình Học Sinh Cấp 2 (THCS: 11-14 Tuổi - Thiếu Niên Đức Tin) — 6 tháng, 67 ngày đọc.
5. 🎓 **Lộ Trình 5:** Lộ Trình Học Sinh Cấp 3 (THPT: 15-18 Tuổi - Định Hướng & Lẽ Thật) — 6 tháng, 66 ngày đọc.

Mỗi tháng có bài kiểm tra 3 câu như bản gốc: trắc nghiệm, Đúng/Sai và tự luận ngắn (có đáp án mẫu/gợi ý). Đổi lộ trình thì bài kiểm tra, video và bài suy ngẫm đổi theo. Riêng Lộ Trình 1 có bộ câu hỏi riêng cho Tháng 1–3, Tháng 4–12 dùng ngân hàng câu hỏi chung như bản gốc; Lộ Trình 3 cũng dùng ngân hàng chung như bản gốc.

## Tính năng giữ nguyên từ v3

- Tiến độ lưu **riêng cho từng lộ trình** trên trình duyệt (localStorage), phần trăm tính đúng (ví dụ 2/264 ngày = 0,8%), không đánh dấu sẵn ngày nào.
- Lộ trình đang chọn được ghi nhớ cho lần mở sau.
- Tìm kiếm trong lộ trình theo tên sách, số ngày hoặc chủ đề; lọc đã đọc/chưa đọc.
- Nút "Tiếp tục đọc" và "Bài đọc hôm nay"; ghi chú cá nhân cho từng ngày; thêm/xóa trích dẫn cá nhân.

## Cách đưa lên Vercel (qua GitHub)

Trang là trang tĩnh, không cần build, không cần API key.

1. Giải nén file zip, bạn sẽ có đúng 7 file: `index.html`, `styles.css`, `app.js`, `data.js`, `README.md`, `robots.txt`, `sitemap.xml`.
2. Vào kho GitHub hiện tại của trang, nhánh `main`, chọn **Add file → Upload files**.
3. Chọn cả 7 file trên (không tải file zip, không tải cả thư mục), giữ **Commit directly to the main branch**, nhấn **Commit changes**. GitHub sẽ hỏi ghi đè các file trùng tên — cứ xác nhận.
4. Cả hai địa chỉ Vercel tự triển khai bản mới (Framework Preset: Other, các ô Build/Output/Install để trống như đã cài). Vào Vercel → **Deployments**, chờ bản mới nhất hiện **Ready**.
5. Mở lại địa chỉ trang, nhấn **Ctrl + F5** nếu vẫn thấy bản cũ.

## Cách sửa nội dung

- Toàn bộ dữ liệu (5 lộ trình, bài kiểm tra, video, suy ngẫm, trích dẫn) nằm trong `data.js`. Sửa chữ trong file này rồi tải lại file đó lên GitHub.
- Giao diện nằm ở `index.html` và `styles.css`; logic nằm ở `app.js`. Không nên sửa tên các mã lộ trình (`chronological`, `doctrinal`, `fast6`, `cap2`, `cap3`) vì tiến độ đã lưu gắn với các mã này.

## Lưu ý về dữ liệu cá nhân

Tiến độ đọc, ghi chú, kết quả bài kiểm tra và trích dẫn cá nhân chỉ lưu trong trình duyệt/thiết bị đang dùng (localStorage), chưa đồng bộ giữa điện thoại và máy tính. Xóa dữ liệu trình duyệt sẽ mất các thông tin này.
