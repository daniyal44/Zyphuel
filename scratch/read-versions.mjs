// Reads versionName / versionCode / package from the shipped APK's binary AndroidManifest.xml,
// and MARKETING_VERSION / CURRENT_PROJECT_VERSION from the shipped IPA's Info.plist.
import fs from 'node:fs'
import zlib from 'node:zlib'

function readZipEntry(buf, wanted) {
  // Locate End of Central Directory
  let eocd = -1
  for (let i = buf.length - 22; i >= 0 && i > buf.length - 66000; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break }
  }
  if (eocd < 0) throw new Error('EOCD not found')
  const count = buf.readUInt16LE(eocd + 10)
  let off = buf.readUInt32LE(eocd + 16)

  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) throw new Error('bad central dir')
    const method = buf.readUInt16LE(off + 10)
    const compSize = buf.readUInt32LE(off + 20)
    const nameLen = buf.readUInt16LE(off + 28)
    const extraLen = buf.readUInt16LE(off + 30)
    const commentLen = buf.readUInt16LE(off + 32)
    const localOff = buf.readUInt32LE(off + 42)
    const name = buf.toString('utf8', off + 46, off + 46 + nameLen)

    if (name === wanted) {
      const lNameLen = buf.readUInt16LE(localOff + 26)
      const lExtraLen = buf.readUInt16LE(localOff + 28)
      const dataStart = localOff + 30 + lNameLen + lExtraLen
      const raw = buf.subarray(dataStart, dataStart + compSize)
      return method === 0 ? raw : zlib.inflateRawSync(raw)
    }
    off += 46 + nameLen + extraLen + commentLen
  }
  throw new Error(`${wanted} not found in zip`)
}

// ---- AXML parsing (just enough to read manifest attributes) ----
function parseAxml(buf) {
  const RES_VERSION_CODE = 0x0101021b
  const RES_VERSION_NAME = 0x0101021c
  const RES_STRING_POOL = 0x0001
  const RES_XML_START_ELEMENT = 0x0102

  let strings = []
  let p = 8 // skip file header
  const out = {}

  while (p < buf.length) {
    const type = buf.readUInt16LE(p)
    const headerSize = buf.readUInt16LE(p + 2)
    const size = buf.readUInt32LE(p + 4)
    if (size <= 0 || p + size > buf.length) break

    if (type === RES_STRING_POOL) {
      const stringCount = buf.readUInt32LE(p + 8)
      const flags = buf.readUInt32LE(p + 16)
      const stringsStart = buf.readUInt32LE(p + 20)
      const isUtf8 = (flags & (1 << 8)) !== 0
      const offsets = []
      for (let i = 0; i < stringCount; i++) offsets.push(buf.readUInt32LE(p + headerSize + i * 4))
      strings = offsets.map((o) => {
        const base = p + stringsStart + o
        if (isUtf8) {
          let q = base
          // utf16 length (varint) then utf8 byte length (varint)
          const readLen8 = () => { let len = buf[q++]; if (len & 0x80) len = ((len & 0x7f) << 8) | buf[q++]; return len }
          readLen8()
          const byteLen = readLen8()
          return buf.toString('utf8', q, q + byteLen)
        }
        let q = base
        let len = buf.readUInt16LE(q); q += 2
        if (len & 0x8000) { len = ((len & 0x7fff) << 16) | buf.readUInt16LE(q); q += 2 }
        return buf.toString('utf16le', q, q + len * 2)
      })
    } else if (type === RES_XML_START_ELEMENT) {
      const attrStart = buf.readUInt16LE(p + 24)
      const attrSize = buf.readUInt16LE(p + 26)
      const attrCount = buf.readUInt16LE(p + 28)
      for (let i = 0; i < attrCount; i++) {
        const a = p + headerSize + attrStart + i * attrSize
        const nameIdx = buf.readUInt32LE(a + 4)
        const rawValue = buf.readInt32LE(a + 8)
        const dataType = buf[a + 15]
        const data = buf.readUInt32LE(a + 16)
        const attrName = strings[nameIdx]
        let value
        if (rawValue >= 0) value = strings[rawValue]
        else if (dataType === 0x10) value = String(data) // int dec
        else if (dataType === 0x11) value = '0x' + data.toString(16) // int hex
        else if (dataType === 0x03) value = strings[data] // string
        else value = String(data)

        if (attrName === 'versionName') out.versionName = value
        if (attrName === 'versionCode') out.versionCode = value
        if (attrName === 'compileSdkVersion') out.compileSdk = value
        if (attrName === 'minSdkVersion') out.minSdk = value
        if (attrName === 'targetSdkVersion') out.targetSdk = value
        if (attrName === 'package' && !out.package) out.package = value
        // fallback by resource id
        const resId = buf.readUInt32LE(a)
        if (resId === RES_VERSION_NAME && out.versionName == null) out.versionName = value
        if (resId === RES_VERSION_CODE && out.versionCode == null) out.versionCode = value
      }
    }
    p += size
  }
  return out
}

// ---- APK ----
const apk = fs.readFileSync('public/APK/Zyphuel.apk')
const manifest = readZipEntry(apk, 'AndroidManifest.xml')
const info = parseAxml(manifest)
console.log('APK bytes:', apk.length)
console.log('APK versionName:', info.versionName)
console.log('APK versionCode:', info.versionCode)
console.log('APK package:', info.package)
console.log('APK minSdk:', info.minSdk, '| targetSdk:', info.targetSdk, '| compileSdk:', info.compileSdk)

// ---- IPA ----
const ipa = fs.readFileSync('public/IOS/Zyphuel.ipa')
const plistBuf = readZipEntry(ipa, (() => {
  // discover the Info.plist path inside Payload/*.app/
  let eocd = -1
  for (let i = ipa.length - 22; i >= 0 && i > ipa.length - 66000; i--) {
    if (ipa.readUInt32LE(i) === 0x06054b50) { eocd = i; break }
  }
  const count = ipa.readUInt16LE(eocd + 10)
  let off = ipa.readUInt32LE(eocd + 16)
  let found = null
  for (let n = 0; n < count; n++) {
    const nameLen = ipa.readUInt16LE(off + 28)
    const extraLen = ipa.readUInt16LE(off + 30)
    const commentLen = ipa.readUInt16LE(off + 32)
    const name = ipa.toString('utf8', off + 46, off + 46 + nameLen)
    if (name.endsWith('.app/Info.plist')) { found = name; break }
    off += 46 + nameLen + extraLen + commentLen
  }
  return found
})())
const plist = plistBuf.toString('utf8')
const grab = (k) => {
  const m = plist.match(new RegExp(`<key>${k}</key>\\s*<(?:string|integer)>([^<]+)</(?:string|integer)>`))
  return m ? m[1] : null
}
console.log('IPA bytes:', ipa.length)
console.log('IPA CFBundleShortVersionString:', grab('CFBundleShortVersionString'))
console.log('IPA CFBundleVersion:', grab('CFBundleVersion'))
console.log('IPA MinimumOSVersion:', grab('MinimumOSVersion'))
console.log('IPA CFBundleIdentifier:', grab('CFBundleIdentifier'))
