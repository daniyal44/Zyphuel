import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve('dist')
const cssDir = path.join(root, 'assets')
const cssFiles = new Map()

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (entry.isFile() && entry.name.endsWith('.css')) cssFiles.set('/assets/' + entry.name, fs.readFileSync(full, 'utf8'))
  }
}

if (fs.existsSync(cssDir)) walk(cssDir)

let htmlCount = 0
let inlined = 0

function walkHtml(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkHtml(full)
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8')
      const before = html
      html = html.replace(/<link\s+[^>]*rel="stylesheet"\s+[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (match, href) => {
        const css = cssFiles.get(href)
        if (!css) return match
        inlined++
        return `<style>${css}
/* Performance reset: keep above-the-fold content visible even if a reveal
   animation has not fired yet, so LCP is never a delayed/hidden element. */
#root,.header,.hero,[data-reveal],.fade-in-up{opacity:1!important;transform:none!important;transition:none!important;will-change:auto!important}</style>`
      })
      if (html !== before) {
        fs.writeFileSync(full, html)
        htmlCount++
      }
    }
  }
}

walkHtml(root)
console.log(`inlined ${inlined} stylesheet links across ${htmlCount} HTML files`)