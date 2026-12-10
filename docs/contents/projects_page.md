# Projects Page Content — Personal Portfolio

This document defines the English-first bilingual copy (`EN` primary, `VI` secondary), dual-mode display behavior (**List View** vs. **Swipe View**), progressive disclosure states (**Collapsed Card** vs. **Expanded Details**), and temporary placeholder assets for the **Projects** page (`/projects`). It is structured to map directly into `data/portfolio.ts` without any styling definitions.

## 1. Page Header, View Controls & Interaction Behavior

### Header Copy

- **Page Heading:**
    - **EN:** Projects
    - **VI:** Dự án
- **Page Subtitle:**
    - **EN:** A collection of academic and personal software projects—from low-level C++ systems to hybrid desktop and web applications. Switch views or select any project to inspect its architecture and my contributions.
    - **VI:** Tổng hợp các dự án học thuật và cá nhân—từ hệ thống C++ tầng thấp đến ứng dụng desktop lai và web. Chuyển đổi chế độ xem hoặc chọn một dự án bất kỳ để xem chi tiết kiến trúc và phần việc mình đảm nhiệm.

### View Mode Switcher & Navigation Labels

Users can toggle seamlessly between two display layouts while preserving the active project state:

- **View Mode 1 — List View (Default or Toggleable):**
    - **EN:** `List View`
    - **VI:** `Dạng danh sách`
    - **Behavior:** Displays all projects sequentially in a scannable overview list. Clicking any project card expands its full technical breakdown.
- **View Mode 2 — Swipe View:**
    - **EN:** `Swipe View`
    - **VI:** `Dạng lướt thẻ`
    - **Behavior:** Presents one focused project summary card at a time with touch/drag swipe gestures, keyboard arrow support, and explicit navigation controls. Clicking the active card expands its full details.
- **Swipe Mode Controls:**
    - **Previous Label:** `← Previous` (EN) / `← Trước` (VI)
    - **Next Label:** `Next →` (EN) / `Tiếp →` (VI)
    - **Counter Format:** `{current} / {total}` (e.g., `1 / 3`)
- **Card Action Labels:**
    - **Expand Trigger:** `View Details` (EN) / `Xem chi tiết` (VI)
    - **Collapse / Close Trigger:** `Close Details` (EN) / `Đóng chi tiết` (VI)
- **Deep-Linking Behavior:**
    - Navigating to `/projects#<project-id>` (such as `/projects#wordsprint` from the Home page) automatically focuses that project in the active view mode and opens its expanded detail state.

---

## 2. Project Entries (Collapsed Summary & Expanded Details)

### Project 1: WordSprint (`id: "wordsprint"`)

- **Featured on Home:** `true`
- **Anchor URL:** `/projects#wordsprint`
- **Image Asset (Temporary Placeholder):** `/images/placeholders/wordsprint-preview.png` _(Gameplay screen showing puzzle cards, countdown timer, and stage HUD)_

#### A. Collapsed State (Card Preview for List & Swipe Views)

- **Title:**
    - **EN:** WordSprint
    - **VI:** WordSprint
- **Subtitle / Classification:**
    - **EN:** Desktop English Vocabulary Puzzle Game · Team Course Project (OOP)
    - **VI:** Game giải đố từ vựng tiếng Anh trên Desktop · Đồ án nhóm (Lập trình hướng đối tượng)
- **Summary (1–2 sentences):**
    - **EN:** An offline-capable Windows desktop game combining a C++20/Qt 6 shell with a React UI to turn CEFR vocabulary practice (A1–C2) into timed puzzle challenges.
    - **VI:** Ứng dụng game desktop chạy độc lập trên Windows kết hợp nền tảng C++20/Qt 6 với giao diện React, biến việc luyện từ vựng chuẩn CEFR (A1–C2) thành các thử thách giải đố tính giờ.
- **Highlight Tags:** `C++20` · `Qt 6 / QML` · `React 19` · `TypeScript` · `SQLite`

#### B. Expanded State (Full Breakdown on Click)

- **Section 1 — The Problem:**
    - **EN:** English learners often struggle to build vocabulary retention, listening recognition, and typing reflexes through passive memorization. Our team set out to build a self-contained desktop game that delivers short, timed, multi-profile vocabulary challenges across CEFR levels (A1–C2) without requiring an external backend server.
    - **VI:** Người học tiếng Anh thường khó ghi nhớ từ vựng, phản xạ nghe và tốc độ gõ phím nếu chỉ học thụ động. Nhóm đặt mục tiêu xây dựng một ứng dụng desktop hoạt động độc lập (không cần server rời), mang lại các thử thách từ vựng tính giờ ngắn gọn qua các cấp độ CEFR (A1–C2) và hỗ trợ nhiều hồ sơ người chơi trên cùng một máy.
