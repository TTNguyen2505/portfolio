# Contact Page & Digital Business Card Content — Personal Portfolio

This document defines the English-first bilingual copy (`EN` primary, `VI` secondary), URL query-mode behavior (`/contact` vs. `/contact?card-visit-view=true`), vCard (`.vcf`) contact payload, and navigation actions for the **Contact** page (`/contact`). It is structured to map directly into `data/portfolio.ts` without any styling definitions.

## 1. Routing & Display Modes (`/contact` vs. `?card-visit-view=true`)

The Contact route supports two behavioral modes driven by a URL query parameter so the same page serves both regular web visitors and physical NFC tag recipients:

### Mode A: Standard Contact Page (`/contact`)

- **Entry Point:** Accessed from the website's global navigation bar (`Contact`).
- **Behavior:** Renders within the standard site shell (global header, language switcher, and footer), displaying a brief invitation alongside the digital business card and quick contact channels.
- **Mode Switch Action:** Includes an optional action link (`Card Visit View` / `Chế độ danh thiếp`) that appends `?card-visit-view=true` to preview the standalone NFC card experience.

### Mode B: Card Visit View (`/contact?card-visit-view=true`)

- **Entry Point:** Programmed as the target public URL on a physical **NFC** business card (e.g., `https://<your-domain>/contact?card-visit-view=true`).
- **Behavior:** Activates a focused digital business card view—suppressing standard website navigation bars and footers so the recipient immediately sees identity details, the one-tap **Save Contact** button, direct links, and a clear path to explore the full portfolio.
- **Language Toggle:** Retains a compact `EN / VI` toggle so recipients can switch languages without leaving the card view.
- **Mode Switch Action:** Includes a subtle link (`Full Site View` / `Xem trang đầy đủ`) navigating to `/contact` (removing the query parameter) if the visitor wants standard site navigation.

---

## 2. Page & Card Content (Top-to-Bottom Flow)

### Section 1: Standard Page Header _(Shown in `/contact`, hidden in `?card-visit-view=true`)_

- **Page Heading:**
    - **EN:** Contact
    - **VI:** Liên hệ
- **Page Subtitle:**
    - **EN:** Feel free to reach out regarding Software Engineer internship or fresher opportunities, project collaborations, or technical discussions.
    - **VI:** Bạn có thể liên hệ với mình về các cơ hội thực tập, vị trí fresher Software Engineer, hợp tác dự án hoặc trao đổi kỹ thuật.

### Section 2: Digital Business Card Identity

- **Image Asset (Temporary Placeholder):** `/images/placeholders/avatar-vector.svg` _(Illustrated avatar standing in for a real portrait photo)_
- **Primary Name (EN):** Nathan Tran
- **Native Name (VI):** Trần Trọng Nguyên
- **Role Title:**
    - **EN:** Software Engineer
    - **VI:** Kỹ sư phần mềm (Software Engineer)
- **Affiliation:**
    - **EN:** Information Technology · UTC2
    - **VI:** Công nghệ thông tin · ĐH GTVT Phân hiệu TP.HCM (UTC2)
- **One-Line Bio / Tagline:**
    - **EN:** Building well-structured desktop and web software with clean architecture and thoughtful user experiences.
    - **VI:** Phát triển phần mềm desktop và web với kiến trúc rõ ràng và trải nghiệm người dùng chỉn chu.

### Section 3: Primary Action — Save Contact (`.vcf`)

- **Primary CTA Button:**
    - **EN:** `Save Contact`
    - **VI:** `Lưu danh bạ`
- **Behavior:** Downloads or opens `/files/Nathan-Tran.vcf` (or dynamically generates a `.vcf` blob from `data/portfolio.ts`) so mobile devices prompt the user to add the contact directly to their phone book.
- **Helper Caption:**
    - **EN:** Downloads a `.vcf` contact card to your device.
    - **VI:** Tải tệp danh bạ `.vcf` trực tiếp về thiết bị của bạn.

