# Home Page Content — Personal Portfolio

This document defines the English-first bilingual copy (`EN` primary, `VI` secondary), temporary placeholder assets, and navigation actions for the **Home** page (`/`). It is structured to map directly into the centralized single-file configuration of the project without any styling definitions.

---

## 1. Shared Profile Metadata

Core identity and contact data displayed on the Home page and reused across `About`, `Contact`, and the downloadable `.vcf` vCard:

- **Primary Name (EN):** Nathan Tran
- **Native Name (VI):** Trần Trọng Nguyên
- **Target Role:** Software Engineer (Intern / Fresher)
- **University:**
    - **EN:** University of Transport and Communications – Campus in Ho Chi Minh City (UTC2)
    - **VI:** Trường Đại học Giao thông Vận tải – Phân hiệu TP.HCM
- **Major:**
    - **EN:** Information Technology
    - **VI:** Công nghệ thông tin
- **Email:** `trtrnguyen2505@gmail.com`
- **GitHub:** `https://github.com/TTNguyen2505` (Username: `TTNguyen2505`)
- **LinkedIn:** _(Pending — hide or show as placeholder until URL is available)_
- **Phone (for vCard):** `(+84) 386 093 067`
- **Resume / CV File:** `/files/Tran-Trong-Nguyen-CV.pdf`

---

## 2. Global Navigation

Four primary navigation links accompanied by a language toggle (`EN` default / `VI`):

| English (Default) | Vietnamese | Route       |
| :---------------- | :--------- | :---------- |
| Home              | Trang chủ  | `/`         |
| Projects          | Dự án      | `/projects` |
| About             | Giới thiệu | `/about`    |
| Contact           | Liên hệ    | `/contact`  |

---

## 3. Home Page Content (Top-to-Bottom Flow)

### Section 1: Hero

- **Greeting:**
    - **EN:** Hi, I'm Nathan Tran (Trần Trọng Nguyên).
    - **VI:** Chào, mình là Trần Trọng Nguyên (Nathan).
- **Short Bio (2 sentences):**
    - **EN:** I'm an Information Technology student at the University of Transport and Communications – Campus in Ho Chi Minh City (UTC2). Aspiring to become a Software Engineer, I focus on building well-structured applications with thoughtful user experiences.
    - **VI:** Mình là sinh viên ngành Công nghệ thông tin tại Trường Đại học Giao thông Vận tải – Phân hiệu TP.HCM. Mình định hướng trở thành Software Engineer, tập trung xây dựng các ứng dụng có cấu trúc rõ ràng và trải nghiệm chỉn chu.
- **Image Asset (Temporary Placeholder):** `/images/placeholders/avatar-vector.svg` _(Illustrated avatar standing in for a real portrait photo)_.
- **Primary Action (CTA):**
    - **EN:** `View my projects ↓`
    - **VI:** `Xem dự án của mình ↓`
    - **Behavior:** Smooth-scrolls down to the `#featured-projects` section on the Home page.

---

### Section 2: Featured Projects (`#featured-projects`)

- **Section Heading:**
    - **EN:** Featured Projects
    - **VI:** Dự án nổi bật

#### Project Card 1: Object-Oriented Programming (OOP) Project

- **Anchor ID:** `oop-project` (Links directly to `/projects#oop-project`)
- **Project Title:**
    - **EN:** Object-Oriented Programming (OOP) Project _(Replace with specific topic title later)_
    - **VI:** Đồ án Lập trình hướng đối tượng (OOP)
- **Role Summary (1 sentence):**
    - **EN:** Led overall project planning, class architecture design, and initial repository setup for the team.
    - **VI:** Chịu trách nhiệm lên kế hoạch tổng thể, thiết kế cấu trúc lớp và khởi tạo nền tảng mã nguồn cho nhóm.
- **Image Asset (Temporary Placeholder):** `/images/placeholders/oop-diagram.png` _(UML class diagram or application screenshot)_.

#### Project Card 2: Personal Portfolio & NFC Digital Card

- **Anchor ID:** `personal-portfolio` (Links directly to `/projects#personal-portfolio`)
- **Project Title:**
    - **EN:** Personal Portfolio & NFC Digital Card
    - **VI:** Portfolio cá nhân & Danh thiếp số NFC
- **Role Summary (1 sentence):**
    - **EN:** Architected a bilingual, single-file configuration system and a Next.js template enabling teammates to fork and customize effortlessly.
    - **VI:** Thiết kế kiến trúc dữ liệu tập trung song ngữ và nền tảng Next.js giúp các thành viên trong nhóm dễ dàng fork và cá nhân hóa.
- **Image Asset (Temporary Placeholder):** `/images/placeholders/portfolio-preview.png` _(Homepage preview or data architecture diagram)_.

- **Secondary Action (CTA):**
    - **EN:** `View all projects →`
    - **VI:** `Xem tất cả dự án →`
    - **Behavior:** Navigates to the top of `/projects`.

---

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

---

### Section 4: Footer

- **Direct Contact Channels:**
    - **Email:** `mailto:trtrnguyen2505@gmail.com` (Label: `trtrnguyen2505@gmail.com`)
    - **GitHub:** `https://github.com/TTNguyen2505` (Label: `GitHub`)
    - **LinkedIn:** _(Render once URL is provided)_
- **Closing Note:**
    - **EN:** Thanks for stopping by to see what I'm building.
    - **VI:** Cảm ơn bạn đã ghé xem những gì mình đang làm.
