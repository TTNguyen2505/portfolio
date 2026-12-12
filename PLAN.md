# Kế hoạch triển khai Portfolio — Osmo Editorial v1.0

## 1. Mục tiêu và phạm vi

Xây dựng website portfolio cá nhân hoàn chỉnh cho **Trần Trọng Nguyên (Nathan Tran)**, hướng đến nhà tuyển dụng Software Engineer Intern/Fresher, dựa trên hệ thống thiết kế Osmo Editorial và 24 wireframe hiện có.

Phiên bản v1.0 cần đạt các mục tiêu sau.

- Hoàn thiện 4 trang Home, Projects, About và Contact.
- Hỗ trợ đầy đủ tiếng Anh và tiếng Việt.
- Responsive trên Desktop, Tablet và Mobile.
- Tích hợp danh thiếp điện tử NFC và tải vCard.
- Có hệ thống component và design token dễ bảo trì.
- Đạt yêu cầu về SEO, accessibility và hiệu năng.
- Build production thành công, sẵn sàng triển khai nhưng chưa đưa lên mạng.

**Thời gian dự kiến:** 15–22 ngày làm việc cho một lập trình viên, chưa tính thời gian chờ hình ảnh và CV chính thức.

## 2. Kiến trúc kỹ thuật

### Công nghệ

Giữ nguyên nền tảng hiện có và bổ sung những thành phần cần thiết.

| Công nghệ       | Quyết định                                      |
| --------------- | ----------------------------------------------- |
| Next.js 16.5    | App Router, Server Components, Cache Components |
| React 19        | Component và quản lý trạng thái tương tác       |
| TypeScript      | Strict mode                                     |
| Tailwind CSS v4 | Ánh xạ semantic design tokens                   |
| next-intl       | Bổ sung để quản lý đa ngôn ngữ                  |
| Motion          | Hiệu ứng tương tác và chuyển trạng thái         |
| Lenis, OGL      | Chưa kích hoạt trong v1.0                       |
| Playwright, Axe | Kiểm thử E2E và accessibility                   |
| Node.js, pnpm   | Node.js 26+, pnpm 12.26.0                       |

Dữ liệu được lưu trực tiếp trong TypeScript và JSON. Phiên bản đầu chưa cần database, CMS hoặc backend quản trị.

### Cấu trúc thư mục mục tiêu

```text
portfolio/
├── docs/
├── sketch/
├── public/
│   ├── images/
│   │   ├── placeholders/
│   │   ├── profile/
│   │   └── projects/
│   └── files/
│
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── about/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── contact.vcf/route.ts
│   │   ├── globals.css
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── composite/
│   │   ├── sections/
│   │   │   ├── home/
│   │   │   ├── projects/
│   │   │   ├── about/
│   │   │   └── contact/
│   │   └── layout/
│   │
│   ├── content/
│   │   ├── profile.ts
│   │   ├── projects.ts
│   │   └── roadmap.ts
│   │
│   ├── i18n/
│   │   ├── routing.ts
│   │   ├── request.ts
│   │   └── navigation.ts
│   ├── messages/
│   │   ├── en.json
│   │   └── vi.json
│   ├── styles/
│   │   └── tokens.css
│   ├── lib/
│   └── proxy.ts
│
└── tests/
    └── e2e/
```

### Routing và đa ngôn ngữ

| Trang    | English        | Tiếng Việt     |
| -------- | -------------- | -------------- |
| Home     | `/en`          | `/vi`          |
| Projects | `/en/projects` | `/vi/projects` |
| About    | `/en/about`    | `/vi/about`    |
| Contact  | `/en/contact`  | `/vi/contact`  |

- `/` mặc định chuyển đến `/en`.
- `/contact` chuyển đến `/en/contact`, giữ URL ổn định cho thẻ NFC.
- `/projects` và `/about` chuyển đến phiên bản tiếng Anh tương ứng.
- Chuyển ngôn ngữ phải giữ nguyên trang, query parameters và project đang được chọn.
- Dùng `generateStaticParams` cho hai locale và trả về 404 đối với locale không hợp lệ.
- Dùng chung component giữa hai ngôn ngữ.

