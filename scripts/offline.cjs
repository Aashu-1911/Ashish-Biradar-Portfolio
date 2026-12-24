const fs = require('node:fs')
process.chdir('dist')
const files = fs.readdirSync('assets')
const file = (ext) => 'assets/' + files.find((f) => f.endsWith(ext))
const url = (name, mime) =>
  'data:' + mime + ';base64,' + fs.readFileSync(name).toString('base64')
let js = fs.readFileSync(file('js'), 'utf8')
for (const [img, ext, mime] of [
  ['ashish', 'webp', 'image/webp'],
  ['divine-aura', 'webp', 'image/webp'],
  ['veer-furniture', 'jpg', 'image/jpeg'],
]) {
  const path = 'images/' + img + '.' + ext
  js = js.replaceAll('./' + path, () => url(path, mime))
}
const css = fs
  .readFileSync(file('css'), 'utf8')
  .replace(/\.\/inter-[\w-]+\.woff2/g, () => url(file('woff2'), 'font/woff2'))
const html = fs
  .readFileSync('index.html', 'utf8')
  .replace('./ab.svg', url('ab.svg', 'image/svg+xml'))
  .replace(/<script type="module".*<\/script>/, '')
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + css + '</style>')
  .replace('</body>', () => '<script type="module">' + js + '</script></body>')
fs.writeFileSync('../Preview.html', html)
