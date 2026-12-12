// Chuyển ảnh sản phẩm từ D:\HaLo Toy\SOCIAL sang JPEG <=1200px trong public/images.
// Dùng PowerShell System.Drawing vì máy chỉ có Bun, không có ImageMagick.
import { $ } from 'bun'
import { readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs'

const SOCIAL = 'D:/HaLo Toy/SOCIAL'
const DEST = 'public/images'

type Job = { dir: string; prefix: string; files?: string[] }
const jobs: Job[] = [
  { dir: 'CAR/F1/V - 003', prefix: 'f1-003' },
  { dir: 'CAR/F1/V - 002', prefix: 'f1-002' },
  { dir: 'SPORT/CR7', prefix: 'cr7-s001' },
  { dir: 'SPORT/mess - V002', prefix: 'messi-s002' },
]

const natural = (a: string, b: string) => a.localeCompare(b, 'vi', { numeric: true })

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
  files.forEach((file, i) => {
    const out = `${DEST}/${job.prefix}-${i + 1}.jpg`
    ps.push(
      `$img = [System.Drawing.Image]::FromFile("${src}/${file}")`,
      `$w = $img.Width; $h = $img.Height; $s = [Math]::Min(1, 1200 / [Math]::Max($w, $h))`,
      `$bmp = New-Object System.Drawing.Bitmap([int]($w * $s)), ([int]($h * $s))`,
      `$g = [System.Drawing.Graphics]::FromImage($bmp); $g.InterpolationMode = "HighQualityBicubic"`,
      `$g.DrawImage($img, 0, 0, $bmp.Width, $bmp.Height)`,
      `$bmp.Save("${process.cwd().replace(/\\/g, '/')}/${out}", $enc, $p)`,
      `$g.Dispose(); $bmp.Dispose(); $img.Dispose()`,
    )
    count++
  })
  // Xoá ảnh cũ vượt quá số ảnh nguồn.
  for (let i = files.length + 1; i <= files.length + 10; i++) {
    const stale = `${DEST}/${job.prefix}-${i}.jpg`
    if (existsSync(stale)) {
      rmSync(stale)
      console.log(`XOÁ ${stale}`)
    }
  }
  console.log(`${job.dir}: ${files.length} ảnh -> ${job.prefix}-1..${files.length}`)
}

writeFileSync('C:/tmp/sync-images.ps1', ps.join('\n'), 'utf8')
await $`powershell.exe -NoProfile -ExecutionPolicy Bypass -File C:/tmp/sync-images.ps1`
console.log(`Đã tạo ${count} ảnh.`)
