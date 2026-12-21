import os, sys
from PIL import Image

root = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))

converted = 0
errors = 0
deleted = 0

# Step 1: Convert all supported images to WebP
for dp, _, fs in os.walk(root):
    for f in fs:
        ext = os.path.splitext(f)[1].lower()
        if ext in {'.jpg', '.jpeg', '.png', '.bmp', '.tiff', '.tif', '.gif'}:
            p = os.path.join(dp, f)
            try:
                with Image.open(p) as im:
                    if im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info):
                        im = im.convert('RGBA')
                    else:
                        im = im.convert('RGB')
                    out = os.path.splitext(p)[0] + '.webp'
                    im.save(out, 'WEBP', quality=85)
                os.remove(p)
                converted += 1
                print('Converted:', p)
            except Exception as ex:
                errors += 1
                print('ERR converting', p, ':', ex)

# Step 2: Delete every file that is NOT .webp and NOT .bat and NOT .py (recursive)
for dp, _, fs in os.walk(root):
    for f in fs:
        ext = os.path.splitext(f)[1].lower()
        if ext not in {'.webp', '.bat', '.py'}:
            p = os.path.join(dp, f)
            try:
                os.remove(p)
                deleted += 1
                print('Deleted:', p)
            except Exception as ex:
                print('ERR deleting', p, ':', ex)

print()
print('Done. Converted:', converted, '| Errors:', errors, '| Deleted:', deleted)