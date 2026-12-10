# Personal Portfolio — Content, Architecture & Navigation Blueprint

This portfolio introduces **Nathan Tran (Trần Trọng Nguyên)**, an Information Technology student aspiring to become a **Software Engineer**, showcasing real projects, direct engineering contributions, and quick contact channels. Built with **Next.js** using an **English-first bilingual architecture (`EN` default / `VI`)**, the site includes a public URL ready for CV attachments and an integrated digital business card feature for NFC sharing. Four teammates can fork the GitHub repository, update a single centralized configuration file (`data/portfolio.ts`) along with their assets, and deploy their own personalized portfolios.

## 1. Centralized Configuration & Assets Strategy

To keep the template fork-friendly and easy to maintain:

- **Single-File Data Source (`data/portfolio.ts`):** All personal metadata, bilingual copy (`en` / `vi`), project entries, social links, and vCard contact details are stored in one centralized TypeScript file.
- **Temporary Placeholder Assets:** Until real portraits and workspace photos are ready, the demo uses clean vector illustrations and system architecture diagrams stored under `/public/images/placeholders/`.
- **Featured vs. All Projects:** Projects flagged with `isFeatured: true` appear on the `Home` page, while all real projects are listed with full technical breakdowns on `/projects`.

### Shared Profile Metadata

- **Primary Name (EN):** Nathan Tran
- **Native Name (VI):** Trần Trọng Nguyên
- **Target Role:** Software Engineer (Intern / Fresher)
- **University:** University of Transport and Communications – Campus in Ho Chi Minh City (UTC2) _(Trường Đại học Giao thông Vận tải – Phân hiệu TP.HCM)_
- **Major:** Information Technology _(Công nghệ thông tin)_
- **Email:** `trtrnguyen2505@gmail.com`
- **GitHub:** `https://github.com/TTNguyen2505` (`TTNguyen2505`)
- **LinkedIn:** _(Pending — hidden until URL is added)_
- **Phone (for vCard):** `(+84) 386 093 067`
- **Resume / CV PDF:** `/files/Tran-Trong-Nguyen-CV.pdf`

## 2. Website Structure & Global Navigation

The shared navigation bar consists of **Home · Projects · About · Contact** plus a language switcher (`EN` / `VI`).

| Page         | Route       | Core Purpose                                                                                                        |
| :----------- | :---------- | :------------------------------------------------------------------------------------------------------------------ |
| **Home**     | `/`         | Greeting, featured projects, a brief engineering mindset snippet, and quick contact links.                          |
| **Projects** | `/projects` | Full list of projects with detailed problem statements, personal roles, tech stacks, and outcomes on a single page. |
| **About**    | `/about`    | Personal story, collaboration workflow, applied technical skills, career direction, and CV download.                |
| **Contact**  | `/contact`  | Digital business card and downloadable vCard (`.vcf`) supporting quick sharing via NFC tags.                        |

## 3. Home — Top-to-Bottom Content Flow

### Section 1: Hero

- **Greeting:**
    - **EN:** Hi, I'm Nathan Tran (Trần Trọng Nguyên).
    - **VI:** Chào, mình là Trần Trọng Nguyên (Nathan).
- **Short Bio:**
    - **EN:** I'm an Information Technology student at the University of Transport and Communications – Campus in Ho Chi Minh City (UTC2). Aspiring to become a Software Engineer, I focus on building well-structured applications with thoughtful user experiences.
    - **VI:** Mình là sinh viên ngành Công nghệ thông tin tại Trường Đại học Giao thông Vận tải – Phân hiệu TP.HCM. Mình định hướng trở thành Software Engineer, tập trung xây dựng các ứng dụng có cấu trúc rõ ràng và trải nghiệm chỉn chu.
- **Image Asset (Temporary Placeholder):** `/images/placeholders/avatar-vector.svg` _(Illustrated avatar standing in for a real portrait photo)_.
- **Primary Action (CTA):**
    - **EN:** `View my projects ↓`
    - **VI:** `Xem dự án của mình ↓`
    - **Behavior:** Smooth-scrolls down to `#featured-projects`.

### Section 2: Featured Projects (`#featured-projects`)

- **Section Heading:**
    - **EN:** Featured Projects
    - **VI:** Dự án nổi bật
