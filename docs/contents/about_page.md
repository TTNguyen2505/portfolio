# About Page Content — Personal Portfolio

This document defines the English-first bilingual copy (`EN` primary, `VI` secondary), temporary placeholder assets, applied technologies mapping, and a 7-year engineering roadmap for the **About** page (`/about`). It is structured to map directly into the centralized single-file configuration (`data/portfolio.ts`) without any styling definitions.

## 1. Page Header & Introduction (`#about-intro`)

- **Page Heading:**
    - **EN:** About Me
    - **VI:** Giới thiệu

- **Section 1 Heading:**
    - **EN:** A bit about me
    - **VI:** Một chút về mình

- **Personal Story Copy:**
    - **EN:** I'm Nathan Tran (Trần Trọng Nguyên), an Information Technology student at the University of Transport and Communications – Campus in Ho Chi Minh City (UTC2). What draws me to Software Engineering is the craft of turning complex, unstructured problems into clean, maintainable systems—whether that means parsing raw binary image data in C++ or designing responsive web and desktop interfaces.
    - **VI:** Mình là Trần Trọng Nguyên (Nathan), sinh viên ngành Công nghệ thông tin tại Trường Đại học Giao thông Vận tải – Phân hiệu TP.HCM (UTC2). Điều khiến mình gắn bó với Kỹ thuật phần mềm là quá trình biến những bài toán phức tạp, rời rạc thành các hệ thống có cấu trúc rõ ràng và dễ bảo trì—từ việc xử lý dữ liệu nhị phân ở tầng thấp bằng C++ cho đến thiết kế giao diện web và desktop trực quan.

- **Image Asset (Temporary Placeholder):** `/images/placeholders/about-portrait.svg` _(Illustrated character workspace portrait standing in for a real photo)_.

## 2. How I Work (`#how-i-work`)

- **Section Heading:**
    - **EN:** How I work
    - **VI:** Cách mình làm việc

- **Workflow & Collaboration Narrative:**
    - **EN:** In team projects like **WordSprint** and **BMP24 Processor**, I found that clear structure early on prevents most integration bottlenecks later. Before dividing tasks, I focus on defining folder boundaries (such as separating `include/` headers from `src/` implementations), setting up consistent Git and naming conventions, and establishing clean interface contracts between frontend and backend layers. Once core features work, I prioritize refactoring duplicated logic so teammates can build and debug independently.
    - **VI:** Qua các dự án nhóm như **WordSprint** và **BMP24 Processor**, mình nhận ra việc thống nhất cấu trúc ngay từ đầu giúp tránh được phần lớn xung đột khi ghép nối về sau. Trước khi chia việc, mình thường tập trung định hình ranh giới thư mục (như tách bạch file tiêu đề `include/` và mã nguồn `src/`), thiết lập quy ước Git và đặt tên thống nhất, cũng như làm rõ giao tiếp giữa các tầng giao diện và xử lý lõi. Khi các tính năng chính đã chạy ổn định, mình ưu tiên refactor các đoạn mã lặp lại để cả nhóm dễ mở rộng và gỡ lỗi độc lập.

- **Image Asset (Temporary Placeholder):** `/images/placeholders/workflow-diagram.png` _(Diagram illustrating modular repository layout and team Git workflow)_.

## 3. Applied Technologies (`#applied-technologies`)

Instead of listing abstract skill ratings, each technology below is mapped directly to how it has been applied in real projects:

- **Section Heading:**
    - **EN:** Applied Technologies
    - **VI:** Công nghệ đã áp dụng

### Category 1: Programming Languages

- **C++17 / C++20:**
    - **EN:** Built raw 24-bit BMP binary parsers, matrix-based geometric transformations (`BMP24 Processor`), and the local desktop backend bridge (`WordSprint`).
    - **VI:** Xây dựng bộ đọc/ghi nhị phân ảnh BMP 24-bit, các phép biến đổi hình học bằng ma trận (`BMP24 Processor`) và tầng xử lý backend trên desktop (`WordSprint`).
- **TypeScript / JavaScript (ES6+):**
    - **EN:** Developed type-safe UI components, state hooks (`WordSprint`), and single-file bilingual data configurations (`Personal Portfolio`).
    - **VI:** Phát triển các thành phần giao diện có kiểm soát kiểu dữ liệu (`WordSprint`) và kiến trúc cấu hình song ngữ tập trung một file (`Personal Portfolio`).

