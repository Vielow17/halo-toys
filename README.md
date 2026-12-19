# HaLo Toys

Cửa hàng đồ chơi lắp ghép (chủ yếu LEGO): trang chủ, danh mục có bộ lọc và sắp
xếp, trang sản phẩm, giỏ hàng trượt với thanh tiến trình miễn phí giao hàng, và
trang thanh toán demo. Giỏ hàng được lưu trong trình duyệt.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/client (assets) + dist/store/index.js (Worker)
```

## Make it yours

- `src/data/products.ts` là danh mục: sản phẩm, danh mục, giá (VND) và nội dung.
  Ảnh nằm trong `public/images`, logo là `public/logo.webp`.
- `src/app/pages/*` là các trang; `src/app/components/*` là các thành phần
  (nav, giỏ hàng, thẻ sản phẩm, footer).
- `src/styles.css` chứa token: nền trắng, chữ gần đen, đỏ HaLo làm điểm nhấn,
  Inter cho toàn bộ chữ.
- `src/worker/index.ts` xử lý `/api/orders`, `/api/agentmail/webhook` và
  `/api/newsletter`. Hoá đơn đơn hàng được gửi qua Resend khi có
  `RESEND_API_KEY`; nếu chưa cấu hình, thanh toán vẫn chạy ở chế độ demo.

## Resend (email đơn hàng)

Mỗi khi khách gửi đơn thành công, Worker gửi ngay nội dung hoá đơn dưới dạng văn
bản thuần qua Resend tới `halotoys611@gmail.com`.

1. Tạo API key tại https://resend.com/api-keys và sao chép `.dev.vars.example`
   thành `.dev.vars` (tệp này đã được bỏ qua bởi Git).
2. Điền `RESEND_API_KEY` vào `.dev.vars`. Khi triển khai, đặt cùng tên khóa
   trong Sites → Secrets hoặc bằng `wrangler secret put RESEND_API_KEY`.
3. Tùy chọn: đặt `RESEND_FROM` là địa chỉ gửi đã xác minh trên Resend. Nếu bỏ
   trống, Worker dùng `HaLo Toys <onboarding@resend.dev>`; địa chỉ này chỉ gửi
   được tới email chủ tài khoản Resend.

Phần AgentMail (`/api/agentmail/webhook`, cần `AGENTMAIL_API_KEY` và
`AGENTMAIL_WEBHOOK_SECRET`) chỉ còn dùng để tự trả lời khi khách phản hồi email
đơn hàng và không bắt buộc để gửi hoá đơn.

Trang tĩnh trên GitHub Pages không tự gửi mail được, nên lúc build nó được nối
tới Worker trên Freebuff Sites bằng `VITE_ORDER_API_URL` (xem
`.github/workflows/pages.yml`). Worker chỉ cho phép tên miền
`https://vielow17.github.io` gọi API. Khi chạy local (`bun run dev`), trang gọi
Worker cùng máy qua đường dẫn `/api/orders`.

## Deploy with Freebuff Sites

`deploy.json` trỏ tới output build. Sau `bun run build`, deploy bằng tool
`sites_deploy` từ thư mục này.
