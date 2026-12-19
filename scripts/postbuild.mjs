// Strips files the Sites uploader refuses (hidden files and source maps)
// from the build output, and prepares a tiny static folder for the API host
// on Freebuff Sites (the real storefront is served by GitHub Pages).
import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

clean(fileURLToPath(new URL('../dist', import.meta.url)))

// deploy.json liệt kê mọi mô-đun Worker, kể cả các đoạn mã tách rời trong assets.
const storeAssets = fileURLToPath(new URL('../dist/store/assets', import.meta.url))
const extraModules = existsSync(storeAssets)
  ? readdirSync(storeAssets)
      .filter((name) => name.endsWith('.js'))
      .map((name) => ({ name: `assets/${name}`, type: 'esm', path: `./dist/store/assets/${name}` }))
  : []
writeFileSync(
  fileURLToPath(new URL('../deploy.json', import.meta.url)),
  JSON.stringify(
    {
      entrypoint: 'index.js',
      compatibilityDate: '2026-09-29',
      modules: [{ name: 'index.js', type: 'esm', path: './dist/store/index.js' }, ...extraModules],
      assetsDirectory: './dist/api-host',
      spa: true,
    },
    null,
    2,
  ) + '\n',
)

const apiHostDir = fileURLToPath(new URL('../dist/api-host', import.meta.url))
mkdirSync(apiHostDir, { recursive: true })
writeFileSync(
  join(apiHostDir, 'index.html'),
  `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>HaLo Toys — Máy chủ đơn hàng</title>
<meta http-equiv="refresh" content="0;url=https://vielow17.github.io/halo-toys/">
</head>
<body>
<p>Máy chủ nhận đơn của HaLo Toys. Trang bán hàng ở <a href="https://vielow17.github.io/halo-toys/">vielow17.github.io/halo-toys</a>.</p>
</body>
</html>
`,
)
