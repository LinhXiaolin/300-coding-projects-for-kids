<div align="center">

# 365 Days — 300 Apps & Software

**Hành trình 365 ngày tự tay xây dựng 300 ứng dụng & phần mềm nhỏ để rèn luyện thực tế**

Tiếng Việt · [English](./README.en.md)

</div>

## Giới thiệu

Đây là kho lưu trữ chung cho thử thách cá nhân kéo dài 1 năm (01/01/2027 – 31/12/2027), tập trung vào việc tự tay thiết kế, lập trình và hoàn thiện **300 app/phần mềm** trải dài từ giao diện web tĩnh, backend PHP, phần mềm desktop C# đến web/API ASP.NET Core và các bài kết hợp Fullstack.

Thay vì chạy theo số lượng hoặc chỉ làm bài tập lý thuyết rời rạc, mỗi bài đều hướng tới một sản phẩm nhỏ có thể chạy được, kèm ghi chú cơ bản và kiểm tra bảo mật trước khi đẩy lên GitHub.

## Nhịp thực hiện

Lộ trình gồm **60 chu kỳ × 6 ngày** (5 ngày code bài mới + 1 ngày review, refactor, viết tài liệu và đẩy code) cộng thêm **5 ngày tổng kết cuối năm**:

| Giai đoạn   | Thư mục              | Thời gian      |   Phạm vi   | Công nghệ trọng tâm                     | Mục tiêu chính                                                 |
| :---------- | :------------------- | :------------- | :---------: | :-------------------------------------- | :------------------------------------------------------------- |
| Giai đoạn 1 | `01-html-css-js/`    | Ngày 1 – 72    | #001 – #060 | HTML, CSS, JavaScript                   | UI responsive, DOM, Canvas, Fetch API, quản lý trạng thái      |
| Giai đoạn 2 | `02-php-mysql/`      | Ngày 73 – 144  | #061 – #120 | PHP, MySQL                              | Backend cơ bản, CRUD, Session, Auth, REST API, MVC             |
| Giai đoạn 3 | `03-csharp-desktop/` | Ngày 145 – 216 | #121 – #180 | C# (.NET Console, WinForms, WPF)        | OOP, xử lý file, đa luồng, phần mềm desktop, SQL/SQLite        |
| Giai đoạn 4 | `04-aspnet-core/`    | Ngày 217 – 288 | #181 – #240 | ASP.NET Core (MVC, Razor, API, SignalR) | Kiến trúc web, EF Core, Identity, realtime, testing            |
| Giai đoạn 5 | `05-fullstack/`      | Ngày 289 – 360 | #241 – #300 | Fullstack & liên nền tảng               | Kết hợp HTML/CSS/JS, PHP, C# Desktop và ASP.NET Core API       |
| Tổng kết    | —                    | Ngày 361 – 365 | 5 ngày cuối | Git, Docs, Security                     | Rà soát README, bảo mật, chọn dự án nổi bật và đóng gói Hub300 |

## Cấu trúc kho lưu trữ

Trên máy cục bộ, 300 thư mục con được khởi tạo sẵn (để trống). Git bỏ qua thư mục rỗng nên trên repository chỉ hiển thị những bài đã hoàn thiện và được đẩy lên.

```text
365-days-300-apps/
├── .gitignore
├── .gitattributes
├── LICENSE
├── README.md                 # Giới thiệu tiếng Việt
├── README.en.md              # Giới thiệu tiếng Anh
├── HUONG-DAN.md              # Hướng dẫn thiết lập và đẩy bài hằng ngày
├── projects.json             # Danh sách metadata 300 bài tập
├── setup-300-folders.ps1     # Script tạo sẵn 300 thư mục trên máy
├── push-bai.ps1              # Script stage, cập nhật tiến độ và push từng bài
├── 01-html-css-js/           # #001 – #060
├── 02-php-mysql/             # #061 – #120
├── 03-csharp-desktop/        # #121 – #180
├── 04-aspnet-core/           # #181 – #240
└── 05-fullstack/             # #241 – #300
```

## Cách sử dụng

