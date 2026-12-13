# Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)

## Mô tả
Ứng dụng hiển thị đồng hồ điện tử thời gian thực theo định dạng `hh:mm:ss` bằng bộ ảnh chữ số `00.gif`–`09.gif` và dấu hai chấm `haicham.gif` trên khung nền đen `#000000`, tự động cập nhật mỗi giây qua `setInterval` kèm lời chào theo thời gian hệ thống.

## Cấu trúc thư mục
- `index.html`: Trang chính hiển thị khung đồng hồ số và khu vực lời chào.
- `css/style.css`: Định dạng khung đồng hồ, biến màu `:root`, kiểu chữ và thiết kế đáp ứng (`@media`).
- `js/script.js`: Tách chữ số hàng chục (`Math.floor(n / 10)`) và hàng đơn vị (`n % 10`), cập nhật lời chào theo giờ và chạy `setInterval(capNhat, 1000)`.
- `images/`: Bộ ảnh chữ số `00.gif`–`09.gif` và `haicham.gif`.

## Cách sử dụng
1. Mở `index.html` trên trình duyệt hoặc chạy qua Live Server trong VS Code.
2. Quan sát đồng hồ tự cập nhật giờ, phút, giây theo thời gian thực và lời chào tương ứng theo khung giờ.

## Tác giả
- **Sinh viên:** Trần Thị Quỳnh
- **Kho lưu trữ:** `cse122-2551261076` (`ex13`)
