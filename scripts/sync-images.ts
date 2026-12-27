// Chuyển ảnh sản phẩm từ D:\HaLo Toy\SOCIAL sang JPEG <=1200px trong public/images.
// File tên "main" trong mỗi thư mục thành <prefix>-main.jpg (ảnh hiển thị chính).
// Các ảnh còn lại thành <prefix>-1.jpg, <prefix>-2.jpg, ...
// Dùng PowerShell System.Drawing vì máy chỉ có Bun, không có ImageMagick.
import { $ } from 'bun'
import { readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs'

const SOCIAL = 'D:/HaLo Toy/SOCIAL'
const DEST = 'public/images'

type Job = { dir: string; prefix: string; numbered?: (i: number) => string }
const jobs: Job[] = [
  { dir: 'CAR/F1/V - 001', prefix: 'f1-001' },
  { dir: 'CAR/F1/V - 002', prefix: 'f1-002' },
  { dir: 'CAR/F1/V - 003', prefix: 'f1-003' },
  { dir: 'CAR/SC - V001', prefix: 'sc-001' },
  { dir: 'CAR/SC - V002', prefix: 'sc-002' },
  { dir: 'CAR/SC - V003', prefix: 'sc-003' },
  { dir: 'CAR/MSC - 001', prefix: 'msc-001' },
  { dir: 'CAR/CA- 001', prefix: 'ca-001' },
  { dir: 'CAR/CA-002', prefix: 'ca-002' },
  { dir: 'CAR/CA - 003', prefix: 'ca-003' },
  { dir: 'CAR/CA-004', prefix: 'ca-004' },
  { dir: 'CAR/CA-005', prefix: 'ca-005' },
  { dir: 'DECOR/Chistmas/CM-001', prefix: 'cm-001' },
  { dir: 'DECOR/UP!/UP - 001', prefix: 'up-001' },
  { dir: 'DECOR/UP!/UP - 002', prefix: 'up-002' },
  { dir: 'DECOR/FL/FL - H001', prefix: 'fl-001' },
  { dir: 'DECOR/mavel/MT - 001', prefix: 'mv-001' },
  { dir: 'DECOR/Jurassic Park/JT - KL 001', prefix: 'jt-001' },
  { dir: 'DECOR/Shrek/SK-001', prefix: 'sk-001' },
  { dir: 'DECOR/eiffel/P-001', prefix: 'p-001' },
  { dir: 'SPORT/MESSI 1/Messi S001', prefix: 'messi-001' },
  { dir: 'SPORT/CR7', prefix: 'cr7-s001' },
  { dir: 'SPORT/mess - V002', prefix: 'messi-s002' },
  { dir: 'SPORT/XD-001', prefix: 'xd-001' },
]

const natural = (a: string, b: string) => a.localeCompare(b, 'vi', { numeric: true })
const isMain = (f: string) => f.replace(/\.[^.]+$/, '').toLowerCase() === 'main'

const ps: string[] = [
  'Add-Type -AssemblyName System.Drawing',
  '$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }',
  '$p = New-Object System.Drawing.Imaging.EncoderParameters 1',
  '$p.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]82)',
]

let count = 0
for (const job of jobs) {
  const src = `${SOCIAL}/${job.dir}`
  const files = readdirSync(src)
    .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
    .sort(natural)
  if (!files.length) {
    console.log(`BỎ QUA ${job.dir}: không có ảnh`)
    continue
  }
  const mains = job.numbered ? [] : files.filter(isMain)
  const rest = job.numbered ? files : files.filter((f) => !isMain(f))
  const targets: { file: string; out: string }[] = [
    ...mains.map((file) => ({ file, out: `${job.prefix}-main.jpg` })),
    ...rest.map((file, i) => ({
      file,
      out: job.numbered ? `${job.numbered(i + 1)}.jpg` : `${job.prefix}-${i + 1}.jpg`,
    })),
  ]
  for (const t of targets) {
    ps.push(
      `$img = [System.Drawing.Image]::FromFile("${src}/${t.file}")`,
      // Dùng số thực, nếu chia số nguyên thì ảnh lớn sẽ ra 0 px.
      `$w = $img.Width; $h = $img.Height; $s = [Math]::Min(1.0, 1200.0 / [double][Math]::Max($w, $h))`,
      `$nw = [Math]::Max(1, [int]($w * $s)); $nh = [Math]::Max(1, [int]($h * $s))`,
      `$bmp = New-Object System.Drawing.Bitmap($nw, $nh)`,
      `$g = [System.Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic`,
      `$g.DrawImage($img, 0, 0, $bmp.Width, $bmp.Height)`,
      `$bmp.Save("${process.cwd().replace(/\\/g, '/')}/${DEST}/${t.out}", $enc, $p)`,
      `$g.Dispose(); $bmp.Dispose(); $img.Dispose()`,
    )
    count++
  }
  // Xoá ảnh cũ vượt quá số ảnh nguồn.
  const keep = new Set(targets.map((t) => t.out))
  for (const old of readdirSync(DEST)) {
    const match = old.startsWith(`${job.prefix}-`) && old.endsWith('.jpg')
    if (match && !keep.has(old)) {
      rmSync(`${DEST}/${old}`)
      console.log(`XOÁ ${DEST}/${old}`)
    }
  }
  console.log(`${job.dir}: main=${mains.length ? 'có' : 'không'} · ${targets.map((t) => t.out).join(', ')}`)
}

// BOM ở đầu file: PowerShell 5.1 cần BOM để đọc đúng tên file tiếng Việt.
writeFileSync('C:/tmp/sync-images.ps1', '\uFEFF' + ps.join('\n'), 'utf8')
await $`powershell.exe -NoProfile -ExecutionPolicy Bypass -File C:/tmp/sync-images.ps1`
console.log(`Đã tạo ${count} ảnh.`)
