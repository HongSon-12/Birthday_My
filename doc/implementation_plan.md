# Birthday OS v2026 - Implementation Plan

## Goal Description
Xây dựng "Birthday OS v2026" – một website sinh nhật có tính tương tác cao (interactive web experience). Thay vì bắt đầu bằng những lời chúc nhàm chán, website giả lập một quá trình cập nhật hệ thống của một Developer (từ boot, diagnostics, install, cho đến error) và cuối cùng tạo cú plot twist bất ngờ tiết lộ đây là giao thức chúc mừng sinh nhật (Birthday Protocol).

## Cấu trúc thư mục (Project Setup)
Dự án Next.js sẽ được khởi tạo trực tiếp tại thư mục hiện hành. Mọi file/folder hiện tại (như `README.md`, `doc/`) sẽ được giữ nguyên, và cấu trúc thư mục chuẩn của Next.js sẽ được sinh ra đè lên thư mục này.

Mọi dữ liệu hiển thị (như tên, các chỉ số code, version) sẽ được tách riêng vào file `config/birthday.ts` để bạn có thể dễ dàng thay đổi mà không cần chạm vào logic code.

## Các quyết định thiết kế chính (Design Decisions)
1. **Âm thanh**: Tạm thời chưa thêm âm thanh cho phiên bản đầu tiên (MVP) để tập trung hoàn thiện mượt mà phần hiệu ứng hình ảnh (visual) và animation. Chức năng âm thanh sẽ thêm vào sau.
2. **Auto Mode & Interactive Mode**: Sử dụng query parameter trên URL (ví dụ: `?mode=auto`). Mặc định truy cập bình thường sẽ hiển thị màn hình Welcome để người dùng nhấn nút "START SYSTEM" (Interactive Mode). Khi quay video, chỉ cần gõ url thêm `?mode=auto` thì hệ thống sẽ tự động chạy không cần click.
3. **Animation & Chuyển cảnh (Transitions)**: Sử dụng Framer Motion với hiệu ứng `opacity` (mờ dần/hiện lên) kết hợp `glitch` nhẹ ở các thời khắc quan trọng (như lỗi hoặc chuyển giao giao thức) để tạo cảm giác hệ thống (Cyberpunk).

## Proposed Changes

Dự án sẽ được triển khai với kiến trúc sau:

### 1. Project Initialization & Dependencies
- Khởi tạo Next.js (App Router) với TypeScript và Tailwind CSS:
  ```bash
  npx -y create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
  ```
- Cài đặt thêm các thư viện phục vụ animation và UI:
  ```bash
  npm install framer-motion lucide-react clsx tailwind-merge canvas-confetti
  npm install -D @types/canvas-confetti
  ```

---

### 2. Core State Management & Logic
Sẽ có một file config và một engine chính xử lý flow của OS:

#### `src/config/birthday.ts`
- Nơi định nghĩa config (Tên, stats, versions).

#### `src/hooks/useBirthdayOS.ts`
- Hook quản lý `BirthdayStage` (boot -> auth -> diagnostics -> ... -> final).
- Xử lý check `?mode=auto` từ URL để quyết định việc tự động tiến (auto-advance) hay chờ người dùng click.

---

### 3. UI Components

Các component sẽ được xây dựng dựa trên Framer Motion để đảm bảo transitions mờ dần (opacity) và glitch mượt mà.

#### `src/app/page.tsx`
- Entry point của app, đọc URL param và render main layout, kiểm tra `mode`.
- Hiển thị màn hình Welcome nếu không phải Auto Mode.

#### `src/components/BirthdayOS.tsx`
- Component điều phối chính, sử dụng `AnimatePresence` để switch giữa các Stage.

#### `src/components/stages/BootPhase.tsx`
- Hiển thị terminal typing effect lúc boot.

#### `src/components/stages/AuthPhase.tsx`
- Terminal box cho quá trình Authentication.

#### `src/components/stages/DiagnosticsPhase.tsx`
- Chạy diagnostic progress bar và xuất hiện lỗi "ERROR 404: Youth not found".

#### `src/components/stages/AnalysisPhase.tsx`
- Render bảng Dashboard thống kê Developer behavior.

#### `src/components/stages/UpdatePhase.tsx` & `InstallPhase.tsx`
- Thông báo update, quá trình install, Release Notes.

#### `src/components/stages/DeployPhase.tsx`
- Cảnh Deploy, dừng ở 99%, báo lỗi, sau đó auto retry thành công.

#### `src/components/stages/RevealPhase.tsx`
- Birthday Protocol Reveal, bánh kem (Cake), pháo hoa (Confetti), và Final Git Commit message.

#### `src/components/ui/Terminal.tsx`, `ProgressBar.tsx`, `GlitchText.tsx`
- Các UI elements có thể tái sử dụng.

---

### 4. Global Styles

#### `src/app/globals.css`
- Tích hợp font chữ `JetBrains Mono` hoặc các monospace font hiện đại (có sẵn qua next/font).
- Thiết lập CSS custom properties cho Scanline effect, CRT flicker và Terminal background.
