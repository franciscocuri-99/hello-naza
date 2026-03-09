import os
from PIL import Image

public_dir = r"f:\EXPERIMENTOS ANTIGRAVITY\animaciones_remotion\hello-naza\public"

def white_to_transparent(img):
    img = img.convert("RGBA")
    datas = img.getdata()
    newData = []
    for item in datas:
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

if __name__ == '__main__':
    process_regular_image("corazon_brillo.png")
