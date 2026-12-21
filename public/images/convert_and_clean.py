import os, sys
from PIL import Image

root = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))

converted = 0
skipped = 0
errors = 0
deleted = 0
# Track source files that were successfully converted, so Step 2 only deletes those
converted_sources = set()

# Step 1: Convert all supported images to WebP
for dp, _, fs in os.walk(root):
    for f in fs:
        ext = os.path.splitext(f)[1].lower()
        if ext in {'.jpg', '.jpeg', '.png', '.bmp', '.tiff', '.tif', '.gif'}:
            p = os.path.join(dp, f)
            out = os.path.splitext(p)[0] + '.webp'
            # NEVER overwrite an existing .webp — they are separate images (e.g. fuel.webp vs fuel Gallon.webp)
            if os.path.exists(out):
                skipped += 1
                print('Skipped (webp exists - keeping source):', p)
                continue
            try:
                with Image.open(p) as im:
                    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
                        im = im.convert('RGBA')
                    else:
                        im = im.convert('RGB')
                    im.save(out, 'WEBP', quality=85)
                os.remove(p)
                converted += 1
                converted_sources.add(p)  # track that this source was deleted
                print('Converted:', p)
            except Exception as ex:
                errors += 1
                print('ERR converting', p, ':', ex)

# Step 2: Delete every file that is NOT .webp and NOT .bat and NOT .py (recursive)
# But ONLY delete source files that were successfully converted above. Leave skipped .jpg files alone.
for dp, _, fs in os.walk(root):
    for f in fs:
        ext = os.path.splitext(f)[1].lower()
        if ext not in {'.webp', '.bat', '.py'}:
            p = os.path.join(dp, f)
            # Only delete this source file if it was successfully converted in Step 1
            if p in converted_sources:
                try:
                    os.remove(p)
                    deleted += 1
                    print('Deleted (was converted):', p)
                except Exception as ex:
                    print('ERR deleting', p, ':', ex)
            # else: leave skipped .jpg files alone (their .webp already existed)

print()
print('Done. Converted:', converted, '| Skipped:', skipped, '| Errors:', errors, '| Deleted:', deleted)