- **Featured Card 1: WordSprint (`#wordsprint`)**
    - **EN:** Selected the tech stack, designed the UI/UX, established coding conventions and team workflows, and built core React frontend components.
    - **VI:** Lựa chọn công nghệ, thiết kế UI/UX, thiết lập quy ước mã nguồn và quy trình làm việc nhóm, đồng thời xây dựng các thành phần giao diện React.
- **Featured Card 2: Personal Portfolio (`#personal-portfolio`)**
    - **EN:** Architected a bilingual, single-file configuration system and a Next.js template with an integrated NFC digital business card feature for teammates to fork.
    - **VI:** Thiết kế kiến trúc dữ liệu tập trung song ngữ và nền tảng Next.js tích hợp tính năng danh thiếp số NFC giúp các thành viên trong nhóm dễ dàng fork và tùy biến.
- **Secondary Action (CTA):**
    - **EN:** `View all projects →`
    - **VI:** `Xem tất cả dự án →`
    - **Behavior:** Navigates to `/projects`.

### Section 3: About Snippet

- **Section Heading:**
    - **EN:** A bit about me
    - **VI:** Một chút về mình
- **Story Copy:**
    - **EN:** Before writing the first line of code, I always sketch out folder structures, data flows, and component boundaries so the codebase stays clean and scalable for the whole team.
    - **VI:** Trước khi viết những dòng code đầu tiên, mình luôn dành thời gian phác thảo cấu trúc thư mục, luồng dữ liệu và cách các thành phần giao tiếp với nhau để cả nhóm dễ mở rộng về sau.
- **Image Asset (Temporary Placeholder):** `/images/placeholders/architecture-sketch.png` _(Screenshot of a data-flow diagram or project directory tree)_.
- **Action (CTA):**
    - **EN:** `More about me →`
    - **VI:** `Thêm về mình →`
    - **Behavior:** Navigates to `/about`.

### Section 4: Footer

- **Direct Contact Channels:** Email (`trtrnguyen2505@gmail.com`), GitHub (`github.com/TTNguyen2505`), and LinkedIn _(when available)_.
- **Closing Note:**
    - **EN:** Thanks for stopping by to see what I'm building.
    - **VI:** Cảm ơn bạn đã ghé xem những gì mình đang làm.

## 4. Projects — Full Project Breakdown (`/projects`)

Each project renders as a dedicated section with a unique anchor ID so visitors and recruiters can link directly to a specific work item.

### Project 1: WordSprint (`/projects#wordsprint`)

1. **Title, Classification & Visual:**
    - **EN:** **WordSprint — Desktop English Vocabulary Puzzle Game** | _Team Course Project (Object-Oriented Programming)_
    - **VI:** **WordSprint — Game giải đố từ vựng tiếng Anh trên Desktop** | _Đồ án nhóm (Môn Lập trình hướng đối tượng)_
    - **Image Asset:** `/images/placeholders/wordsprint-preview.png` _(Gameplay screen showing puzzle cards, countdown timer, and stage HUD)_.
2. **The Problem:**
    - **EN:** English learners often struggle to build vocabulary retention, listening recognition, and typing reflexes through passive memorization. The goal was to build an offline-capable desktop game that turns CEFR-leveled vocabulary practice (A1–C2) into short, timed, multi-profile challenges without relying on an external backend server.
    - **VI:** Người học tiếng Anh thường khó ghi nhớ từ vựng, phản xạ nghe và tốc độ gõ phím nếu chỉ học thụ động. Bài toán đặt ra là xây dựng một ứng dụng desktop hoạt động độc lập (không cần server rời), biến việc luyện từ vựng chuẩn CEFR (A1–C2) thành các thử thách giải đố tính giờ ngắn gọn và hỗ trợ nhiều hồ sơ người chơi trên cùng một máy.
3. **My Role & Tech Stack:**
    - **EN:** Selected the hybrid architecture (**C++20 / Qt 6 / QML / Qt WebEngine** paired with **React 19, Vite, Tailwind CSS 4, Zustand, TanStack Query** and **SQLite**), designed the end-to-end **UI/UX**, established repository conventions and team **workflows**, and implemented reusable frontend UI components communicating with the C++ backend via **Qt WebChannel**.
    - **VI:** Lựa chọn kiến trúc ứng dụng lai (**C++20 / Qt 6 / QML / Qt WebEngine** kết hợp **React 19, Vite, Tailwind CSS 4, Zustand, TanStack Query** và **SQLite**), trực tiếp thiết kế **UI/UX**, thiết lập quy ước mã nguồn cùng **workflow** làm việc cho cả nhóm, và phát triển các thành phần giao diện (UI components) giao tiếp với backend C++ qua **Qt WebChannel**.