### Section 4: Direct Contact Channels

Displayed in priority order inside the card:

1. **Email:**
    - **Label (EN / VI):** `Email` / `Email`
    - **Display Value:** `trtrnguyen2505@gmail.com`
    - **Action:** `mailto:trtrnguyen2505@gmail.com`
    - **Secondary Quick Action (Optional):** `Copy` (EN) / `Sao chép` (VI) → Confirmation toast: `Copied!` (EN) / `Đã sao chép!` (VI)
2. **Phone:**
    - **Label (EN / VI):** `Phone` / `Điện thoại`
    - **Display Value:** `(+84) 386 093 067`
    - **Action:** `tel:+84386093067`
3. **GitHub:**
    - **Label (EN / VI):** `GitHub` / `GitHub`
    - **Display Value:** `github.com/TTNguyen2505`
    - **Action:** `https://github.com/TTNguyen2505`
4. **LinkedIn:** _(Conditionally rendered once URL is added in `data/portfolio.ts`)_
    - **Label (EN / VI):** `LinkedIn` / `LinkedIn`
    - **Display Value:** _(Pending)_
    - **Action:** _(Pending)_

### Section 5: Portfolio & CV Navigation Actions

- **Explore Portfolio CTA:**
    - **EN:** `View Portfolio →`
    - **VI:** `Xem Portfolio →`
    - **Behavior:** Navigates to `/` (Home page) so NFC card recipients can explore featured projects and engineering background.
- **Resume / CV CTA:**
    - **EN:** `View CV (PDF) ↗`
    - **VI:** `Xem CV (PDF) ↗`
    - **Behavior:** Opens `/files/Tran-Trong-Nguyen-CV.pdf` in a new tab.
- **View Mode Toggle Link:**
    - **When on `/contact`:** `Preview Card Visit View` (EN) / `Xem thử chế độ danh thiếp` (VI) → `/contact?card-visit-view=true`
    - **When on `/contact?card-visit-view=true`:** `Open Full Website` (EN) / `Mở giao diện website đầy đủ` → `/contact`

---

## 3. vCard (`.vcf`) Payload Specification

When a visitor clicks **Save Contact**, the `.vcf` file (either pre-built at `/public/files/Nathan-Tran.vcf` or generated at runtime from `data/portfolio.ts`) uses the standard vCard 3.0 format:

```text
BEGIN:VCARD
VERSION:3.0
N:Tran;Nathan;;;
FN:Nathan Tran (Trần Trọng Nguyên)
ORG:University of Transport and Communications - Campus in Ho Chi Minh City (UTC2)
TITLE:Software Engineer
TEL;TYPE=CELL,VOICE:+84386093067
EMAIL;TYPE=PREF,INTERNET:trtrnguyen2505@gmail.com
URL:https://<your-domain>/
X-SOCIALPROFILE;TYPE=github:https://github.com/TTNguyen2505
NOTE:Information Technology Student & Aspiring Software Engineer.
END:VCARD
```

---

## 4. Data Mapping Note for `data/portfolio.ts`

To ensure the 4 teammates who fork the repository only edit one place, all fields on `/contact` and the `.vcf` generator read from `portfolioData.profile.contact` and `portfolioData.contactPage`:

- **Query Parameter Key:** `card-visit-view` (`"true"` enables standalone card mode).
- **Shared Fields Reused from `profile`:** `fullName`, `englishName`, `role`, `university`, `avatarPlaceholder`, `cvPdfUrl`, `contact.email`, `contact.phone`, `contact.phoneDisplay`, `contact.github`, `contact.linkedin`, `contact.nfcPublicUrl` (`https://<your-domain>/contact?card-visit-view=true`).
- **Page-Specific Copy in `contactPage`:** `heading`, `subtitle`, `cardTagline`, `saveContactCta`, `saveContactHint`, `viewPortfolioCta`, `viewCvCta`, `switchToCardViewLabel`, `switchToFullViewLabel`.
