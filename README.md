# 🎄 Thiệp Giáng Sinh

Thiệp Giáng Sinh trên web, một trang tĩnh: một chiếc phong bì đỏ niêm phong sáp, chạm vào để mở, rồi thiệp trôi ra giữa màn hình và hiện một cây thông Noel bằng hạt sáng mọc dần lên, kèm nhạc nền.

**▶ Xem thiệp: https://kimthanhtran.github.io/xmas-card/**

## Có gì trong thiệp

- **Phong bì** vẽ bằng SVG: viền chỉ vàng, con dấu sáp hình bông tuyết, nhành thông, nơ ruy băng, nền bokeh vàng và tuyết rơi.
- **Chuỗi mở thư** (khoảng 2,4 giây): sáp nứt, nắp lật ra sau, thiệp rút thẳng lên, phong bì trượt xuống, thiệp phóng to ra giữa rồi mờ vào cảnh cây thông.
- **Cảnh cây thông** vẽ bằng canvas 2D: các hạt sáng mọc từ một hạt giống trên nền tuyết, rồi hiện trái tim, dây đèn, quả châu, ngôi sao vàng và các hộp quà. Cảnh lặp lại sau mỗi 17 giây.
- **Nhạc nền** bắt đầu khi người xem chạm mở thiệp (trình duyệt chỉ cho phát nhạc sau một thao tác của người dùng). Có nút bật/tắt ở góc trên bên phải.
- Dùng được trên điện thoại và máy tính. Tôn trọng `prefers-reduced-motion`.

## Đổi lời nhắn

Thêm `?to=Tên` vào cuối link để đổi dòng chữ ở cuối cảnh:

```
https://kimthanhtran.github.io/xmas-card/?to=Lan
```

Không có `?to=` thì hiện lời nhắn mặc định trong `assets/js/main.js`. Thêm `?t=10` để nhảy tới giây thứ 10 của cảnh (dùng khi kiểm tra).

## Cấu trúc thư mục

```
index.html                  khung HTML
assets/
├── css/style.css           toàn bộ giao diện
├── js/main.js              cảnh cây thông (canvas) và hiệu ứng phong bì
└── audio/last-christmas.mp3  nhạc nền
```

Không dùng thư viện hay bước build nào. Chỉ có Google Fonts (Cinzel, Playfair Display) tải từ mạng; không có mạng thì chữ chuyển sang Georgia.

## Chạy trên máy

Cần chạy qua một máy chủ cục bộ (mở thẳng file `index.html` thì một số trình duyệt chặn nhạc và `?t=`):

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Rồi mở http://localhost:8765/.

## Triển khai

GitHub Pages, nhánh `main`, thư mục gốc. Đẩy lên `main` là trang tự cập nhật sau khoảng một phút.

## Lưu ý về nhạc

`assets/audio/last-christmas.mp3` là bản rút gọn của bài *Last Christmas*, thuộc quyền của người sáng tác và hãng thu âm. Repo này công khai nên bạn tự cân nhắc việc giữ file này khi chia sẻ rộng, hoặc thay bằng nhạc bạn có quyền dùng (đổi file và giữ tên, hoặc sửa đường dẫn trong `index.html`).