4. **Outcome & Links:**
    - **EN:** Delivered a playable Windows x64 desktop application featuring Scramble, Fill-in-the-Blank, and Audio puzzle modes across 12 seeded stages (432 words), persistent SQLite player profiles, audio controls, and stage leaderboards.
    - **VI:** Hoàn thiện ứng dụng desktop chạy trên Windows x64 với 3 chế độ chơi (Sắp xếp chữ cái, Điền từ khuyết, Nghe đoán từ) qua 12 màn chơi (432 từ vựng), lưu trữ tiến độ nhiều người chơi bằng SQLite, tùy chỉnh âm thanh và bảng xếp hạng từng màn.
    - **Repository:** `https://github.com/TTNguyen2505/WordSprint`

### Project 2: BMP24 Processor (`/projects#bmp24-processor`)

1. **Title, Classification & Visual:**
    - **EN:** **BMP24 Processor — Command-Line 24-Bit Image Processing Tool** | _Team Course Project (5 members — Data Structures & Algorithms, UTC2)_
    - **VI:** **BMP24 Processor — Công cụ xử lý ảnh BMP 24-bit dòng lệnh** | _Đồ án môn Cấu trúc dữ liệu & Giải thuật (Nhóm 5 thành viên — UTC2)_
    - **Image Asset:** `/images/placeholders/bmp24-preview.png` _(Before/after comparison of transformed BMP images alongside CLI execution output)_.
2. **The Problem:**
    - **EN:** Standard image editors abstract away how raster graphics are stored and manipulated in memory. As a Data Structures and Algorithms course project, our team built a lightweight command-line tool from scratch in C++ to parse raw 24-bit BMP binary structures and perform pixel-level color filtering and matrix-based geometric transformations without external graphics libraries, while also creating an accessible reference for math-driven graphics concepts.
    - **VI:** Các phần mềm chỉnh sửa ảnh thông thường che giấu cách dữ liệu điểm ảnh được lưu trữ và xử lý trong bộ nhớ. Trong đồ án môn Cấu trúc dữ liệu & Giải thuật, nhóm xây dựng một công cụ dòng lệnh thuần C++ từ đầu để đọc cấu trúc nhị phân ảnh BMP 24-bit, thực hiện lọc màu từng điểm ảnh và biến đổi hình học bằng ma trận mà không phụ thuộc thư viện đồ họa bên ngoài, đồng thời gắn với mục tiêu phổ biến tài liệu toán học ứng dụng trong xử lý ảnh.
3. **My Role & Tech Stack:**
    - **EN:** Initiated the project concept around making mathematical graphics documentation accessible, divided tasks across the 5-member team, implemented the **geometric transformation** modules (`core/transform`, `math/matrix`, `math/interpolation`, `math/geometry` in **C++17**), and **refactored** the codebase into a clean modular structure built with **CMake**, **Ninja**, and **PowerShell**.
    - **VI:** Lên ý tưởng đề tài gắn với việc phổ biến tài liệu toán học ứng dụng, phân chia công việc cho nhóm 5 thành viên, trực tiếp cài đặt phần **biến hình (geometric transformations)** (`core/transform`, `math/matrix`, `math/interpolation`, `math/geometry` bằng **C++17**), và **refactor** toàn bộ dự án sang kiến trúc module rõ ràng biên dịch bằng **CMake**, **Ninja** và **PowerShell**.
4. **Outcome & Links:**
    - **EN:** Built a fast, zero-dependency CLI executable (`bmp24-processor.exe`) supporting 6 color filters (grayscale, sepia, invert, brightness, contrast, saturation) and 4 geometric transformations (rotation, scaling, shearing, translation) chained in a single command.
    - **VI:** Tạo ra tệp thực thi dòng lệnh (`bmp24-processor.exe`) hoạt động độc lập, hỗ trợ 6 bộ lọc màu (đen trắng, sepia, đảo màu, độ sáng, tương phản, bão hòa) và 4 phép biến đổi hình học (xoay, thu phóng, kéo nghiêng, tịnh tiến) có thể kết hợp liên tiếp trong một câu lệnh.
    - **Repository:** `https://github.com/TTNguyen2505/bmp24-processor`

