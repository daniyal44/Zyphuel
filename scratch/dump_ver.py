import zipfile, re, struct, sys

def axml_info(data):
    out = {}
    # String pool + start-element parsing
    p = 8
    strings = []
    while p + 8 <= len(data):
        t = struct.unpack_from('<H', data, p)[0]
        hs = struct.unpack_from('<H', data, p + 2)[0]
        size = struct.unpack_from('<I', data, p + 4)[0]
        if size <= 0 or p + size > len(data):
            break
        if t == 0x0001:  # string pool
            count = struct.unpack_from('<I', data, p + 8)[0]
            flags = struct.unpack_from('<I', data, p + 16)[0]
            sstart = struct.unpack_from('<I', data, p + 20)[0]
            utf8 = bool(flags & (1 << 8))
            offs = [struct.unpack_from('<I', data, p + hs + i * 4)[0] for i in range(count)]
            strs = []
            for o in offs:
                b = p + sstart + o
                if utf8:
                    q = b
                    while data[q] & 0x80:
                        q += 1
                    q += 1
                    n = data[q]
                    if n & 0x80:
                        n = ((n & 0x7f) << 8) | data[q + 1]
                        q += 2
                    else:
                        q += 1
                    strs.append(data[q:q + n].decode('utf-8', 'replace'))
                else:
                    q = b
                    n = struct.unpack_from('<H', data, q)[0]
                    q += 2
                    if n & 0x8000:
                        n = ((n & 0x7fff) << 16) | struct.unpack_from('<H', data, q)[0]
                        q += 2
                    strs.append(data[q:q + n * 2].decode('utf-16le', 'replace'))
            strings = strs
        elif t == 0x0102:  # start element
            astart = struct.unpack_from('<H', data, p + 24)[0]
            asize = struct.unpack_from('<H', data, p + 26)[0]
            acount = struct.unpack_from('<H', data, p + 28)[0]
            for i in range(acount):
                a = p + hs + astart + i * asize
                nameidx = struct.unpack_from('<I', data, a + 4)[0]
                raw = struct.unpack_from('<i', data, a + 8)[0]
                dtype = data[a + 15]
                dval = struct.unpack_from('<I', data, a + 16)[0]
                if raw >= 0:
                    val = strings[raw]
                elif dtype == 0x03:
                    val = strings[dval]
                else:
                    val = str(dval)
                nm = strings[nameidx]
                if nm in ('versionName', 'versionCode', 'minSdkVersion', 'targetSdkVersion',
                          'compileSdkVersion', 'package') and nm not in out:
                    out[nm] = val
        p += size
    return out

apk_path = 'public/APK/Zyphuel.apk'
with zipfile.ZipFile(apk_path) as z:
    manifest = z.read('AndroidManifest.xml')
info = axml_info(manifest)
import os
print('=== ANDROID APK ===')
print('path          :', apk_path)
print('bytes         :', os.path.getsize(apk_path))
print('versionName   :', info.get('versionName'))
print('versionCode   :', info.get('versionCode'))
print('package       :', info.get('package'))
print('minSdk        :', info.get('minSdkVersion'))
print('targetSdk     :', info.get('targetSdkVersion'))
print('compileSdk    :', info.get('compileSdkVersion'))

ipa_path = 'public/IOS/Zyphuel.ipa'
with zipfile.ZipFile(ipa_path) as z:
    names = z.namelist()
    plist_name = next((n for n in names if n.endswith('.app/Info.plist')), None)
    plist = z.read(plist_name).decode('utf-8', 'replace')
def grab(k):
    m = re.search(r'<key>' + re.escape(k) + r'</key>\s*<[^>]+>([^<]+)<', plist)
    return m.group(1) if m else None
print('\n=== IOS IPA ===')
print('path               :', ipa_path)
print('bytes              :', os.path.getsize(ipa_path))
print('plist entry        :', plist_name)
print('ShortVersionString :', grab('CFBundleShortVersionString'))
print('CFBundleVersion    :', grab('CFBundleVersion'))
print('MinimumOSVersion   :', grab('MinimumOSVersion'))
print('BundleIdentifier   :', grab('CFBundleIdentifier'))
