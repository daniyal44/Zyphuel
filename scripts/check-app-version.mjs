/**
 * Zyphuel — app version drift guard.
 *
 * The mobile app version lives in exactly one place: src/data/appVersion.js
 * (APP_VERSION / BUILD_NUMBER), mirrored by package.json. This script fails if
 * any other file that is displayed to visitors still mentions an older version
 * or build number.
 *
 * Historical releases are intentionally allowed in two places only:
 *   - src/data/appVersion.js  (the CHANGELOG, by definition)
 *   - docs/                   (past-release changelog tables, by design)
 * Everything under src/ and public/ is treated as current-facing content.
 *
 * Run: npm run check:version
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const read = (p) => fs.readFileSync(path.join(root, p), 'utf8')

const appVersionSrc = read('src/data/appVersion.js')
const APP_VERSION = appVersionSrc.match(/export const APP_VERSION = '([^']+)'/)?.[1]
const BUILD_NUMBER = appVersionSrc.match(/export const BUILD_NUMBER = '([^']+)'/)?.[1]
const PKG_VERSION = JSON.parse(read('package.json')).version

const errors = []
const warnings = []

if (!APP_VERSION) errors.push('APP_VERSION not found in src/data/appVersion.js')
if (!BUILD_NUMBER) errors.push('BUILD_NUMBER not found in src/data/appVersion.js')
if (PKG_VERSION !== APP_VERSION) {
    errors.push(`package.json version "${PKG_VERSION}" != appVersion APP_VERSION "${APP_VERSION}"`)
}

if (APP_VERSION && BUILD_NUMBER) {
    const versionPatterns = [
        /v\d+\.\d+\.\d+\.\d+\.\d+\.\d+/g,
        /\bversion\s*(?:number|code)?\s*[:# ]?\d+\.\d+\.\d+\.\d+\.\d+\.\d+/gi,
        /\bAPK\s*(?:v)?\d+\.\d+\.\d+\.\d+\.\d+\.\d+/gi,
        /\bapp\s+version\b\s*(?::|is)?\s*\d+\.\d+\.\d+\.\d+\.\d+\.\d+/gi,
    ]
    const staleBuildRe = /\b2604\d{5}\b/g
    const versionOf = (s) => s.match(/\d+(?:\.\d+){5}/)?.[0]

    const allowed = new Set(['src/data/appVersion.js'])
    const extensions = new Set(['.js', '.jsx', '.mjs', '.json', '.txt', '.xml', '.html', '.css', '.ts', '.tsx'])

    const scanFile = (rel) => {
        if (allowed.has(rel)) return
        const lines = read(rel).split('\n')
        lines.forEach((line, i) => {
            const lineNo = i + 1
            for (const re of versionPatterns) {
                for (const m of line.matchAll(re)) {
                    const v = versionOf(m[0])
                    if (v && v !== APP_VERSION) {
                        errors.push(`${rel}:${lineNo} old version ${v} (current ${APP_VERSION})`)
                    }
                }
            }
            for (const m of line.matchAll(staleBuildRe)) {
                if (m[0] !== BUILD_NUMBER) {
                    errors.push(`${rel}:${lineNo} old build ${m[0]} (current ${BUILD_NUMBER})`)
                }
            }
        })
    }

    const walk = (dir) => {
        for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
            const full = path.join(dir, entry.name)
            if (entry.isDirectory()) {
                if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'dist-ssr') continue
                walk(full)
            } else if (extensions.has(path.extname(entry.name).toLowerCase())) {
                scanFile(full.replaceAll('\\', '/'))
            }
        }
    }

    walk('src')
    walk('public')
    if (fs.existsSync(path.join(root, 'index.html'))) scanFile('index.html')

    // Current-facing knowledge files must mention the live version.
    for (const file of ['public/llms.txt', 'public/llms-full.txt', 'public/feed.xml']) {
        if (!fs.existsSync(path.join(root, file))) {
            warnings.push(`missing ${file}`)
            continue
        }
        if (!read(file).includes(APP_VERSION)) {
            errors.push(`${file} does not mention the current version ${APP_VERSION}`)
        }
    }
}

if (warnings.length) {
    for (const w of warnings) console.log(`[WARN] ${w}`)
}

if (errors.length) {
    console.error(`[FAIL] App version drift detected (current: ${APP_VERSION || 'unknown'}/${BUILD_NUMBER || 'unknown'}):`)
    for (const e of new Set(errors)) console.error(`  - ${e}`)
    process.exit(1)
}

console.log(`[OK] App version ${APP_VERSION} (build ${BUILD_NUMBER}) is current across all visitor-facing content.`)