- **Section 2 — My Role & Contributions:**
    - **EN:** Selected the hybrid technology stack (**C++20 / Qt 6 / QML / Qt WebEngine** paired with **React 19, Vite, Tailwind CSS 4, Zustand, TanStack Query** and **SQLite**), designed the end-to-end **UI/UX**, established repository conventions and team **workflows**, and built reusable frontend UI components communicating with the native C++ backend via **Qt WebChannel**.
    - **VI:** Lựa chọn kiến trúc công nghệ lai (**C++20 / Qt 6 / QML / Qt WebEngine** kết hợp **React 19, Vite, Tailwind CSS 4, Zustand, TanStack Query** và **SQLite**), trực tiếp thiết kế **UI/UX**, thiết lập quy ước mã nguồn cùng **workflow** làm việc cho cả nhóm, và phát triển các thành phần giao diện (UI components) giao tiếp với backend C++ qua **Qt WebChannel**.
- **Section 3 — Outcome & Key Capabilities:**
    - **EN:** Delivered a playable Windows x64 desktop application featuring three puzzle modes (Scramble, Fill-in-the-Blank, and Audio), 12 seeded stages covering 432 vocabulary entries across 7 topics, persistent SQLite player profiles, independent audio controls, and stage leaderboards.
    - **VI:** Hoàn thiện ứng dụng desktop chạy trên Windows x64 với 3 chế độ chơi (Sắp xếp chữ cái, Điền từ khuyết, Nghe đoán từ), 12 màn chơi với 432 từ vựng thuộc 7 chủ đề, lưu trữ tiến độ nhiều hồ sơ bằng SQLite, tùy chỉnh âm thanh độc lập và bảng xếp hạng từng màn.
- **Links:**
    - **Source Code (`GitHub`):** `https://github.com/TTNguyen2505/WordSprint`

---

### Project 2: BMP24 Processor (`id: "bmp24-processor"`)

- **Featured on Home:** `false`
- **Anchor URL:** `/projects#bmp24-processor`
- **Image Asset (Temporary Placeholder):** `/images/placeholders/bmp24-preview.png` _(Before/after comparison of transformed BMP images alongside CLI execution output)_

#### A. Collapsed State (Card Preview for List & Swipe Views)

- **Title:**
    - **EN:** BMP24 Processor
    - **VI:** BMP24 Processor
- **Subtitle / Classification:**
    - **EN:** Command-Line 24-Bit Image Processing Tool · Team Course Project (DSA, 5 Members)
    - **VI:** Công cụ xử lý ảnh BMP 24-bit dòng lệnh · Đồ án môn CTDL & Giải thuật (Nhóm 5 thành viên)
- **Summary (1–2 sentences):**
    - **EN:** A zero-dependency C++17 CLI tool built from scratch to parse raw 24-bit BMP binary structures and apply pixel-level color filters and matrix-based geometric transformations.
    - **VI:** Công cụ dòng lệnh viết thuần bằng C++17 từ đầu để đọc cấu trúc nhị phân ảnh BMP 24-bit, thực hiện lọc màu từng điểm ảnh và biến đổi hình học bằng ma trận mà không dùng thư viện đồ họa ngoài.
- **Highlight Tags:** `C++17` · `CMake` · `Ninja` · `Linear Algebra` · `CLI`

#### B. Expanded State (Full Breakdown on Click)

- **Section 1 — The Problem:**
    - **EN:** High-level graphics libraries abstract away how raster images are stored and transformed in memory. As a Data Structures and Algorithms course project at UTC2, our goal was to manipulate raw 24-bit BMP binary files directly in C++ while creating a clear, approachable reference for applied mathematical concepts in image processing.
    - **VI:** Các thư viện đồ họa cấp cao thường che giấu cách dữ liệu điểm ảnh được lưu trữ và biến đổi trong bộ nhớ. Trong đồ án môn Cấu trúc dữ liệu & Giải thuật tại UTC2, nhóm hướng tới việc xử lý trực tiếp cấu trúc nhị phân file BMP 24-bit bằng C++, đồng thời xây dựng tài liệu minh họa dễ tiếp cận cho các kiến thức toán học ứng dụng trong xử lý ảnh.
- **Section 2 — My Role & Contributions:**
    - **EN:** Initiated the project concept around making mathematical graphics documentation accessible, divided tasks across the 5-member team, implemented the **geometric transformation** modules (`core/transform`, `math/matrix`, `math/interpolation`, `math/geometry` in **C++17**), and **refactored** the codebase into a clean modular architecture separating public headers (`include/`) from implementations (`src/`) built via **CMake**, **Ninja**, and **PowerShell**.
    - **VI:** Lên ý tưởng đề tài gắn với việc phổ biến tài liệu toán học ứng dụng, phân chia công việc cho nhóm 5 thành viên, trực tiếp cài đặt phần **biến hình (geometric transformations)** (`core/transform`, `math/matrix`, `math/interpolation`, `math/geometry` bằng **C++17**), và **refactor** toàn bộ dự án sang kiến trúc module rõ ràng tách biệt file tiêu đề (`include/`) với mã nguồn (`src/`) biên dịch bằng **CMake**, **Ninja** và **PowerShell**.
