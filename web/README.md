# web — Next.js App

Thư mục này chứa toàn bộ ứng dụng Next.js 14.

## Chạy dev

```bash
npm run dev      # http://localhost:3000
npm run build    # Build production
npm run lint     # Kiểm tra ESLint
```

## Biến môi trường

Sao chép `.env.example` thành `.env.local` và điền:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Luồng hoạt động

1. `/` → có cookie số điện thoại thì `/app`, không thì `/login`
2. Nhập số điện thoại → cookie httpOnly
3. Số đã có thai kỳ → `/app` mở lịch cũ; số mới → `/app/setup`
4. Sau lưu → `/app` hiển thị ScheduleResult với lịch từ buildSchedule

Xem README gốc tại thư mục cha để biết cấu trúc đầy đủ.
