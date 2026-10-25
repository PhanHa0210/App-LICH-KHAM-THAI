# Sổ thai kỳ Màu Hồng — mã nguồn tham chiếu

Bản web app mobile-first để mẹ bầu xem các mốc khám được tính từ ngày dự sinh. Gói này là mã nguồn tĩnh, không kèm lịch sử Git hay cấu hình triển khai của website đang chạy.

## Chạy thử

Yêu cầu Python 3. Từ thư mục gốc của gói, chạy:

```bash
python3 -m http.server 8000 --directory dist
```

Sau đó mở `http://localhost:8000`. Có thể mở `dist/index.html` trực tiếp, nhưng chạy qua máy chủ tĩnh sẽ đáng tin cậy hơn cho lưu trữ trình duyệt.

## Cấu trúc

- `dist/index.html`: khung giao diện và điều hướng.
- `dist/mobile.css`: giao diện responsive cho mobile, màu sắc, thẻ mốc và trạng thái chuyển động tĩnh.
- `dist/app.js`: luồng giao diện, nhập số điện thoại/ngày dự sinh, lưu cục bộ, lọc và xem chi tiết mốc.
- `dist/pregnancy-core.js`: phép tính tuổi thai, khoảng tuần và ngày gợi ý từng mốc.
- `dist/fonts.css`, `dist/assets/`: font, logo phòng khám và ảnh nền.
- `tests/pregnancy.test.cjs`: kiểm tra ngày tháng, dữ liệu nhập và hiển thị lịch.

## Kiểm tra logic

Yêu cầu Node.js, chạy từ thư mục gốc:

```bash
node --test tests/pregnancy.test.cjs
```

## Lưu ý khi đưa vào dự án gốc

Đây là bản tham chiếu frontend tĩnh, không có backend/API. Số điện thoại và ngày dự sinh được lưu trong `localStorage` trên trình duyệt đang dùng. Các mốc là ngày gợi ý theo ngày dự sinh và khoảng tham khảo được định nghĩa trong `dist/pregnancy-core.js`; bác sĩ có thể chỉ định lịch khác cho từng thai kỳ. Khi tích hợp vào dự án gốc, có thể giữ `pregnancy-core.js` và thay phần giao diện/đọc lưu dữ liệu theo kiến trúc của dự án đó.
