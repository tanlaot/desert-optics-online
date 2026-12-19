# DESERT OPTICS V1.2.2 · Online

Độ giật cố định 150%. Bão cát luôn bật với độ đục bằng 70% so với bão cát ở bản 1.2.1. Tuyến chạy dài 446 m.

Game web 3D dùng một Worker phục vụ cả trang web lẫn kết nối chơi đôi. Đây là gói để bạn tự triển khai. Không cần tài khoản cho người chơi. Không dùng thao tác tải ZIP tĩnh lên Pages vì cách đó không chạy máy chủ phòng.

## Nếu đang dùng điện thoại

1. Tải ZIP vào ứng dụng Tệp, giải nén, mở README.md và TESTS.md. Sau khi game đã lên mạng, cả hai người đều có thể chơi bằng trình duyệt điện thoại. Nên xoay ngang.
2. Lần cài đặt đầu tiên cần môi trường có Node.js và dòng lệnh. Cách dễ nhất là dùng máy tính một lần. Nếu chỉ có điện thoại, có thể dùng trình soạn thảo đám mây có terminal và chức năng tải thư mục lên. Đăng nhập Wrangler từ xa có thể gặp lỗi chuyển hướng về localhost. Nếu vậy hãy làm trên máy tính. Không gửi mã đăng nhập cho người khác.
3. Sau khi triển khai xong có thể tắt máy tính. Cloudflare chạy dịch vụ.

## Cài và kiểm tra

- Cài Node.js 24 LTS từ https://nodejs.org. Giải nén ZIP vào một thư mục riêng. Mở Terminal tại thư mục có package.json và wrangler.toml. Trên Windows có thể mở thư mục, gõ cmd trên thanh địa chỉ rồi Enter.
- Chạy từng dòng sau, chờ mỗi dòng hoàn tất.

```
npm ci
npm run build
npm run dev
```

Mở địa chỉ local Wrangler in ra trong trình duyệt. Thử hai cửa sổ riêng tư hoặc hai trình duyệt trên cùng máy. Nhấn Ctrl+C trong Terminal để dừng. Chế độ local không phải địa chỉ để gửi cho bạn ở xa.

## Tự đưa lên mạng khi bạn đã sẵn sàng

Kiểm tra tên `desert-optics-online` trong wrangler.toml chưa thuộc dự án nào bạn đang dùng. Nếu trùng hãy đổi dòng name thành tên mới duy nhất. Giữ nguyên Worker thử nghiệm desert-online-test. Không gắn binding vào Worker thử nghiệm.

Chỉ chính bạn chạy các lệnh sau nếu muốn xuất bản game trong tài khoản Cloudflare của bạn.

```
npx wrangler login
npx wrangler whoami
npx wrangler deploy
```

Dòng đầu mở trình duyệt để bạn tự cấp quyền. Dòng hai giúp kiểm tra tài khoản. Dòng ba tạo hoặc cập nhật dự án theo tên trong cấu hình. Đọc kỹ thông báo trước khi đồng ý. Nếu Cloudflare yêu cầu nâng cấp trả phí, hãy dừng và kiểm tra hạn mức. Gói dùng SQLite Durable Objects và không cần dịch vụ ghép phòng ngoài. Dung lượng miễn phí có giới hạn, nhất là khi có nhiều trận liên tiếp.

- `public/` là trang đã build cùng hình ảnh, âm thanh và giấy phép. `src/` là mã chỉnh sửa. Sửa src xong cần chạy lại npm run build.
- `worker.js` xử lý WebSocket ở /room/ và lớp Room. `wrangler.toml` khai báo Static Assets, binding ASSETS, binding ROOMS trỏ tới Room và migration SQLite v1. Wrangler áp dụng các mục này cùng lần triển khai, không cần tạo thủ công. Không xóa migration khi cập nhật.
- Trong Workers & Pages mở đúng dự án mới, kiểm tra Bindings có ROOMS. Mở URL HTTPS workers.dev do Wrangler trả về. Nếu Online lỗi hãy kiểm tra đường /room/ tới Worker, kết nối WebSocket không bị chặn và mã máy chủ cùng phiên bản với frontend. Không cần nhập URL máy chủ vào game.

## Chơi

Mở cùng URL trên hai thiết bị, một dùng Wi-Fi và một dùng dữ liệu di động. Máy A chọn Online → Tạo phòng → Sao chép. Gửi riêng mã 6 số cho máy B. Máy B chọn Online, nhập mã rồi nhấn Tham gia. Chọn vai trước khi cả hai nhấn Sẵn sàng. Đợi cả hai máy báo đã kết nối. Không có bot trong phòng. Mỗi vòng thắng được một điểm. Cả hai nhấn Chơi lại để đổi vai. Bấm Esc hoặc P rồi Rời phòng để đóng phòng cho cả hai. Menu online không dừng trận. Mất mạng ngắn thì giữ nguyên tab để nối lại. Tải lại trang sẽ mất khóa phiên.

Không giới hạn thời gian chơi. Kẻ ngoại lai chạy đến cửa A-3 bằng WASD và Shift, hoặc cần cảm ứng và Bứt tốc. Xạ thủ xoay chuột, cuộn để zoom, nhấp để bắn, R để nạp. Điện thoại dùng kéo, chụm, nút Bắn và bộ đếm đạn. Bắn vỡ các mảnh tường, nhắm qua phần trống. Góc xiên có thể chạm thành lỗ. Chơi đơn bằng hai nút vai trên menu chính.

## Tài liệu tham khảo

- https://developers.cloudflare.com/workers/static-assets/binding/
- https://developers.cloudflare.com/durable-objects/best-practices/websockets/
- https://developers.cloudflare.com/durable-objects/platform/pricing/
