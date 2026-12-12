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
- `src/worker/index.ts` xử lý `/api/orders` và `/api/newsletter`. Thanh toán là
  demo: thay handler đơn hàng bằng Stripe Checkout (giữ secret trong
  Sites → Secrets) hoặc lưu đơn vào D1.

## Deploy with Freebuff Sites

`deploy.json` trỏ tới output build. Sau `bun run build`, deploy bằng tool
`sites_deploy` từ thư mục này.
