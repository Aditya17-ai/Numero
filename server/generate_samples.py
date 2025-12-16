import os
from PIL import Image, ImageDraw
import random

output_dir = 'sample_dataset/images'
os.makedirs(output_dir, exist_ok=True)

# Create 3 synthetic sample images
for i in range(1, 4):
    img = Image.new('RGB', (224, 224), color=(240, 240, 240))
    draw = ImageDraw.Draw(img)
    
    # Draw some random lines to simulate palm lines
    for _ in range(random.randint(3, 6)):
        x0 = random.randint(0, 224)
        y0 = random.randint(0, 224)
        x1 = random.randint(0, 224)
        y1 = random.randint(0, 224)
        draw.line([(x0, y0), (x1, y1)], fill=(100, 100, 100), width=2)
    
    # Add some text label
    draw.text((10, 10), f'Sample {i}', fill=(0, 0, 0))
    
    filename = f'{output_dir}/sample{i}.jpg'
    img.save(filename)
    print(f'Created {filename}')

print('Sample images created successfully!')
