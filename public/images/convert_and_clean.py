import os
import sys

# Ensure Unicode filenames print cleanly on Windows consoles
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

try:
    from PIL import Image, ImageOps
except ImportError:
    print('ERR: Pillow is not installed. Run: pip install pillow')
    sys.exit(1)

SUPPORTED_EXTS = {'.jpg', '.jpeg', '.jfif', '.png', '.bmp', '.tiff', '.tif', '.gif'}


def get_unique_webp_name(folder, base_name, reserved_lower):
    counter = 1
    while True:
        candidate = f"{base_name}_{counter}.webp"
        out_path = os.path.join(folder, candidate)
        if candidate.lower() not in reserved_lower and not os.path.exists(out_path):
            reserved_lower.add(candidate.lower())
            return candidate
        counter += 1


def build_conversion_plan(folder, files):
    # Track existing .webp names case-insensitively so we NEVER overwrite them
    reserved_lower = {
        name.lower()
        for name in files
        if os.path.splitext(name)[1].lower() == '.webp'
    }

    image_files = [
        f for f in sorted(files, key=lambda n: (n.lower(), n))
        if os.path.splitext(f)[1].lower() in SUPPORTED_EXTS
    ]

    plan = []        # (src_name, dst_name, was_renamed)
    collisions = []  # (src_name, base_name)

    # Pass 1: Reserve each image's exact original name whenever available,
    # so colliding files (e.g. fuel.png) don't steal another file's exact name (e.g. fuel_1.jpg).
    for f in image_files:
        base_name = os.path.splitext(f)[0]
        exact_name = f"{base_name}.webp"
        exact_path = os.path.join(folder, exact_name)
        if exact_name.lower() not in reserved_lower and not os.path.exists(exact_path):
            reserved_lower.add(exact_name.lower())
            plan.append((f, exact_name, False))
        else:
            collisions.append((f, base_name))

    # Pass 2: Give every colliding image a unique suffix (_1, _2, ...)
    for f, base_name in collisions:
        dst_name = get_unique_webp_name(folder, base_name, reserved_lower)
        plan.append((f, dst_name, True))

    return plan, reserved_lower


def main():
    raw_root = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
    # Strip stray quote characters caused by Windows trailing-backslash escaping
    root = os.path.abspath(raw_root.strip('"'))

    if not os.path.isdir(root):
        print('ERR: Target folder not found:', root)
        sys.exit(1)

    converted = 0
    renamed = 0
    errors = 0
    deleted = 0

    for dp, _, fs in os.walk(root):
        plan, reserved_lower = build_conversion_plan(dp, fs)
        for src_name, dst_name, was_renamed in plan:
            src_path = os.path.join(dp, src_name)
            ext = os.path.splitext(src_name)[1].lower()
            out_path = os.path.join(dp, dst_name)

            # Final safety check: never overwrite an existing file on disk
            if os.path.exists(out_path):
                base_name = os.path.splitext(src_name)[0]
                dst_name = get_unique_webp_name(dp, base_name, reserved_lower)
                out_path = os.path.join(dp, dst_name)
                was_renamed = True

            created_out = False
            try:
                with Image.open(src_path) as im:
                    is_animated = getattr(im, 'is_animated', False)
                    created_out = True
                    if is_animated and ext == '.gif':
                        im.save(out_path, 'WEBP', save_all=True, quality=85)
                    else:
                        im = ImageOps.exif_transpose(im)
                        if im.mode in ('RGBA', 'LA', 'PA', 'RGBa') or (
                            im.mode == 'P' and 'transparency' in im.info
                        ):
                            im = im.convert('RGBA')
                        else:
                            im = im.convert('RGB')
                        im.save(out_path, 'WEBP', quality=85)

                if not (os.path.exists(out_path) and os.path.getsize(out_path) > 0):
                    raise OSError('Output WebP file was not written properly.')

                converted += 1
                if was_renamed:
                    renamed += 1
                    print(f'Converted (renamed - duplicate name): {src_path} -> {dst_name}')
                else:
                    print(f'Converted: {src_path} -> {dst_name}')

                # Delete ONLY the source file that was successfully converted above
                try:
                    os.remove(src_path)
                    deleted += 1
                except Exception as del_ex:
                    errors += 1
                    print(f'ERR deleting source {src_path}: {del_ex}')

            except Exception as ex:
                errors += 1
                if created_out and os.path.exists(out_path):
                    try:
                        os.remove(out_path)
                    except OSError:
                        pass
                print(f'ERR converting {src_path}: {ex}')

    print()
    print(
        f'Done. Converted: {converted} (renamed to avoid overwrite: {renamed}) '
        f'| Errors: {errors} | Deleted source: {deleted}'
    )
    if errors > 0:
        sys.exit(1)


if __name__ == '__main__':
    main()