1. Tạo sẵn 300 thư mục bài tập trên máy (chỉ chạy 1 lần):

   ```powershell
   .\setup-300-folders.ps1
   ```

2. Code hoặc chép mã nguồn vào đúng thư mục của bài (ví dụ `01-html-css-js\001-devfolio-lite\`), kèm ảnh chụp `screenshot.png` nếu có.
3. Đẩy riêng bài đó lên GitHub:

   ```powershell
   .\push-bai.ps1 1
   ```

Các tùy chọn thường dùng:

- `.\push-bai.ps1 1 -DryRun` — xem trước danh sách file sẽ commit, chưa đẩy.
- `.\push-bai.ps1 1 -Msg "feat(001): responsive portfolio"` — tự đặt nội dung commit.
- `.\push-bai.ps1 1 -NoReadme` — không tự tạo `README.md` bên trong thư mục bài.
- `.\push-bai.ps1 1 -NoPush` — chỉ commit trên máy cục bộ.

## Lưu ý bảo mật

File `.gitignore` chặn sẵn các thư mục build/phụ thuộc (`bin/`, `obj/`, `.vs/`, `vendor/`, `node_modules/`) và các tệp chứa cấu hình cục bộ hoặc bí mật (`.env`, `config.php`, `appsettings.Development.json`, `*.sqlite`, `*.sqlite3`). Khi dùng C#, ASP.NET Core hoặc PHP có cơ sở dữ liệu/API key, hãy đẩy file mẫu (`.env.example`, `config.example.php`, `appsettings.example.json`) thay vì thông tin kết nối thật.

## Tiến độ đã đẩy lên GitHub

**0 / 300 bài (0.0%)**

| Giai đoạn   | Thời gian      |   Phạm vi   | Công nghệ       | Đã đẩy |
| :---------- | :------------- | :---------: | :-------------- | :----: |
| Giai đoạn 1 | Ngày 1 – 72    | #001 – #060 | HTML / CSS / JS |  0/60  |
| Giai đoạn 2 | Ngày 73 – 144  | #061 – #120 | PHP / MySQL     |  0/60  |
| Giai đoạn 3 | Ngày 145 – 216 | #121 – #180 | C# / .NET       |  0/60  |
| Giai đoạn 4 | Ngày 217 – 288 | #181 – #240 | ASP.NET Core    |  0/60  |
| Giai đoạn 5 | Ngày 289 – 360 | #241 – #300 | Fullstack       |  0/60  |

## Danh sách bài đã đẩy

_Chưa có bài nào được đẩy. Chạy `.\push-bai.ps1 1` để bắt đầu cập nhật bảng này._

## Giấy phép

Phát hành theo giấy phép [MIT](./LICENSE) — Copyright (c) 2027 Nguyễn Nhựt Linh ([LinhXiaolin](https://github.com/LinhXiaolin)).

<div align="center">

# 365 Days — 300 Apps & Software

**A year-long hands-on practice challenge building 300 small apps and software tools**

[Tiếng Việt](./README.md) · English

</div>

## Overview

This repository stores all **300 apps and software projects** from a 365-day personal coding challenge (January 1, 2027 – December 31, 2027). The projects progress gradually from frontend utilities to PHP backends, C# desktop software, ASP.NET Core web/API systems, and fullstack integrations.

The goal is steady practice rather than chasing perfection—building one small, working piece at a time, documenting how it runs, and checking basic security hygiene before committing.

## Schedule & Roadmap

The plan follows **60 six-day cycles** (5 build days + 1 review, refactoring, and documentation day) plus **5 wrap-up days** at the end of the year:

| Phase   | Folder               | Days           |   Projects   | Core Stack                              | Main Focus                                                      |
| :------ | :------------------- | :------------- | :----------: | :-------------------------------------- | :-------------------------------------------------------------- |
| Phase 1 | `01-html-css-js/`    | Days 1 – 72    | #001 – #060  | HTML, CSS, JavaScript                   | Responsive UI, DOM, Canvas, Fetch API, state handling           |
| Phase 2 | `02-php-mysql/`      | Days 73 – 144  | #061 – #120  | PHP, MySQL                              | Server-side basics, CRUD, Session, Auth, REST API, MVC          |
| Phase 3 | `03-csharp-desktop/` | Days 145 – 216 | #121 – #180  | C# (.NET Console, WinForms, WPF)        | OOP, file I/O, threading, desktop apps, SQL/SQLite              |
| Phase 4 | `04-aspnet-core/`    | Days 217 – 288 | #181 – #240  | ASP.NET Core (MVC, Razor, API, SignalR) | Web architecture, EF Core, Identity, real-time, testing         |
| Phase 5 | `05-fullstack/`      | Days 289 – 360 | #241 – #300  | Fullstack & cross-platform              | Connecting HTML/CSS/JS, PHP, C# Desktop, and ASP.NET Core API   |
| Wrap-up | —                    | Days 361 – 365 | Final 5 days | Git, Docs, Security                     | README cleanup, security review, highlights, and Hub300 release |

## Repository Structure

All 300 project folders are pre-created locally (empty). Because Git ignores empty directories, the repository only displays projects that have been completed and pushed.

```text
365-days-300-apps/
├── .gitignore
├── .gitattributes
├── LICENSE
├── README.md                 # Vietnamese README
├── README.en.md              # English README
├── HUONG-DAN.md              # Local setup and daily push guide (Vietnamese)
├── projects.json             # Metadata for all 300 projects
├── setup-300-folders.ps1     # Creates the 300 empty folders locally
├── push-bai.ps1              # Stages, updates progress, commits, and pushes one project
├── 01-html-css-js/           # #001 – #060
├── 02-php-mysql/             # #061 – #120
├── 03-csharp-desktop/        # #121 – #180
├── 04-aspnet-core/           # #181 – #240
└── 05-fullstack/             # #241 – #300
```

## Usage

1. Pre-create all 300 empty project folders locally (run once):

   ```powershell
   .\setup-300-folders.ps1
   ```

2. Place your code inside the matching project folder (for example, `01-html-css-js\001-devfolio-lite\`), optionally including `screenshot.png`.
3. Stage, update the root progress table, commit, and push only that project:

   ```powershell
   .\push-bai.ps1 1
   ```

Optional flags:

- `.\push-bai.ps1 1 -DryRun` — preview files to be staged without committing or pushing.
- `.\push-bai.ps1 1 -Msg "feat(001): responsive portfolio"` — use a custom commit message.
- `.\push-bai.ps1 1 -NoReadme` — skip auto-generating a project-level `README.md`.
- `.\push-bai.ps1 1 -NoPush` — commit locally without pushing.

## Security Notes

`.gitignore` excludes build/dependency folders (`bin/`, `obj/`, `.vs/`, `vendor/`, `node_modules/`) along with local config and secret files (`.env`, `config.php`, `appsettings.Development.json`, `*.sqlite`, `*.sqlite3`). Only commit sample templates such as `.env.example`, `config.example.php`, and `appsettings.example.json`.

## Progress

**0 / 300 projects pushed (0.0%)**

| Phase   | Days           |    Range    | Stack           | Pushed |
| :------ | :------------- | :---------: | :-------------- | :----: |
| Phase 1 | Days 1 – 72    | #001 – #060 | HTML / CSS / JS |  0/60  |
| Phase 2 | Days 73 – 144  | #061 – #120 | PHP / MySQL     |  0/60  |
| Phase 3 | Days 145 – 216 | #121 – #180 | C# / .NET       |  0/60  |
| Phase 4 | Days 217 – 288 | #181 – #240 | ASP.NET Core    |  0/60  |
| Phase 5 | Days 289 – 360 | #241 – #300 | Fullstack       |  0/60  |

## Pushed Projects

_No projects pushed yet. Run `.\push-bai.ps1 1` to start populating this table._

## License

Released under the [MIT License](./LICENSE) — Copyright (c) 2027 Nguyễn Nhựt Linh ([LinhXiaolin](https://github.com/LinhXiaolin)).
