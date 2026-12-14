#!/usr/bin/env node
import fs from 'node:fs'
import zlib from 'node:zlib'

function readZipEntry(buf, wanted) {
  let eocd = -1
  for (let i = buf.length - 22; i >= 0 && i > buf.length - 66000; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break }
  }
  if (eocd < 0) throw new Error('EOCD not found')
  const count = buf.readUInt16LE(eocd + 10)
  let off = buf.readUInt32LE(eocd + 16)
  for (let n = 0; n < count; n++) {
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
  throw new Error(wanted + ' not found')
}

function zipNames(buf) {
  let eocd = -1
  for (let i = buf.length - 22; i >= 0 && i > buf.length - 66000; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break }
  }
  const count = buf.readUInt16LE(eocd + 10)
  let off = buf.readUInt32LE(eocd + 16)
  const names = []
  for (let n = 0; n < count; n++) {
    const nameLen = buf.readUInt16LE(off + 28)
    const extraLen = buf.readUInt16LE(off + 30)
    const commentLen = buf.readUInt16LE(off + 32)
    names.push(buf.toString('utf8', off + 46, off + 46 + nameLen))
    off += 46 + nameLen + extraLen + commentLen
  }
  return names
}

function parseAxml(buf, out) {
  const RES_STRING_POOL = 0x0001
  const RES_XML_START_ELEMENT = 0x0102
  let strings = []
  let p = 8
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
          const rl = () => { let len = buf[q++]; if (len & 0x80) len = ((len & 0x7f) << 8) | buf[q++]; return len }
          rl()
          const byteLen = rl()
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
        let value
        if (rawValue >= 0) value = strings[rawValue]
        else if (dataType === 0x10) value = String(data)
        else if (dataType === 0x11) value = '0x' + data.toString(16)
        else if (dataType === 0x03) value = strings[data]
        else value = String(data)
        const attrName = strings[nameIdx]
        if (attrName === 'versionName' && out.versionName == null) out.versionName = value
        if (attrName === 'versionCode' && out.versionCode == null) out.versionCode = value
        if (attrName === 'compileSdkVersion' && out.compileSdk == null) out.compileSdk = value
        if (attrName === 'minSdkVersion' && out.minSdk == null) out.minSdk = value
        if (attrName === 'targetSdkVersion' && out.targetSdk == null) out.targetSdk = value
        if (attrName === 'package' && out.package == null) out.package = value
      }
    }
    p += size
  }
  return out
}

const apk = fs.readFileSync('public/APK/Zyphuel.apk')
const info = parseAxml(readZipEntry(apk, 'AndroidManifest.xml'), {})
console.log('=== ANDROID APK ===')
console.log('bytes        :', apk.length)
console.log('versionName  :', info.versionName)
console.log('versionCode  :', info.versionCode)
console.log('package      :', info.package)
console.log('minSdk       :', info.minSdk)
console.log('targetSdk    :', info.targetSdk)
console.log('compileSdk   :', info.compileSdk)

const ipa = fs.readFileSync('public/IOS/Zyphuel.ipa')
const names = zipNames(ipa)
const plistName = names.find((n) => n.endsWith('.app/Info.plist'))
const plist = readZipEntry(ipa, plistName).toString('utf8')
const grab = (k) => {
  const m = plist.match(new RegExp('<key>' + k + '</key>\\s*<[^>]+>([^<]+)<'))
  return m ? m[1] : null
}
console.log('\n=== IOS IPA ===')
console.log('bytes              :', ipa.length)
console.log('Info.plist entry   :', plistName)
console.log('ShortVersionString :', grab('CFBundleShortVersionString'))
console.log('CFBundleVersion    :', grab('CFBundleVersion'))
console.log('MinimumOSVersion   :', grab('MinimumOSVersion'))
console.log('BundleIdentifier   :', grab('CFBundleIdentifier'))
