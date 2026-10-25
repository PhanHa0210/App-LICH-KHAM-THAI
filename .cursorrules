# Dự án: APP-Tính-Lịch-Khám
# Stack: Next.js 14 App Router · Supabase · TypeScript · CSS thuần (lickham.css)
# Vào app bằng số điện thoại (cookie httpOnly). Không dùng đăng nhập Google.

## Cấu trúc thư mục (web/src/)

- `app/`              — Route pages (App Router, không dùng pages/)
- `components/ui/`    — Primitive UI: Button, IconButton, ToggleButton
- `components/setup/` — Form thiết lập thai kỳ (ParityStep, TwinStep, EddStep)
- `components/schedule/` — Hiển thị lịch (ScheduleHeader, MilestoneInfoBox)
- `hooks/`            — Custom hooks (useScrollToMilestone, ...)
- `lib/schedule/`     — Logic thuần: build.ts, date.ts, copy.ts, types.ts
- `lib/pregnancy.ts`  — Types + helpers cho dữ liệu pregnancy (PregnancyRow, twinFromDb, ...)
- `lib/supabase/`     — client.ts và server.ts — KHÔNG tạo client ở nơi khác

## Quy tắc component

- Giới hạn 150 dòng/file; nếu lớn hơn thì tách sub-component
- Server Component mặc định; chỉ thêm "use client" khi thực sự cần state/event
- Không fetch Supabase trực tiếp trong component — dùng hook hoặc Server Component
- Dùng React.memo cho component render trong danh sách (milestone cards)

## UI Components

- Luôn dùng `Button`, `IconButton`, `ToggleButton` từ `@/components/ui/`
- Không viết inline style cho button — dùng variant prop
- CSS class từ lickham.css: lk-btn, lk-btn-edit, lk-tbtn, lk-twbtn

## Supabase

- Client-side: import từ `@/lib/supabase/client`
- Server-side: import từ `@/lib/supabase/server`
- Types và helpers pregnancy: import từ `@/lib/pregnancy`

## Naming

- Hook: `useXxx.ts` trong `src/hooks/`
- Types/Interfaces: export từ `src/lib/schedule/types.ts` hoặc `src/lib/pregnancy.ts`
- Hằng số: UPPER_SNAKE_CASE
- Component file: PascalCase.tsx
