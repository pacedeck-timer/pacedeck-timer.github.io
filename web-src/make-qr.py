# Makes a QR code for the public URL, with the app name underneath, for slides, handouts or a phone.
# Usage: python web-src/make-qr.py   (needs: pip install "qrcode[pil]")
import qrcode
from PIL import Image, ImageDraw, ImageFont

URL = "https://pacedeck-timer.github.io/"
OUT = "pacedeck-timer-qr.png"

qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=16, border=4)
qr.add_data(URL)
qr.make(fit=True)
code = qr.make_image(fill_color="#15202c", back_color="white").convert("RGB")

w, h = code.size
canvas = Image.new("RGB", (w, h + 170), "white")
canvas.paste(code, (0, 0))
draw = ImageDraw.Draw(canvas)

def font(size):
    for name in ("YuGothB.ttc", "meiryob.ttc", "arialbd.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            pass
    return ImageFont.load_default()

for text, size, y, color in (("PaceDeck Timer", 52, h, "#15202c"), (URL, 30, h + 72, "#5a6878")):
    f = font(size)
    tw = draw.textlength(text, font=f)
    draw.text(((w - tw) / 2, y), text, font=f, fill=color)

canvas.save(OUT)
print(OUT, canvas.size)
