# App-LICH-KHAM-THAI

Ứng dụng web tính lịch khám thai tự động theo ngày dự sinh (EDD), hỗ trợ đơn thai và song thai (DCDA, MCDA, MCMA). Xây dựng cho Phòng Khám Sản Phụ Khoa Màu Hồng — BSCKII Nguyễn Trọng Hùng, Bệnh Viện Phụ Sản Trung Ương.

## Tính năng

- Vào lịch bằng số điện thoại (số đã có thì mở lại đúng lịch)
- Tính lịch theo chuẩn Bộ Y tế Việt Nam 2021
- Hỗ trợ con so / con dạ và 4 loại thai kỳ
- Hiển thị mốc theo từng tam cá nguyệt và nút trở lại mốc hiện tại
- Thẻ tuổi thai có đếm ngày dự sinh, thu gọn khi cuộn lịch
- Tự động lưu lịch theo số điện thoại (Supabase PostgreSQL)
- Cảnh báo nguy cơ MCMA

## Công nghệ

| Thành phần | Công nghệ |
|---|---|
| Framework | Next.js 14 (App Router) |
| Cơ sở dữ liệu | Supabase |
| Ngôn ngữ | TypeScript (strict) |
| Styling | CSS thuần (lickham.css) |
| Font | Nunito (lưu tại dự án) |

## Cài đặt

```bash
# Cài dependencies
npm install --prefix web

# Chạy dev server
npm run dev
```

Tạo file `web/.env.local` từ `web/.env.example`. Điền URL, anon key và `SUPABASE_SERVICE_ROLE_KEY`. Chạy `web/supabase/pregnancies.sql` rồi `web/supabase/appointment_milestones.sql` trong SQL Editor.

## Cấu trúc thư mục

```
web/src/
├── app/                    # Next.js App Router pages
│   ├── app/                # Dashboard lịch khám
│   └── login/              # Nhập số điện thoại
├── components/
│   ├── ui/                 # Button, IconButton, ToggleButton
│   ├── setup/              # ParityStep, TwinStep, EddStep
│   ├── schedule/           # ScheduleHeader, MilestoneInfoBox
│   ├── SetupForm.tsx       # Form thiết lập thai kỳ
│   └── ScheduleResult.tsx  # Hiển thị lịch
├── hooks/
│   ├── useScheduleScroll.ts
│   └── useStickyHero.ts
└── lib/
    ├── schedule/           # build.ts, date.ts, types.ts
    ├── pregnancy.ts        # PregnancyRow types + helpers
    └── supabase/           # client.ts, server.ts
```

## Database

Xem schema tại `web/supabase/pregnancies.sql`.

## Scripts

```bash
npm run extract-schedule   # Trích xuất dữ liệu mốc từ reference/app.html
```