### Category 2: Frontend & Desktop Application Frameworks

- **React 19, Vite & Tailwind CSS 4:**
    - **EN:** Designed and implemented interactive vocabulary puzzle screens, HUD states, and Neo-brutalist UI components (`WordSprint`).
    - **VI:** Thiết kế và xây dựng màn hình giải đố từ vựng tương tác, thanh trạng thái và các thành phần giao diện (`WordSprint`).
- **Zustand & TanStack Query:**
    - **EN:** Managed client-side game session states and asynchronous data fetching across the embedded web view (`WordSprint`).
    - **VI:** Quản lý trạng thái phiên chơi phía client và luồng truy xuất dữ liệu bất đồng bộ trong giao diện nhúng (`WordSprint`).
- **Next.js:**
    - **EN:** Built a fast, forkable multi-page developer portfolio with bilingual routing and vCard contact generation (`Personal Portfolio`).
    - **VI:** Xây dựng trang portfolio đa trang tốc độ cao, hỗ trợ song ngữ và tạo danh thiếp số vCard cho cả nhóm dễ dàng fork (`Personal Portfolio`).
- **Qt 6 / QML / Qt WebEngine / Qt WebChannel:**
    - **EN:** Configured a hybrid desktop shell hosting a React frontend while communicating directly with native C++ repositories (`WordSprint`).
    - **VI:** Thiết lập khung ứng dụng desktop lai nhúng giao diện React và giao tiếp trực tiếp với các lớp xử lý C++ bản địa (`WordSprint`).

### Category 3: Data & Build Tooling

- **SQLite:**
    - **EN:** Structured local relational schemas for player profiles, stage progress, leaderboards, and 432 seeded CEFR vocabulary entries (`WordSprint`).
    - **VI:** Tổ chức cơ sở dữ liệu quan hệ cục bộ lưu hồ sơ người chơi, tiến độ màn chơi, bảng xếp hạng và 432 từ vựng chuẩn CEFR (`WordSprint`).
- **CMake, Ninja & PowerShell:**
    - **EN:** Automated multi-module C++ compilation, frontend asset embedding (`qrc:/`), and one-command Windows build scripts (`BMP24 Processor`, `WordSprint`).
    - **VI:** Tự động hóa quy trình biên dịch C++ đa module, nhúng tài nguyên frontend (`qrc:/`) và viết script build nhanh trên Windows (`BMP24 Processor`, `WordSprint`).
- **Git & GitHub:**
    - **EN:** Managed team repositories, branching conventions, code reviews, and fork-ready template structures across all projects.
    - **VI:** Quản lý kho mã nguồn nhóm, quy ước nhánh, rà soát code và tổ chức cấu trúc mẫu sẵn sàng để fork trên tất cả dự án.

## 4. 7-Year Roadmap to Senior Software Engineer (`#career-roadmap`)

- **Section Heading:**
    - **EN:** 7-Year Roadmap: Becoming a Senior Software Engineer in the AI Era
    - **VI:** Lộ trình 7 năm: Trở thành Senior Software Engineer trong kỷ nguyên AI

- **Roadmap Context Note:**
    - **EN:** As AI tools rapidly automate routine code generation, a software engineer's core value shifts toward problem framing, system architecture, verification, and sound engineering judgment. This 7-year timeline outlines my progression from computer science fundamentals to technical leadership.
    - **VI:** Khi các công cụ AI ngày càng tự động hóa tốt phần viết mã lặp lại, giá trị cốt lõi của kỹ sư phần mềm dịch chuyển sang phân tích bài toán, thiết kế kiến trúc hệ thống, kiểm chứng chất lượng và tư duy ra quyết định kỹ thuật. Lộ trình 7 năm này định hình bước tiến của mình từ nền tảng khoa học máy tính đến vai trò dẫn dắt kỹ thuật.

### Timeline Milestones

