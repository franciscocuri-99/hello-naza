import os
from PIL import Image

public_dir = r"f:\EXPERIMENTOS ANTIGRAVITY\animaciones_remotion\hello-naza\public"

def white_to_transparent(img):
    img = img.convert("RGBA")
    datas = img.getdata()
    newData = []
    for item in datas:
        # Change pure white or very close to white to transparent
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)
    img.putdata(newData)
    return img

def crop_to_content(img):
    bbox = img.getbbox()
    if bbox:
        return img.crop(bbox)
    return img

def process_regular_image(filename):
    path = os.path.join(public_dir, filename)
    if os.path.exists(path):
        img = Image.open(path)
        img = white_to_transparent(img)
        img = crop_to_content(img)
        img.save(path, "PNG")
        print(f"Processed and overwritten {filename}")

def split_sparkle_1():
    path = os.path.join(public_dir, "sparkle_1.png")
    if os.path.exists(path):
        img = Image.open(path)
        img = white_to_transparent(img)
        
        # Now split the 4 sparkles. Let's assume a 2x2 grid.
        w, h = img.size
        w2, h2 = w // 2, h // 2
        
        boxes = [
            (0, 0, w2, h2),          # top-left
            (w2, 0, w, h2),          # top-right
            (0, h2, w2, h),          # bottom-left
            (w2, h2, w, h)           # bottom-right
        ]
        
        suffixes = ['a', 'b', 'c', 'd']
        for i, box in enumerate(boxes):
            quad = img.crop(box)
            quad = crop_to_content(quad)
            quad_path = os.path.join(public_dir, f"sparkle_1{suffixes[i]}.png")
            quad.save(quad_path, "PNG")
            print(f"Saved {quad_path}")

if __name__ == '__main__':
    for f in ["hada_1.png", "hada_2.png", "hada_3.png", "hada_4.png", "sparkle_2.png"]:
        process_regular_image(f)
    split_sparkle_1()