### Quản lý nội dung

| Nguồn dữ liệu        | Trách nhiệm                                             |
| -------------------- | ------------------------------------------------------- |
| `profile.ts`         | Thông tin cá nhân, học vấn, email, mạng xã hội, CV      |
| `projects.ts`        | Danh sách dự án, công nghệ, vai trò, hình ảnh, liên kết |
| `roadmap.ts`         | Các cột mốc phát triển nghề nghiệp                      |
| `en.json`, `vi.json` | Nhãn giao diện, nội dung từng trang và metadata         |

Chuẩn hóa ba project ID thành `wordsprint`, `bmp24-processor` và `personal-portfolio`. Home sử dụng trực tiếp dữ liệu dự án có thuộc tính `isFeatured`.

## 3. Lộ trình thực thi

### Phase 0 — Chuẩn hóa dự án

**Thời gian:** 0,5–1 ngày

- [x] Thống nhất tài liệu sử dụng `/projects` thay cho `/work`.
- [x] Thay nội dung OOP tạm thời bằng WordSprint.
- [x] Đồng bộ quy ước dữ liệu với cấu trúc `src/content/`.
- [x] Cập nhật mô tả Personal Portfolio theo kiến trúc dữ liệu đã chọn.
- [x] Bổ sung đặc tả nội dung và bố cục Contact.
- [x] Chuẩn hóa LF (`.gitattributes` + `pnpm format`) cho các file bị lỗi Prettier.
- [x] Kiểm tra các hướng dẫn Next.js trong phiên bản đã cài đặt (`node_modules/next/dist/docs/`).
- [x] Xác nhận trạng thái ban đầu của lint, typecheck, test (`pnpm test:unit`, `pnpm test:e2e`) và build.

**Điều kiện hoàn thành:** Tài liệu thống nhất, môi trường phát triển và các lệnh kiểm tra hoạt động.

### Phase 1 — App Router và Internationalization

**Thời gian:** 1–2 ngày

- [ ] Cài đặt và cấu hình `next-intl`.
- [ ] Thiết lập `src/proxy.ts` và locale routing.
- [ ] Chuyển root layout vào `[locale]`.
- [ ] Tạo dictionary tiếng Anh và tiếng Việt.
- [x] Thiết lập `Inter`, `JetBrains Mono` và `Caveat` bằng `next/font`.
- [ ] Xây dựng cấu trúc dữ liệu TypeScript.
- [ ] Tạo khung của cả bốn trang và bộ chuyển ngôn ngữ.
- [ ] Loại bỏ giao diện mặc định Create Next App.

**Điều kiện hoàn thành:** Cả 8 URL chính đều truy cập được, chuyển ngôn ngữ đúng trang và thuộc tính `html lang` chính xác.

### Phase 2 — Design System

**Thời gian:** 2–3 ngày

Triển khai theo thứ tự trong [DESIGN.md](./DESIGN.md), [Design Tokens](./docs/design-tokens.md) và [Tailwind v4](./docs/tailwind-v4.md).

```text
Seed
  ↓
Primitive
  ↓
Semantic
  ↓
Tailwind Utilities
  ↓
UI Components
```

| Nhóm       | Nội dung                                                |
| ---------- | ------------------------------------------------------- |
| Color      | Surface, text, border, primary, secondary, error        |
| Typography | Display, headline, title, body, label, mono, annotation |
| Spacing    | Hệ khoảng cách dựa trên đơn vị 4px                      |
| Layout     | Container tối đa 1200px, grid và gutter                 |
| Shape      | Radius, pill, image frame                               |
| Motion     | Duration, easing, reduced motion                        |
| Theme      | Light và Dark theo từng section                         |

- [x] Xây dựng `tokens.css`.
- [x] Ánh xạ token qua `@theme inline`.
- [x] Thiết lập typography co giãn với `clamp()`.
- [x] Kiểm tra khả năng hiển thị dấu tiếng Việt.
- [ ] Kiểm tra theme lồng nhau và độ tương phản _(đã kiểm thử biến màu theme lồng nhau ở `design-tokens.spec.ts`; còn đo độ tương phản trên component thực tế)_.

