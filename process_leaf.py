from PIL import Image
import os

def process_leaf(input_path, output_path):
    try:
        img = Image.open(input_path)
        img = img.convert("RGBA")
        
        # Make white background transparent
        datas = img.getdata()
        newData = []
        for item in datas:
            # Change white to transparent, considering a small threshold for near-white pixels
            if item[0] > 240 and item[1] > 240 and item[2] > 240:
                newData.append((255, 255, 255, 0))
            else:
                newData.append(item)
        img.putdata(newData)

        # Crop to the bounding box to remove extra transparent space
        bbox = img.getbbox()
        if bbox:
            img = img.crop(bbox)
        
        img.save(output_path, "PNG")
        print(f"Saved {output_path}")
                
    except Exception as e:
        print(f"Error: {e}")

if __name__ == '__main__':
    input_file = r"f:\EXPERIMENTOS ANTIGRAVITY\animaciones_remotion\hello-naza\public\hoja_pixel.png"
    output_file = r"f:\EXPERIMENTOS ANTIGRAVITY\animaciones_remotion\hello-naza\public\hoja_pixel_transparent.png"
    process_leaf(input_file, output_file)
