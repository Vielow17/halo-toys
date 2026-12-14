// Ghép đường dẫn ảnh với base của trang.
// Base là "/" khi chạy ở tên miền gốc, là "/halo-toys/" khi đưa lên GitHub Pages.
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
