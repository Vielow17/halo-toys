// Đọc bảng giá Excel và in ra dòng sản phẩm: STT | DANH MỤC | TÊN | GIÁ CK
import { $ } from 'bun'
import { copyFileSync, readFileSync, rmSync, mkdirSync } from 'node:fs'

const XLSX = 'D:/HaLo Toy/báo giá.xlsx'
const OUT = 'C:/tmp/xl3'

rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
const ZIP = `${OUT}.zip`
copyFileSync(XLSX, ZIP)
await $`powershell.exe -NoProfile -Command "Expand-Archive -LiteralPath '${ZIP}' -DestinationPath '${OUT}' -Force"`.quiet()

function decode(s: string) {
  return s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
}

const shared = [...readFileSync(`${OUT}/xl/sharedStrings.xml`, 'utf8').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
  decode([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join('')),
)

const sheet = readFileSync(`${OUT}/xl/worksheets/sheet1.xml`, 'utf8')
for (const row of sheet.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
  const cells: Record<string, string> = {}
  for (const c of row[1].matchAll(/<c r="([A-Z]+)\d+"([^>]*)>([\s\S]*?)<\/c>/g)) {
    const isShared = /t="s"/.test(c[2])
    const v = c[3].match(/<v>([\s\S]*?)<\/v>/)?.[1]
    if (v === undefined) continue
    cells[c[1]] = isShared ? (shared[Number(v)] ?? '') : v
  }
  const line = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'].map((k) => cells[k] ?? '').join(' | ')
  if (line.trim() !== '| | | | | | | | | | |'.trim()) console.log(line)
}