**Điều kiện hoàn thành:** Các giá trị giao diện truy xuất được về semantic token, đồng nhất với đặc tả thiết kế trên cả hai ngôn ngữ.

### Phase 3 — Component Library và App Shell

**Thời gian:** 2–3 ngày

Xây dựng **15 component dùng chung** theo [hướng dẫn Next.js UI](./docs/nextjs-ui.md). Các phần chỉ phục vụ một trang được triển khai cùng trang đó ở Phase 4–7.

| Tầng      | Số lượng | Component                                                         |
| --------- | -------- | ----------------------------------------------------------------- |
| UI        | 8        | Button, IconButton, Badge, Tag, Heading, Divider, Container, Icon |
| Composite | 3        | ProjectCard, MediaFrame, SocialLinks                              |
| Layout    | 4        | Navbar, MobileMenu, LanguageSwitcher, Footer                      |

**UI và Composite**

- [ ] Dùng `Button` cho thao tác và `Link` hoặc `<a>` cho điều hướng. Dùng chung kiểu hiển thị CTA, gồm cả dạng pill có mũi tên trong vòng tròn.
- [ ] Dùng `Badge` cho trạng thái và nhãn trên tiêu đề, `Tag` cho công nghệ. Hỗ trợ đường phân cách ngang, dọc và nét đứt bằng `Divider`.
- [ ] Dùng `ProjectCard` để trình bày thông tin dự án. Home quản lý cách xếp thẻ và liên kết, Projects quản lý trạng thái chọn và cập nhật preview.
- [ ] Dùng `MediaFrame` cho ảnh thật và khung ảnh tạm. Section cha quyết định góc nghiêng, vị trí và nội dung đặt trên ảnh.
- [ ] Cho phép `SocialLinks` hiển thị biểu tượng kèm nhãn, chỉ biểu tượng hoặc chỉ chữ. Khi ẩn nhãn, giữ tên liên kết cho trình đọc màn hình. Hiển thị trạng thái chờ nếu chưa có URL.
- [ ] Kiểm tra các trạng thái hover, focus, active và disabled. Mọi `IconButton` đều có tên mô tả hành động bằng ngôn ngữ hiện tại.

**App Shell**

- [ ] `Navbar` dạng pill hiển thị bốn liên kết, vạch ngăn và `LanguageSwitcher` trên desktop và tablet. Trên mobile, giữ bộ chuyển ngôn ngữ cạnh nút mở menu trên cả bốn trang.
- [ ] `MobileMenu` mở dạng slide-over toàn chiều rộng, giữ focus trong menu, đóng bằng Escape hoặc nút đóng và trả focus về nút mở. Đánh dấu trang hiện tại trong cả hai kiểu điều hướng.
- [ ] `LanguageSwitcher` hiển thị ngôn ngữ đang chọn và giữ nguyên trang, query và hash khi đổi EN ↔ VI.
- [ ] `Footer` gồm lời kết, thông tin cá nhân, nhóm điều hướng và liên hệ, wordmark, thanh bản quyền và giờ địa phương (UTC+7). Đặt liên kết về `#top` kèm `Icon` và nhãn ngay trong footer.

Giữ chi tiết đơn giản trong component cha. Khi chỉ khác cách trình bày, ưu tiên biến thể hoặc utility sẵn có. Tách component nội bộ trong `src/components/sections/<trang>/` khi cấu trúc lặp lại hoặc có logic tương tác riêng. Ưu tiên Server Components và chỉ dùng Client Components khi cần tương tác hoặc browser API.

**Điều kiện hoàn thành:** Cả bốn trang dùng chung layout. Kiểm tra theo [hướng dẫn review UI](./docs/ui-review.md) trên desktop, tablet và mobile ở cả EN và VI. Người dùng có thể điều hướng, đổi ngôn ngữ và trở về đầu trang bằng chuột, bàn phím hoặc cảm ứng.

### Phase 4 — Home Page

**Thời gian:** 2–3 ngày

Triển khai theo [đặc tả Home](./docs/contents/home_page.md) và các wireframe trong `sketch/`.

**Hero**