- **Section 3 — Outcome & Key Capabilities:**
    - **EN:** Produced a fast standalone Windows executable (`bmp24-processor.exe`) supporting 6 color filters (grayscale, sepia, invert, brightness, contrast, saturation) and 4 geometric transformations (rotation, scaling, shearing, translation) that can be chained together in a single command-line execution.
    - **VI:** Tạo ra tệp thực thi dòng lệnh độc lập trên Windows (`bmp24-processor.exe`) hỗ trợ 6 bộ lọc màu (đen trắng, sepia, đảo màu, độ sáng, tương phản, bão hòa) và 4 phép biến đổi hình học (xoay, thu phóng, kéo nghiêng, tịnh tiến) có thể kết hợp liên tiếp trong một câu lệnh.
- **Links:**
    - **Source Code (`GitHub`):** `https://github.com/TTNguyen2505/bmp24-processor`

---

### Project 3: Personal Portfolio (`id: "personal-portfolio"`)

- **Featured on Home:** `true`
- **Anchor URL:** `/projects#personal-portfolio`
- **Image Asset (Temporary Placeholder):** `/images/placeholders/portfolio-preview.png` _(Homepage overview and digital business card preview)_

#### A. Collapsed State (Card Preview for List & Swipe Views)

- **Title:**
    - **EN:** Personal Portfolio
    - **VI:** Personal Portfolio
- **Subtitle / Classification:**
    - **EN:** Forkable Bilingual Developer Portfolio · Personal & Team Template Project
    - **VI:** Mẫu Portfolio song ngữ dễ tùy biến · Dự án cá nhân & Nền tảng dùng chung cho nhóm
- **Summary (1–2 sentences):**
    - **EN:** An English-first bilingual Next.js portfolio driven by a single configuration file so teammates can fork, customize, and share their work and NFC digital contact card effortlessly.
    - **VI:** Website portfolio song ngữ ưu tiên tiếng Anh xây dựng bằng Next.js với một file cấu hình tập trung duy nhất, giúp các thành viên dễ dàng fork, cá nhân hóa và chia sẻ danh thiếp số NFC.
- **Highlight Tags:** `Next.js` · `TypeScript` · `React` · `Bilingual (EN/VI)` · `vCard / NFC`

#### B. Expanded State (Full Breakdown on Click)

- **Section 1 — The Problem:**
    - **EN:** Five teammates needed individual, recruiter-ready portfolios to attach to CVs and share quickly in person, without duplicating frontend code or maintaining scattered content across multiple files.
    - **VI:** Năm thành viên trong nhóm cần có website portfolio riêng để đính kèm vào CV và chia sẻ nhanh khi gặp gỡ trực tiếp, nhưng không muốn lặp lại việc xây dựng giao diện từ đầu hay chỉnh sửa nội dung rời rạc ở nhiều file.
- **Section 2 — My Role & Contributions:**
    - **EN:** Architected and built the **Next.js** and **TypeScript** application with an English-first bilingual system (`EN` / `VI`), centralized all profile metadata, project entries, and localized copy into a single configuration file (`data/portfolio.ts`) for effortless GitHub forking, and integrated a **digital business card (`/contact`) with downloadable `.vcf` vCard generation** designed for **NFC** tag sharing.
    - **VI:** Thiết kế và xây dựng ứng dụng **Next.js** và **TypeScript** hỗ trợ song ngữ ưu tiên tiếng Anh (`EN` / `VI`), gom toàn bộ thông tin hồ sơ, danh sách dự án và nội dung song ngữ vào một file cấu hình duy nhất (`data/portfolio.ts`) để các thành viên fork nhanh trên GitHub, đồng thời tích hợp tính năng **danh thiếp số (`/contact`) kèm tạo tệp danh bạ `.vcf`** phục vụ chia sẻ qua thẻ **NFC**.
- **Section 3 — Outcome & Key Capabilities:**
    - **EN:** Delivered a reusable, fork-ready developer portfolio featuring dual-mode project exploration (List & Swipe views with expandable case studies), direct project deep-linking, CV PDF access, and one-tap mobile contact saving via NFC.
    - **VI:** Hoàn thiện nền tảng portfolio tái sử dụng được cho cả nhóm với trang dự án hỗ trợ 2 chế độ xem (danh sách & lướt thẻ kèm mở rộng chi tiết), liên kết neo trực tiếp từng dự án, tải CV PDF và lưu danh bạ nhanh trên điện thoại qua thẻ NFC.
- **Links:**
    - **GitHub Profile (`GitHub`):** `https://github.com/TTNguyen2505`

---

## 3. Data Mapping Note for `data/portfolio.ts`

To support both the **Collapsed Card** (List/Swipe view) and the **Expanded State** from a single source of truth, each project entry in `data/portfolio.ts` should separate preview fields from expanded detail fields:

- **Preview Fields (Rendered in List & Swipe Cards):** `id`, `isFeatured`, `title`, `classification`, `summary`, `tags`, `thumbnail`.
- **Expanded Fields (Rendered on Click / Deep-Link):** `problem`, `roleAndContributions`, `outcome`, `links` (`repoUrl`, optional `demoUrl`).
