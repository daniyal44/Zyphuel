// Build-time NAP consistency guard.
// Verifies that every emitted PostalAddress in every prerendered HTML file
// exactly matches the single source of truth: POSTAL_ADDRESS from companyInfo.js.
// Run as part of the CI build: after `node prerender.js` and before IndexNow.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')

// Fail loud if dist is missing (run after build, not before)
if (!fs.existsSync(distDir)) {
  console.error('❌ NAP-CHECK: dist/ directory not found. Run vite build + prerender first.')
  process.exit(1)
}

// Load the canonical source of truth directly from the ESM module.
const companyInfoUrl = new URL('../src/data/companyInfo.js', import.meta.url)
const { POSTAL_ADDRESS } = await import(companyInfoUrl.href)
// POSTAL_ADDRESS has shape: { '@type': 'PostalAddress', streetAddress, addressLocality, addressRegion, postalCode, addressCountry }

function walkDir (dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) results.push(...walkDir(full))
    else if (entry.isFile() && entry.name.endsWith('.html')) results.push(full)
  }
  return results
}

const htmlFiles = walkDir(distDir).filter(f => {
  const rel = path.relative(distDir, f)
  return !rel.startsWith('assets/') && !rel.startsWith('frames/') && !rel.startsWith('video/') && !rel.startsWith('APK/') && !rel.startsWith('images/')
})

const fields = ['streetAddress', 'addressLocality', 'addressRegion', 'postalCode', 'addressCountry']

let totalOk = 0
let totalFail = 0
const failDetail = []

for (const htmlPath of htmlFiles) {
  const html = fs.readFileSync(htmlPath, 'utf8')
  const rel = path.relative(distDir, htmlPath)
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  for (const [, jsonld] of blocks) {
    try {
      const data = JSON.parse(jsonld)
      const walk = (node) => {
        if (!node || typeof node !== 'object') return
        if (node['@type'] === 'PostalAddress') {
          let ok = true
          for (const f of fields) {
            if (node[f] !== POSTAL_ADDRESS[f]) {
              ok = false
              totalFail++
              failDetail.push(`${rel}: ${f} = "${node[f]}", expected "${POSTAL_ADDRESS[f]}"`)
            }
          }
          if (ok) totalOk++
          return
        }
        if (Array.isArray(node)) node.forEach(walk)
        else for (const k of Object.keys(node)) walk(node[k])
      }
      walk(data)
    } catch {
      // invalid JSON-LD — not this guard's job
    }
  }
}

console.log(`\nNAP consistency check: ${totalOk} PostalAddress nodes fully match, ${totalFail} field mismatches, ${htmlFiles.length} HTML files scanned`)
for (const line of failDetail.slice(0, 20)) console.error(`  ❌ ${line}`)
if (failDetail.length > 20) console.error(`  ❌ … and ${failDetail.length - 20} more`)

if (totalOk === 0 && totalFail === 0) {
  console.error('❌ NAP-CHECK: no PostalAddress nodes found in dist/ — was prerender.js run?')
  process.exit(1)
}
if (totalFail > 0) {
  console.error(`\n❌ NAP consistency check FAILED: ${totalFail} field(s) differ from companyInfo.js`)
  console.error('Fix: spread POSTAL_ADDRESS instead of literals, or update index.html static copy.')
  process.exit(1)
}
console.log('✅ NAP consistency check PASSED: every emitted PostalAddress matches companyInfo.js')
process.exit(0)