- [ ] Tên, vị trí ứng tuyển, địa điểm và phần giới thiệu.
- [ ] Dùng `MediaFrame` cho ảnh đại diện. Đặt thông tin UTC2 và trích dẫn trên ảnh ở màn hình rộng, xếp bên dưới ảnh trên mobile.
- [ ] Dùng `SlideIndicator` nội bộ của Home để hiển thị vị trí ảnh bằng các chấm và bộ đếm (ví dụ `1 / 3`).
- [ ] Dùng `SocialLinks` kèm nhãn trên desktop và tablet, chỉ hiện biểu tượng trên mobile.
- [ ] Liên kết cuộn đến `#featured-projects`.

**Featured Projects**

- [ ] Xếp các `ProjectCard` dạng quạt. Dùng `text-annotation` và mũi tên trang trí cho chú thích cạnh tiêu đề.
- [ ] Hai dự án nổi bật WordSprint và Personal Portfolio.
- [ ] Điều hướng bằng nút, bàn phím và thao tác vuốt. Trên mobile, dùng lại `SlideIndicator` ở dạng chỉ hiện chấm để đánh dấu thẻ hiện tại.
- [ ] Liên kết trực tiếp đến project tương ứng.
- [ ] Nút xem toàn bộ dự án.

**About Me**

- [ ] Bố cục hình ảnh toàn chiều rộng với `Badge`, tiêu đề và các đoạn giới thiệu ngắn đặt trực tiếp trong section.
- [ ] Điều hướng đến trang About.

**Điều kiện hoàn thành:** Người dùng có thể hiểu hồ sơ cá nhân, khám phá dự án và truy cập các trang tiếp theo từ Home.

### Phase 5 — Projects Page

**Thời gian:** 2–3 ngày

Triển khai theo [đặc tả Projects](./docs/contents/projects_page.md).

| Desktop và Tablet                | Mobile                       |
| -------------------------------- | ---------------------------- |
| Hai cột từ 768px                 | Một cột                      |
| Preview cố định bên trái         | Hình ảnh trong từng project  |
| Danh sách bên phải               | Danh sách cuộn tự nhiên      |
| Chọn project để cập nhật preview | Hiển thị đầy đủ từng project |

- [ ] Dùng `ProjectCard` và `Tag` để hiển thị ba dự án cùng công nghệ. Phân biệt rõ trạng thái focus và trạng thái được chọn.
- [ ] Khi chọn hoặc focus dự án trên desktop và tablet, cập nhật ảnh, vai trò và liên kết trong `ProjectPreview` của Sticky List. Trên mobile, hiển thị các chi tiết này ngay trong từng mục.
- [ ] Đồng bộ project đang chọn với URL hash.
- [ ] Hỗ trợ mở trực tiếp, reload và Back/Forward.
- [ ] Giữ project đang chọn khi đổi ngôn ngữ.
- [ ] Đặt liên kết mã nguồn và website ngay trong phần chi tiết dự án. Chỉ hiển thị liên kết có đích hợp lệ.

Ví dụ luồng sử dụng:

```text
/en
  ↓ Chọn WordSprint
/en/projects#wordsprint
  ↓ Chuyển sang tiếng Việt
/vi/projects#wordsprint
```

**Điều kiện hoàn thành:** Mỗi dự án truy cập trực tiếp được bằng URL và nội dung chính xuất hiện trong HTML ban đầu.

### Phase 6 — About Page

**Thời gian:** 1,5–2 ngày

Triển khai theo [đặc tả About](./docs/contents/about_page.md).

- [ ] Dùng `Heading` cỡ lớn và `MediaFrame` nghiêng cho Introduction. Đảo chiều bố cục ở How I Work.
- [ ] Dùng chung `AnnotatedAvatar` trong hai section của About để ghép khung tròn xếp lớp, mũi tên và chú thích `text-annotation`.
- [ ] Tái sử dụng `TimelineItem` hiện có trong timeline của About. Mỗi mốc có số thứ tự, hình minh họa, khoảng thời gian, tiêu đề và mô tả. Timeline quản lý đường nối các mốc.
- [ ] CTA liên hệ và xem CV.

