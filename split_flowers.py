from PIL import Image
import os

def split_image(input_path, output_dir):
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

        width, height = img.size
        print(f"Image loaded: {width}x{height}")
        # The image is a 5 columns x 2 rows grid
        cols = 5
        rows = 2
        
        cell_width = width // cols
        cell_height = height // rows
        
        count = 1
        for row in range(rows):
            for col in range(cols):
                left = col * cell_width
                top = row * cell_height
                right = left + cell_width
                bottom = top + cell_height
                
                cropped_img = img.crop((left, top, right, bottom))
                
                # Crop to the bounding box to remove extra transparent space
                bbox = cropped_img.getbbox()
                if bbox:
                    cropped_img = cropped_img.crop(bbox)
                
                output_path = os.path.join(output_dir, f"flor_{count}.png")
                cropped_img.save(output_path, "PNG")
                print(f"Saved {output_path}")
                count += 1
                
    except Exception as e:
        print(f"Error: {e}")

if __name__ == '__main__':
    input_file = r"f:\EXPERIMENTOS ANTIGRAVITY\animaciones_remotion\hello-naza\public\flores.png"
    output_directory = r"f:\EXPERIMENTOS ANTIGRAVITY\animaciones_remotion\hello-naza\public"
    split_image(input_file, output_directory)
