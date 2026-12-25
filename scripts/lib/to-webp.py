"""Converts downloaded pictures to WebP: to-webp.py jobs.json, a list of [source, target]."""
import json
import os
import sys
from concurrent.futures import ThreadPoolExecutor

from PIL import Image


def convert(job):
    source, target = job
    os.makedirs(os.path.dirname(target), exist_ok=True)
    try:
        with Image.open(source) as image:
            original = image.format
            image.load()
            # Icons keep a little more quality: artifacts show at small sizes.
            quality = 90 if max(image.size) <= 300 else 82
            mode = "RGBA" if "A" in image.getbands() or "transparency" in image.info else "RGB"
            image.convert(mode).save(target, "WEBP", quality=quality, method=5)
        # A small WebP can grow when it is compressed again.
        if original == "WEBP" and os.path.getsize(source) <= os.path.getsize(target):
            os.replace(source, target)
    except Exception as error:
        if os.path.exists(target):
            os.remove(target)
        return f"{target}: {error}"


with open(sys.argv[1], encoding="utf-8") as file:
    jobs = json.load(file)
with ThreadPoolExecutor(max_workers=max(1, (os.cpu_count() or 4) // 2)) as pool:
    problems = [problem for problem in pool.map(convert, jobs) if problem]
print(f"{len(jobs) - len(problems)} converted")
for problem in problems[:40]:
    print("!", problem)