| Giai đoạn | Định hướng                           |
| --------- | ------------------------------------ |
| 2026–2027 | CS Fundamentals và Junior Engineer   |
| 2027–2028 | Full-stack và Production Ownership   |
| 2028–2030 | Mid-Level Engineer và AI Integration |
| 2030–2032 | System Architecture và Mentorship    |
| 2032–2033 | Senior Software Engineer             |

**Điều kiện hoàn thành:** Timeline hiển thị đầy đủ năm cột mốc, có thứ tự đọc rõ ràng và hoạt động tốt trên mobile.

### Phase 7 — Contact và NFC Digital Card

**Thời gian:** 1–2 ngày

Triển khai danh thiếp điện tử ưu tiên thiết bị di động theo [đặc tả Contact](./docs/contents/contact_page.md).

- [ ] Tái sử dụng `ProfileCard` hiện có cho Contact, gồm ảnh đại diện, họ tên, vị trí nghề nghiệp, học vấn, địa điểm và múi giờ.
- [ ] Dùng `SocialLinks` cho email, GitHub và trạng thái chờ cập nhật của LinkedIn.
- [ ] Nút lưu danh bạ làm hành động chính.
- [ ] Nút xem CV khi đã có PDF.
- [ ] Tạo Route Handler `GET /contact.vcf`.
- [ ] Sinh vCard UTF-8 từ dữ liệu hồ sơ dùng chung.
- [ ] Kiểm tra tải và mở danh bạ trên điện thoại.

```text
Thẻ NFC
   ↓
/contact
   ↓
/en/contact
   ↓
Lưu danh bạ
   ↓
/contact.vcf
   ↓
Ứng dụng Contacts
```

Mặc định vCard sử dụng tên, email và GitHub. Số điện thoại được để ngoài dữ liệu công khai cho đến khi có quyết định cho phép.

**Điều kiện hoàn thành:** Người dùng có thể mở Contact từ URL cố định và nhập danh bạ thành công.

### Phase 8 — Hoàn thiện và kiểm thử

**Thời gian:** 2–3 ngày

- [ ] Hoàn thiện chuyển động theo thời lượng trong `DESIGN.md`.
- [ ] Tắt chuyển động và cuộn mượt khi bật reduced motion.
- [ ] Tối ưu hình ảnh, font và JavaScript phía client.
- [ ] Bổ sung metadata, Open Graph, canonical và hreflang.
- [ ] Tạo sitemap, robots.txt và favicon riêng.
- [ ] Viết unit test cho dữ liệu, liên kết và vCard.
- [ ] Viết Playwright E2E và tích hợp Axe.
- [ ] Thay toàn bộ khung ảnh tạm bằng tài nguyên chính thức.
- [ ] Cập nhật README và hướng dẫn triển khai.
- [ ] Xác minh production build.

**Điều kiện hoàn thành:** Đạt toàn bộ tiêu chí nghiệm thu bên dưới trước khi đánh dấu v1.0 sẵn sàng phát hành.

## 4. Chiến lược kiểm thử và quản lý công việc

### Ma trận kiểm thử

| Hạng mục      | Tiêu chí                                     |
| ------------- | -------------------------------------------- |
| Mobile        | 320px, 390px                                 |
| Tablet        | 768px, 1024px                                |
| Desktop       | 1280px, 1440px, 1920px                       |
| Ngôn ngữ      | EN và VI trên cả bốn trang                   |
| Typography    | Không mất dấu tiếng Việt hoặc tràn nội dung  |
| Theme         | Light, dark, light bên trong dark            |
| Keyboard      | Tab, Shift+Tab, Enter, Space, Escape         |
| Accessibility | Không còn lỗi Axe mức serious hoặc critical  |
| Motion        | Nội dung sử dụng được khi reduced motion bật |
| SEO           | Metadata và URL tương ứng từng locale        |
| Projects      | Hash, reload, Back/Forward, chuyển ngôn ngữ  |
| Contact       | Tải và nhập vCard trên iOS, Android          |

Đặt mục tiêu Lighthouse trên bản production local đạt Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90 và SEO ≥ 95.

### Lệnh kiểm tra

