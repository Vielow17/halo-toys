// Gửi hoá đơn đơn hàng HaLo Toys về Gmail của shop.
//
// Cách dùng (làm một lần):
// 1. Mở https://script.google.com -> Tạo dự án mới.
// 2. Xoá nội dung mặc định, dán toàn bộ nội dung file này vào, bấm Lưu.
// 3. Bấm Triển khai (Deploy) -> Triển khai mới (New deployment).
//    - Loại: Ứng dụng web (Web app)
//    - Thực thi với tư cách: Tôi (Me)
//    - Ai có quyền truy cập: Bất kỳ ai (Anyone)
// 4. Bấm Triển khai, chấp nhận quyền truy cập Gmail, rồi sao chép URL kết thúc bằng /exec.
// 5. Dán URL đó vào ORDER_EMAIL_ENDPOINT trong src/app/lib/orderEmail.ts.

var RECEIVER = 'halotoys611@gmail.com'

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents)
    var html = String(data.html || '')
    if (!html) return json({ ok: false, error: 'missing html' })
    MailApp.sendEmail({
      to: RECEIVER,
      subject: String(data.subject || 'Don hang moi HaLo Toys'),
      htmlBody: html,
      name: 'HaLo Toys',
      replyTo: String(data.replyTo || RECEIVER),
    })
    return json({ ok: true })
  } catch (err) {
    return json({ ok: false, error: String(err) })
  }
}

function doGet() {
  return json({ ok: true, service: 'halo-toys-orders' })
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