### Project 3: Personal Portfolio (`/projects#personal-portfolio`)

1. **Title, Classification & Visual:**
    - **EN:** **Personal Portfolio — Forkable Bilingual Developer Portfolio** | _Personal / Team Template Project_
    - **VI:** **Personal Portfolio — Mẫu Portfolio song ngữ dễ dàng tùy biến** | _Dự án cá nhân / Nền tảng dùng chung cho nhóm_
    - **Image Asset:** `/images/placeholders/portfolio-preview.png` _(Homepage and digital business card preview)_.
2. **The Problem:**
    - **EN:** Five teammates needed individual, recruiter-ready portfolios to attach to CVs and share quickly in person, without duplicating frontend code or maintaining scattered content across multiple files.
    - **VI:** Năm thành viên trong nhóm cần có website portfolio riêng để đính kèm vào CV và chia sẻ nhanh khi gặp gỡ trực tiếp, nhưng không muốn lặp lại việc xây dựng giao diện từ đầu hay chỉnh sửa nội dung rời rạc ở nhiều file.
3. **My Role & Tech Stack:**
    - **EN:** Designed and built the **Next.js** and **TypeScript** application with an English-first bilingual system (`EN` / `VI`), centralized all profile and project data into a single configuration file (`data/portfolio.ts`) for effortless GitHub forking, and integrated a **digital business card (`/contact`) with downloadable `.vcf` vCard support** designed to be written onto **NFC** tags.
    - **VI:** Thiết kế và xây dựng ứng dụng **Next.js** và **TypeScript** hỗ trợ song ngữ ưu tiên tiếng Anh (`EN` / `VI`), gom toàn bộ dữ liệu hồ sơ và dự án vào một file cấu hình duy nhất (`data/portfolio.ts`) để các thành viên fork nhanh trên GitHub, đồng thời tích hợp tính năng **danh thiếp số (`/contact`) kèm tải tệp danh bạ `.vcf`** phục vụ ghi lên thẻ **NFC**.
4. **Outcome & Links:**
    - **EN:** Produced a reusable, responsive portfolio template featuring direct project anchor links, CV download support, and one-tap mobile contact saving via NFC.
    - **VI:** Hoàn thiện nền tảng portfolio tái sử dụng được cho cả nhóm với liên kết neo trực tiếp tới từng dự án, hỗ trợ tải CV và lưu danh bạ nhanh trên điện thoại qua thẻ NFC.
    - **Repository:** `https://github.com/TTNguyen2505`

## 5. About — Personal Story (`/about`)

_To be finalized in the next iteration:_

- **A bit about me:** Major, UTC2 background, and what drives your interest in Software Engineering.
- **How I work:** A concrete story from `WordSprint` or `BMP24 Processor` (e.g., setting up team conventions/workflows or refactoring a multi-person C++ codebase).
- **Skills & Applied Tools:** Technologies mapped directly to real usage (`C++17/20`, `Qt 6 / QML`, `React / Next.js / TypeScript`, `SQLite`, `CMake / Git`).
- **What's next:** Target Software Engineer internship/fresher opportunities + **Contact Me** (`/contact`) and **View CV** (`/files/Tran-Trong-Nguyen-CV.pdf`) actions.

## 6. Contact — Digital Business Card & NFC Feature (`/contact`)

The public URL of `/contact` can be written onto an NFC tag so recipients open a mobile-first digital business card directly:

1. **Avatar, Full Name (`Nathan Tran / Trần Trọng Nguyên`), Role (`Software Engineer`),** and a one-line introduction.
2. **Save Contact (Primary Action):** Links to a generated/static `.vcf` vCard containing name, phone (`(+84) 386 093 067`), email (`trtrnguyen2505@gmail.com`), and portfolio URL.
3. **Direct Channels:** Email · GitHub · LinkedIn.
4. **View Portfolio:** Navigates back to `/` to explore featured projects.