```bash
pnpm check
pnpm test:unit
pnpm test:e2e
pnpm build
pnpm start
```

### Git workflow

Chia công việc thành các nhánh nhỏ theo [CONTRIBUTING.md](./CONTRIBUTING.md).

| Thứ tự | Branch                      | Phạm vi                               |
| ------ | --------------------------- | ------------------------------------- |
| 01     | `chore/project-foundation`  | Chuẩn hóa tài liệu và tooling         |
| 02     | `feature/i18n-routing`      | Routing, locale và dữ liệu            |
| 03     | `feature/design-system`     | Tokens, fonts và Tailwind             |
| 04     | `feature/ui-components`     | UI và Composite dùng chung            |
| 05     | `feature/app-shell`         | Điều hướng, đổi ngôn ngữ và Footer    |
| 06     | `feature/home-page`         | Home                                  |
| 07     | `feature/projects-page`     | Projects                              |
| 08     | `feature/about-page`        | About                                 |
| 09     | `feature/contact-vcard`     | Contact và vCard                      |
| 10     | `feature/seo-motion`        | SEO, chuyển động và tối ưu            |
| 11     | `test/portfolio-e2e`        | Kiểm thử toàn bộ                      |
| 12     | `chore/release-preparation` | Tài nguyên thật và chuẩn bị phát hành |

Mỗi nhánh được kiểm tra, review và squash merge vào `main` trước khi bắt đầu nhánh phụ thuộc tiếp theo. Viết test cho từng tính năng ngay trong quá trình triển khai.

## 5. Các mốc bàn giao và tiêu chí nghiệm thu

| Milestone                     | Phạm vi   | Kết quả                                             |
| ----------------------------- | --------- | --------------------------------------------------- |
| **M1 — Foundation**           | Phase 0–2 | Kiến trúc, song ngữ và design system                |
| **M2 — Application Shell**    | Phase 3   | Bộ component và layout dùng chung                   |
| **M3 — Portfolio Experience** | Phase 4–6 | Home, Projects và About hoàn chỉnh                  |
| **M4 — Digital Contact**      | Phase 7   | Contact, vCard và URL dành cho NFC                  |
| **M5 — Release Candidate**    | Phase 8   | Production build đã kiểm thử và sẵn sàng triển khai |

### Tài nguyên cần có trước khi nghiệm thu chính thức

- Ảnh đại diện và ảnh giới thiệu cá nhân.
- Hình ảnh WordSprint, BMP24 Processor và Personal Portfolio.
- Hình minh họa workflow và kiến trúc.
- CV chính thức định dạng PDF.
- Các URL dự án đang hoạt động.
- Domain chính thức để cấu hình metadata khi triển khai.

Trong quá trình phát triển, sử dụng khung ảnh tạm theo wireframe. Những liên kết chưa có đích hợp lệ sẽ không được kích hoạt. LinkedIn có thể hiển thị trạng thái sắp cập nhật.

### Definition of Done

- [ ] Hoàn thành 4 trang trên cả hai ngôn ngữ.
- [ ] Giao diện bám sát wireframe và `DESIGN.md`.
- [ ] Không còn nội dung mẫu Create Next App.
- [ ] Không còn placeholder hình ảnh khi nghiệm thu chính thức.
- [ ] Không có liên kết hỏng hoặc lỗi console chưa xử lý.
- [ ] Chuyển ngôn ngữ giữ đúng ngữ cảnh.
- [ ] vCard hoạt động và sử dụng dữ liệu thống nhất.
- [ ] Các tiêu chí responsive, accessibility và SEO đạt yêu cầu.
- [ ] Lint, TypeScript, formatting, unit test, E2E và production build đều đạt.
- [ ] README và tài liệu triển khai hoàn chỉnh.
- [ ] Chưa deploy công khai.

**Nguyên tắc triển khai:** Hoàn thiện nền tảng và design system trước, xây dựng trải nghiệm người dùng theo từng trang, tích hợp danh thiếp số, sau đó kiểm thử và chuẩn bị phát hành. Hiệu ứng WebGL nâng cao, CMS và khả năng tùy biến thành template cho cả nhóm được dành cho các phiên bản sau.
