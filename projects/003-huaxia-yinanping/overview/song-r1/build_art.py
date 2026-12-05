"""Slice transparent art atlases and lay out the local review sheet."""
from pathlib import Path
import argparse

from PIL import Image, ImageDraw, ImageFont, ImageOps

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[3]
STAGE=ROOT/"docs/003-huaxia-yinanping/yinanping/overview/stage"
HERO=HERE.parents[1]/"look-dev/hero"
ATLAS={
    "atlas-scenery": ["scenery-pass","scenery-city","scenery-palace","scenery-tents",
                      "scenery-fleet","scenery-house","scenery-study","scenery-ferry","scenery-hill"],
    "atlas-props": ["prop-letter","prop-chest","prop-book","prop-memorial","prop-order",
                    "prop-lantern","prop-jug","prop-loom","prop-quilt"],
    "atlas-effects": ["effect-fire","effect-smoke","effect-waves","effect-dust","effect-rain",
                      "effect-snow","effect-sails","effect-horsemen","scenery-prison"],
}
NAMES=[
    "关城","城门","宫门","营帐","船阵","民居","书斋","渡口","山城",
    "书信","书箱","书卷","奏书","诏令","灯笼","空水罐","织机","棉被",
    "火","烟","浪","尘土","雨","雪","敌军帆影","墨色骑兵","牢狱",
]


def rgba(src):
    return Image.open(src).convert("RGBA")


def crop(img,x,y,cols,rows):
    w,h=img.size
    cell=img.crop((x*w//cols,y*h//rows,(x+1)*w//cols,(y+1)*h//rows))
    mask=cell.getchannel("A").point(lambda a:0 if a<24 else a)
    cell.putalpha(mask)
    box=mask.point(lambda a:255 if a>=73 else 0).getbbox()
    if not box:
        raise ValueError(f"No usable object in cell {x},{y}")
    return cell.crop(box)


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("generated",type=Path)
    args=ap.parse_args()
    STAGE.mkdir(parents=True,exist_ok=True)
    inputs=HERE/"art"
    inputs.mkdir(exist_ok=True)
    shown=[]
    for key,files in ATLAS.items():
        atlas=rgba(args.generated/(key+".png"))
        atlas.save(inputs/(key+".webp"),quality=91,method=5)
        for i,asset in enumerate(files):
            img=crop(atlas,i%3,i//3,3,3)
            img.thumbnail((490,430),Image.Resampling.LANCZOS)
            img.save(STAGE/(asset+".webp"),quality=90,method=5)
            shown.append(img)
    role=rgba(HERO/"materials/figures-song.webp")
    for i,key in enumerate(["general","soldier","scholar","woman","child","rider"]):
        image=crop(role,i%3,i//3,3,2)
        image.thumbnail((390,490),Image.Resampling.LANCZOS)
        image.save(STAGE/("role-"+key+".webp"),quality=91,method=5)
    for key in ["panel-zong","panel-yue","panel-diao"]:
        panel=rgba(args.generated/(key+".png")).convert("RGB")
        panel.thumbnail((730,550),Image.Resampling.LANCZOS)
        panel.save(STAGE/(key+".webp"),quality=89,method=5)
    original=Image.open(HERO/"proofs/yashan-b-r3.jpg").convert("RGB")
    panel=original.crop((104,412,1038,1112))
    panel.thumbnail((730,550),Image.Resampling.LANCZOS)
    panel.save(STAGE/"panel-yashan.webp",quality=89,method=5)
    w,h=1500,2020
    sheet=Image.new("RGB",(w,h),"#EFDFC0")
    draw=ImageDraw.Draw(sheet)
    font=Path("C:/Windows/Fonts/simsun.ttc")
    heading=ImageFont.truetype(str(font),56)
    label=ImageFont.truetype(str(font),30)
    draw.text((w/2,66),"宋辽金元 · 皮影素材",font=heading,anchor="mm",fill="#48372A")
    for i,(img,name) in enumerate(zip(shown,NAMES)):
        x=i%5*300;y=i//5*309+142
        glyph=ImageOps.contain(img,(269,205))
        sheet.paste(glyph,(x+(300-glyph.width)//2,y+14+(205-glyph.height)//2),glyph)
        draw.text((x+150,y+250),name,font=label,anchor="mm",fill="#594333")
    sheet.save(HERE/"stage-sheet.jpg",quality=92,optimize=True)
    print(f"{len(shown)} transparent stage assets, 6 period actors, 4 panels")


if __name__=="__main__":
    main()
