# Báo cáo kiểm thử V1.2

## Đã chạy local

- Wrangler dev với Workers Static Assets và Room SQLite mô phỏng. Hai phiên Chromium độc lập 720×420 và 390×780 tạo và nhập mã 6 số, chọn vai, cùng sẵn sàng và vào trận. WebSocket thứ ba bị từ chối. Mã chưa mở trả thông báo không tìm thấy phòng.
- Thử ngắt socket, giữ tab rồi nối lại. Đã bổ sung đóng đầu kết nối phía máy chủ sau khi phát hiện phiên cũ bị treo. Lần thử lại thành công. Wrangler vẫn có thể ghi Network connection lost khi ép ngắt.
- Mô phỏng các gói vị trí đến cửa trong hai trình duyệt. Kết quả hiển thị thắng 1–0 và thua 0–1, chơi lại đổi vai, rời phòng đóng phiên bên kia.
- Kiểm thử giao thức riêng bằng hai WebSocket. Sự kiện vỡ mảnh được chuyển tiếp và phục hồi sau kết nối lại. Hai sự kiện trúng thân cho thể lực 44 rồi 0 và điểm 1–0. Đây là kiểm thử bằng dữ liệu giả lập, chưa phải hai người chơi trọn trận thực.
- Chơi đơn trên Chromium 900×506 với di chuyển, bứt tốc, Pointer Lock, bắn, tạm dừng. Kiểm tra mã đã bỏ mốc 45 giây. Kiểm thử cảnh với một phát phá mảnh tường ở độ sâu 44,79 và phát sau qua lỗ chạm cát ở 49,03. Lượt thử sát mép trước đó chạm mảnh liền kề. Chơi lại dựng lại tường. Tỉ lệ bán trục ngang/dọc của viên năng lượng là 29/65.

## Phạm vi và giới hạn

Chưa triển khai lên Cloudflare, chưa thử qua hai mạng Internet hoặc trên điện thoại thật, chưa đo tải đồng thời hoặc chi phí thực tế. Chưa kiểm thử chờ đủ thời hạn dọn phòng. Phòng không hoạt động được dọn bằng alarm, khoảng 10 phút khi đủ hai kết nối và khoảng một phút sau mất kết nối. Mã phòng là lời mời riêng, không phải xác thực tài khoản.

Máy chủ điều phối phòng, vai, lượt, kết quả, thể lực và điểm. Vị trí và va chạm arcade do trình duyệt tính và báo về, có kiểm tra cơ bản. Phù hợp chơi với bạn bè, chưa có chống gian lận đầy đủ. Hiệu ứng bụi mô phỏng cục bộ nên không giống nhau từng hạt. Độ trễ hoặc tab nền có thể làm chuyển động lệch tạm thời. Kết nối lại áp dụng trong tab hiện tại. Chỉ cài đặt local, không thay đổi tài nguyên thật.
