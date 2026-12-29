"""Optional regeneration only. Re-encode the pinned textures, never runtime images."""
from base64 import b64decode, b64encode
from io import BytesIO
import re
import sys
from PIL import Image


def encode(match):
    original = b64decode(match[1], validate=True)
    rgba = Image.open(BytesIO(original)).convert("RGBA")
    r, g, b, _ = rgba.split()
    gray = r.tobytes() == g.tobytes() == b.tobytes()
    output = BytesIO()
    (rgba.convert("LA") if gray else rgba).save(output, "PNG", optimize=True, compress_level=9)
    data = min((original, output.getvalue()), key=len)
    result = Image.open(BytesIO(data)).convert("RGBA")
    if (result.size, result.tobytes()) != (rgba.size, rgba.tobytes()):
        raise ValueError("Lossless map check failed")
    return "data:image/png;base64," + b64encode(data).decode("ascii")


text, count = re.subn(r"data:image/png;base64,([A-Za-z0-9+/=]+)", encode, sys.stdin.read())
if count != 26:
    raise ValueError(f"expected 26 PNGs, got {count}")
sys.stdout.write(text)
