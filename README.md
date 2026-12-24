# 🎄 Thiệp Giáng Sinh

Thiệp Giáng Sinh trên web, một trang tĩnh: phong bì xanh niêm phong sáp trên nền đen, chạm vào để mở, lá thư gấp ba được rút ra và mở hai nếp, rồi mờ vào cảnh cây thông Noel bằng hạt sáng, kèm nhạc nền.

**▶ Xem thiệp: https://kimthanhtran.github.io/xmas-card/**

## Có gì trong thiệp

- **Phong bì** vẽ bằng SVG: con dấu sáp bông tuyết, lông vũ, bụi vàng lấp lánh phía sau.
- **Chuỗi mở thư** (khoảng 5 giây): nắp lật ra sau, thư rút lên, phong bì rơi xuống, thư mở hai nếp, rồi mờ vào cảnh cây thông.
- **Cảnh cây thông** vẽ bằng canvas 2D: cây mọc lên, rồi hiện trái tim, dây đèn, quả châu, ngôi sao và hộp quà. Lặp lại sau mỗi 17 giây.
- **Nhạc nền** bắt đầu khi người xem chạm mở thiệp. Có nút bật/tắt ở góc trên bên phải.

## Tùy chỉnh

- **Lời nhắn:** thêm `?to=Tên` vào cuối link (`?to=Lan`), hoặc sửa `MESSAGE` trong `assets/js/main.js`.
- **Kiểm tra cảnh:** thêm `?t=10` để nhảy tới giây thứ 10 của cảnh cây thông.

## Cấu trúc thư mục

```
index.html                  khung HTML
assets/
├── css/style.css           toàn bộ giao diện
├── js/main.js              phong bì và chuỗi mở thư
├── js/scene.js             cảnh cây thông (canvas)
└── audio/last-christmas.mp3  nhạc nền
```

Không dùng thư viện hay bước build nào. Chỉ có Google Fonts (Be Vietnam Pro, Cinzel, Playfair Display) tải từ mạng; không có mạng thì chữ chuyển sang font hệ thống.

## Chạy trên máy

Cần chạy qua một máy chủ cục bộ (mở thẳng file `index.html` thì một số trình duyệt chặn nhạc):

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Rồi mở http://localhost:8765/.

## Triển khai

GitHub Pages, nhánh `main`, thư mục gốc. Đẩy lên `main` là trang tự cập nhật sau khoảng một phút.

## Lưu ý về nhạc

`assets/audio/last-christmas.mp3` là bản rút gọn của bài *Last Christmas*, thuộc quyền của người sáng tác và hãng thu âm. Repo này công khai nên bạn tự cân nhắc việc giữ file này khi chia sẻ rộng, hoặc thay bằng nhạc bạn có quyền dùng (đổi file và giữ tên, hoặc sửa đường dẫn trong `index.html`).