1. **Year 0–1 (2026–2027) — CS Fundamentals & AI-Augmented Junior Engineer**
    - **EN:** Complete my Information Technology degree at UTC2 and join a software team as an Intern/Fresher. Master core fundamentals (data structures, algorithms, OOP, operating systems, networking) while leveraging AI coding assistants to accelerate learning—focusing on reading, debugging, and verifying every line of output rather than relying on blind code generation.
    - **VI:** Hoàn thành chương trình Kỹ sư/Cử nhân CNTT tại UTC2 và gia nhập đội ngũ phát triển phần mềm ở vị trí Intern/Fresher. Nắm vững nền tảng cốt lõi (cấu trúc dữ liệu, giải thuật, OOP, hệ điều hành, mạng máy tính) đồng thời tận dụng trợ lý AI để tăng tốc học tập—tập trung vào khả năng đọc hiểu, gỡ lỗi và kiểm chứng từng dòng mã thay vì phụ thuộc thụ động.

2. **Year 1–2 (2027–2028) — Production Ownership & Full-Stack Execution**
    - **EN:** Transition from academic prototypes to production systems. Take end-to-end ownership of features across backend APIs, relational databases, and frontend interfaces, writing clear automated tests and maintainable documentation that both human teammates and AI tooling can reason about reliably.
    - **VI:** Chuyển dịch từ các đồ án học thuật sang hệ thống vận hành thực tế. Chịu trách nhiệm trọn vẹn các tính năng từ backend API, cơ sở dữ liệu đến giao diện người dùng, viết kiểm thử tự động chặt chẽ và tài liệu rõ ràng để cả đồng đội lẫn công cụ AI đều có thể làm việc hiệu quả trên codebase.

3. **Year 2–4 (2028–2030) — Mid-Level Engineer & AI-Integrated Systems**
    - **EN:** Deepen expertise in distributed systems, API performance, and cloud deployment. Gain hands-on experience integrating LLM workflows, semantic search, and evaluation pipelines into production software—shifting daily effort from writing boilerplate code to designing resilient data flows and handling edge cases.
    - **VI:** Đào sâu kiến thức về hệ thống phân tán, tối ưu hiệu năng API và triển khai hạ tầng đám mây. Tích lũy kinh nghiệm tích hợp luồng xử lý LLM, tìm kiếm ngữ nghĩa và quy trình đánh giá chất lượng vào sản phẩm thực tế—dịch chuyển trọng tâm từ viết mã khung sang thiết kế luồng dữ liệu bền vững và xử lý các tình huống biên.

4. **Year 4–6 (2030–2032) — System Architecture & Technical Mentorship**
    - **EN:** Lead architectural design for multi-service applications, making deliberate trade-offs across scalability, latency, security, and maintainability. Actively mentor junior engineers on code quality, debugging methodology, and disciplined human-in-the-loop AI development.
    - **VI:** Dẫn dắt thiết kế kiến trúc cho các hệ thống đa dịch vụ, cân nhắc có chủ đích các đánh đổi về khả năng mở rộng, độ trễ, bảo mật và tính bảo trì. Chủ động hướng dẫn các kỹ sư trẻ hơn về chất lượng mã nguồn, phương pháp gỡ lỗi và quy trình phát triển có kiểm soát cùng AI.

5. **Year 6–7 (2032–2033) — Senior Software Engineer**
    - **EN:** Operate as a technical anchor who aligns software architecture with long-term product and business goals—solving ambiguous, high-impact engineering challenges, safeguarding system-wide reliability, and multiplying the engineering velocity of the entire team.
    - **VI:** Đảm nhận vai trò trụ cột kỹ thuật, gắn kết kiến trúc phần mềm với mục tiêu sản phẩm và kinh doanh dài hạn—giải quyết các bài toán kỹ thuật phức tạp, bảo vệ độ tin cậy toàn hệ thống và nâng cao năng suất kỹ thuật cho cả đội ngũ.

## 5. Call-to-Action (`#about-cta`)

- **Closing Prompt:**
    - **EN:** Looking for a dedicated Software Engineer intern or fresher who values clean architecture and clear teamwork? Let's connect.
    - **VI:** Bạn đang tìm kiếm một thực tập sinh hoặc fresher Software Engineer coi trọng kiến trúc rõ ràng và tinh thần làm việc nhóm? Hãy kết nối với mình nhé.

- **Primary Action (CTA):**
    - **EN:** `Contact Me →`
    - **VI:** `Liên hệ với mình →`
    - **Behavior:** Navigates to `/contact`.

- **Secondary Action (CTA):**
    - **EN:** `View CV (PDF) ↗`
    - **VI:** `Xem CV (PDF) ↗`
    - **Behavior:** Opens `/files/Tran-Trong-Nguyen-CV.pdf` in a new tab.
