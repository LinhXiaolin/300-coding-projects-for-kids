<div align="center">

# 365 Days — 300 Apps & Software

**Kho lưu trữ 300 ứng dụng và phần mềm nhỏ thực hành lập trình**

Tiếng Việt · [English](./README.en.md)

</div>

## Giới thiệu

Repository này lưu trữ **300 ứng dụng và phần mềm** thực hành trên nhiều nền tảng: HTML/CSS/JS, PHP/MySQL, C# (.NET Console, WinForms, WPF), ASP.NET Core và các bài kết hợp Fullstack.

Mỗi bài được đóng gói thành một thư mục độc lập hướng tới sản phẩm nhỏ có thể chạy được, kèm ghi chú ngắn gọn và kiểm tra bảo mật cơ bản trước khi commit.

## Cấu trúc kho lưu trữ

Trên máy cục bộ, 300 thư mục con được khởi tạo sẵn (để trống). Do Git bỏ qua thư mục rỗng nên repository chỉ hiển thị các bài đã hoàn thiện và được đẩy lên.

```text
365-days-300-apps/
├── .gitignore
├── .gitattributes
├── LICENSE
├── README.md                 # Giới thiệu tiếng Việt
├── README.en.md              # Giới thiệu tiếng Anh
├── HUONG-DAN.md              # Hướng dẫn thiết lập và đẩy bài
├── projects.json             # Metadata 300 bài tập
├── setup-300-folders.ps1     # Script tạo sẵn 300 thư mục trên máy
├── push-bai.ps1              # Script stage, cập nhật tiến độ và push từng bài
├── 01-html-css-js/           # HTML, CSS, JavaScript (#001 – #060)
├── 02-php-mysql/             # PHP, MySQL (#061 – #120)
├── 03-csharp-desktop/        # C# Console, WinForms, WPF (#121 – #180)
├── 04-aspnet-core/           # ASP.NET Core MVC, Razor, API, SignalR (#181 – #240)
└── 05-fullstack/             # Fullstack & liên nền tảng (#241 – #300)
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

File `.gitignore` chặn sẵn các thư mục build/phụ thuộc (`bin/`, `obj/`, `.vs/`, `vendor/`, `node_modules/`) và các tệp cấu hình cục bộ hoặc thông tin nhạy cảm (`.env`, `config.php`, `appsettings.Development.json`, `*.sqlite`, `*.sqlite3`). Khi dùng C#, ASP.NET Core hoặc PHP có cơ sở dữ liệu/API key, chỉ đẩy các file mẫu (`.env.example`, `config.example.php`, `appsettings.example.json`).

## Tiến độ đã đẩy lên GitHub

**0 / 300 bài (0.0%)**

| Thư mục | Công nghệ | Đã đẩy |
| :--- | :--- | :---: |
| `01-html-css-js/` | HTML / CSS / JS | 0/60 |
| `02-php-mysql/` | PHP / MySQL | 0/60 |
| `03-csharp-desktop/` | C# / .NET | 0/60 |
| `04-aspnet-core/` | ASP.NET Core | 0/60 |
| `05-fullstack/` | Fullstack | 0/60 |

## Danh sách bài đã đẩy

*Chưa có bài nào được đẩy. Chạy `.\push-bai.ps1 1` để bắt đầu cập nhật bảng này.*

## Giấy phép

Phát hành theo giấy phép [MIT](./LICENSE) — Copyright (c) 2027 Nguyễn Nhựt Linh ([LinhXiaolin](https://github.com/LinhXiaolin)).
