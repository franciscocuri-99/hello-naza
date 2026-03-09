import os
from PIL import Image

public_dir = r"f:\EXPERIMENTOS ANTIGRAVITY\animaciones_remotion\hello-naza\public"
files = [
    "hada_1.png", "hada_2.png", "hada_3.png", "hada_4.png",
    "sparkle_1.png", "sparkle_2.png"
]

for f in files:
    path = os.path.join(public_dir, f)
    if os.path.exists(path):
        with Image.open(path) as img:
            print(f"{f}: {img.size}, mode: {img.mode}")
    else:
        print(f"Missing {f}")
