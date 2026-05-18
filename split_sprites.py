from PIL import Image
import os

src = "/Users/iceman/Desktop/ワークスペース/innerParsonarity/S__17063952.jpg"
out_dir = "/Users/iceman/Desktop/ワークスペース/innerParsonarity/assets/characters"
os.makedirs(out_dir, exist_ok=True)

img = Image.open(src)
w, h = img.size
print(f"Image size: {w}x{h}")

# 4列2行で均等に切り出す
cols, rows = 4, 2
cw, ch = w // cols, h // rows

# タイプIDと順番のマッピング (左上→右下, 上段先)
names = [
    "empress",   # クモ
    "magician",  # ヘビ
    "force",     # クロヒョウ
    "chariot",   # ウマ
    "lover",     # イルカ
    "moon",      # フクロウ
    "devil",     # キツネ
    "fool",      # クラゲ
]

for i, name in enumerate(names):
    row = i // cols
    col = i % cols
    left   = col * cw
    top    = row * ch
    right  = left + cw
    bottom = top  + ch
    crop = img.crop((left, top, right, bottom))
    path = os.path.join(out_dir, f"{name}.png")
    crop.save(path, "PNG")
    print(f"Saved: {path} ({left},{top} - {right},{bottom})")

print("Done!")
