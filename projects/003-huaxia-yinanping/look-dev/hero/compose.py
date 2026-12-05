"""Build the standalone poster proofs and their four editable OpenRaster layers."""
from functools import lru_cache
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED, ZIP_STORED
import json
import math
import xml.etree.ElementTree as ET

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps

from accuracy import HERE, PLANES, ROOT, geometry, get_data

MATERIALS = HERE / "materials"
PROOFS = HERE / "proofs"
SOURCES = HERE / "sources"
FONT_ROOT = ROOT / "docs/003-huaxia-yinanping/yinanping/assets/tour"
INK = "#302D26"
RED = "#983A2B"
PAPER = "#F3E5C8"
ROLE_NAMES = "将领 士卒 文士 妇人 孩子 骑马使者".split()
ROLE_INDEX = {"general": 0, "soldier": 1, "scholar": 2, "woman": 3, "common": 4, "officer": 5}
ROLE_OVERRIDES = {
    "civilian-ming-suzhou-five": 2, "emotion-hero-lin-juemin": 2,
    "emotion-folk-lisbon-maru": 1, "emotion-exp-geng-gong": 1,
    "guard-medieval-yashan": 4, "emotion-sent-li-yu": 2,
    "emotion-exp-shang-yang": 2, "emotion-exp-jiangyin": 0,
    "emotion-hero-zhao-yiman": 3, "emotion-horizon-zhang-yichao": 5,
}
LAYER_NAMES = ("准确层", "画面层", "舞台层", "文字层")
SHEET_SIZE = (1080, 1920)


@lru_cache
def face(size, family="serif"):
    # FreeType reads unwrapped font bytes, including the same local subset used by 003.
    from fontTools.ttLib import TTFont
    with TTFont(FONT_ROOT / (family + ".woff2")) as embedded:
        embedded.flavor = None
        buf = BytesIO()
        embedded.save(buf)
    buf.seek(0)
    return ImageFont.truetype(buf, size, index=0)


def glyph_support():
    from fontTools.ttLib import TTFont
    with TTFont(FONT_ROOT / "serif.woff2") as embedded:
        return set(embedded.getBestCmap())


@lru_cache
def material(id):
    return Image.open(MATERIALS / (id + ".webp")).convert("RGBA")


def blank(size):
    return Image.new("RGBA", size)


def flat(size, color):
    return Image.new("RGBA", size, color)


def trimmed(asset, threshold=42):
    alpha = asset.getchannel("A")
    box = alpha.point(lambda a: 255 if a >= threshold else 0).getbbox()
    if box is None:
        raise ValueError("Empty cutout")
    return asset.crop(box)


@lru_cache
def sprites(era):
    atlas = material("figures-" + era)
    w, h = atlas.size
    rows = [(0,w//3,w*2//3,w)]*2
    if era == "modern":
        # On this source sheet the horse's tail extends past the nominal cell boundary.
        rows[1] = (0,w//3,round(w*.60),w)
    return tuple(trimmed(atlas.crop((rows[r][c],r*h//2,rows[r][c+1],(r+1)*h//2)))
                 for r in range(2) for c in range(3))


def paste(surface, asset, bottom, *, height=None, width=None):
    factor = (height / asset.height) if height is not None else (width / asset.width)
    size = tuple(max(1, round(dim * factor)) for dim in asset.size)
    im = asset.resize(size, Image.Resampling.LANCZOS)
    x, y = round(bottom[0] - size[0]/2), round(bottom[1] - size[1])
    surface.alpha_composite(im, dest=(x,y))
    return x,y,*size


def with_opacity(image, strength):
    im = image.copy()
    im.putalpha(im.getchannel("A").point(lambda a: round(a * strength)))
    return im


def gaussian(size, pt, radius, color, strength):
    w,h = size
    x,y = np.meshgrid(np.arange(w), np.arange(h), sparse=True)
    energy = np.exp(-.5*(((x-pt[0])/radius[0])**2+((y-pt[1])/radius[1])**2))
    layer = flat(size,color)
    layer.putalpha(Image.fromarray(np.uint8(energy*strength)))
    return layer


def vertical(layer, xy, s, size, color, step=None):
    draw = ImageDraw.Draw(layer)
    f = face(size)
    if set(map(ord,s)) - SUPPORTED:
        missing = "".join(c for c in set(s) if ord(c) not in SUPPORTED)
        raise ValueError("Missing poster glyphs: "+missing)
    step = step or round(size*1.12)
    for i,c in enumerate(s):
        draw.text((xy[0],xy[1]+i*step),c,font=f,fill=color,anchor="mm")


def basis_icon(layer, light=False):
    w,_ = layer.size
    color = "#FAEDD0" if light else INK
    draw = ImageDraw.Draw(layer)
    draw.ellipse((w-100,64,w-61,103),outline=color,width=2)
    draw.text((w-80,83),"i",anchor="mm",font=face(24,"sans"),fill=color)


def world_paper(kind, land, size):
    """Discard generated coastline positions; only carry brushwork and grain into masks."""
    art_id = "atlas-" + kind[-1]
    paint = ImageOps.fit(material(art_id),size,Image.Resampling.LANCZOS)
    paper = paint.convert("L")
    low = np.asarray(paper.filter(ImageFilter.GaussianBlur(42)),dtype=np.float32)
    detail = np.asarray(paper,dtype=np.float32)-low
    # The high-pass pigment never defines land or water. A stronger local stroke
    # in the same class is allowed only where the accurate mask agrees.
    rgb = np.asarray(paint.convert("RGB"),dtype=np.float32)
    is_water = (rgb[:,:,2] > rgb[:,:,0]-6) & (rgb[:,:,1] > rgb[:,:,0]+1)
    belongs = (np.asarray(land)>128) != is_water
    pigment = np.clip(-detail * np.where(belongs,1.52,.34),0,95)
    pigment += (1.0-np.asarray(land)/255)*3
    textured = flat(size,"#282923" if kind.endswith("a") else "#243B36")
    # On the opaque accuracy plane these translucent pigment strokes darken the paper.
    textured.putalpha(Image.fromarray(np.uint8(pigment)))
    return textured


def region_paper(id, base, land, kind):
    w,h = base.size
    art = ImageOps.fit(material(id),(w,h),Image.Resampling.LANCZOS,
                       centering=(.50,.52 if kind=="yizhou" else .46))
    if kind=="yizhou":
        # Entire visible window is inland. The painted skyline is a theatrical backdrop.
        tint = flat(base.size,"#DEBC8D")
        multiplication = ImageChops.multiply(art.convert("RGB"),tint.convert("RGB")).convert("RGBA")
        return with_opacity(Image.blend(art,multiplication,.23),.95)
    # Keep exact shoreline contrast through the scenic painting. Paint may soften this
    # contrast, but cannot add or remove a factual coastline from the accuracy plane.
    paper = art.convert("L")
    lum = np.asarray(paper,dtype=np.float32)
    mid = np.asarray(paper.filter(ImageFilter.GaussianBlur(30)),dtype=np.float32)
    image = np.asarray(art.convert("RGB"),dtype=np.float32)
    weight = np.asarray(land,dtype=np.float32)/255
    color = image + np.clip((lum-mid),-35,35)[:,:,None]*.18
    color += weight[:,:,None]*np.array([1.8,0.5,1.1])
    if id.endswith("-b"):
        color = color*np.array([.40,.57,.73]) + np.array([5,12,22])
    paint = Image.fromarray(np.uint8(np.clip(color,0,255))).convert("RGBA")
    return with_opacity(paint,.66)


def point_ellipse(draw,x,y,r,**kwargs):
    draw.ellipse((x-r,y-r,x+r,y+r),**kwargs)


def distribute(points,w,h):
    """Stand puppets by their anchor. Move the figure only, leaving the pin fixed."""
    occupied = []
    for x,y in points:
        options = [(0,0)]
        for radius in (42,78,116,156,196,236):
            options.extend((math.cos(i*math.tau/12)*radius,math.sin(i*math.tau/12)*radius) for i in range(12))
        for dx,dy in options:
            u,v=x+dx,y+dy
            if (33<u<w-34 and 560<v<h-50 and
                all(abs(px-u)>40 or abs(py-v)>61 for px,py in occupied)):
                occupied.append((u,v))
                break
        else:
            raise ValueError("Cannot place distinct puppet legibly")
    return occupied


def cluster(points,limit=24):
    """Aggregate nearby point anchors into one numbered mark without losing any id."""
    remaining = list(points)
    while remaining:
        x,y,a = remaining.pop(0)
        inside = [(u,v,b) for u,v,b in remaining if math.hypot(x-u,y-v)<limit]
        keys = {b for _,_,b in inside}
        remaining = [(u,v,b) for u,v,b in remaining if b not in keys]
        group = [(x,y,a),*inside]
        yield (sum(u for u,_,_ in group)/len(group),sum(v for _,v,_ in group)/len(group),[b for _,_,b in group])


def prologue(kind,plane,data):
    base,land = geometry(kind,plane,data)
    paint = world_paper(kind,land,base.size)
    stage,letters = blank(base.size),blank(base.size)
    draw = ImageDraw.Draw(stage)
    typed = ImageDraw.Draw(letters)
    people = [a for a in data["actors"] if a["stop"]]
    ordinary = [a for a in data["actors"] if not a["stop"]]
    coords = [(*plane.point(a["event_place"]["coords"]),a["story_id"]) for a in ordinary if not a["event_place"]["off_map"]]
    groups = list(cluster(coords,19 if kind.endswith("a") else 23))
    # The five locations outside the 015 view become two directional counts.
    offmap = [a for a in ordinary if a["event_place"]["off_map"]]
    for side in (0,1):
        members = [a["story_id"] for a in offmap if (a["event_place"]["coords"][0] < 63)==(side==0)]
        if members:
            groups.append((34 if side==0 else base.width-35,1550 if side==0 else 1408,members))
    for x,y,keys in groups:
        r = 5 if len(keys)==1 else (12 if len(keys)<10 else 17)
        point_ellipse(draw,x,y,r,fill=RED,outline=PAPER,width=1 if len(keys)==1 else 2)
        if len(keys)>1:
            typed.text((x,y),str(len(keys)),font=face(18 if len(keys)<10 else 20,"sans"),fill=PAPER,anchor="mm")
    anchors = [plane.point(a["event_place"]["coords"]) for a in people]
    shadows = distribute(anchors,base.width,base.height)
    metadata = {"puppets": [], "points": [{"x":round(x,2),"y":round(y,2),"story_ids":keys} for x,y,keys in groups]}
    for a,(x,y),(u,v) in zip(people,anchors,shadows):
        if math.hypot(x-u,y-v)>4:
            draw.line((x,y,u,v),fill="#92603E",width=1)
        point_ellipse(draw,x,y,4,fill="#4E4735",outline=PAPER,width=1)
        era = "modern" if a["style"]=="modern" or a["year"]>=1894 else "song"
        actor = sprites(era)[ROLE_OVERRIDES.get(a["story_id"],ROLE_INDEX[a["role"]])]
        paste(stage,actor,(u,v-3),height=52 if kind.endswith("a") else 49)
        metadata["puppets"].append({"story_id":a["story_id"],"anchor":[round(x,2),round(y,2)],"figure":[round(u,2),round(v,2)]})
    x = 108 if kind.endswith("a") else 145
    vertical(letters,(x,229),"三千年的人",102,INK,112)
    vertical(letters,(x+72,224),"华夏意难平",32,RED,37)
    basis_icon(letters)
    return (base,paint,stage,letters),metadata


def yashan(kind,plane,data):
    base,land = geometry(kind,plane,data)
    w,h = base.size
    variant = "b" if kind.endswith("b") else "a"
    wide = kind.endswith("wide")
    paint = region_paper("yashan-sky-"+variant,base,land,"yashan")
    stage,letters = blank(base.size),blank(base.size)
    gate = material("gate-rocks")
    side = [trimmed(gate.crop((i*gate.width//2,0,(i+1)*gate.width//2,gate.height))) for i in range(2)]
    for i,cutout in enumerate(side):
        x = (-.02 if i==0 else 1.04)*w
        b = h*(.73 if i==0 else .66)
        color = ImageChops.multiply(cutout.convert("RGB"),Image.new("RGB",cutout.size,"#576F7A")).convert("RGBA")
        color.putalpha(cutout.getchannel("A"))
        paste(stage,with_opacity(color,.94),(x,b),width=w*(.68 if wide else .63))

    # The fleet itself is illustrative. Anchor the scene at the scripted event
    # point, but set the painted silhouettes just seaward for a legible stage.
    sx,sy = plane.point(data["yashan"]["places"]["yashan"]["coords"])
    fw = w*(.76 if wide else .83)
    fx,fy = sx,sy+h*(.245 if wide else (.237 if variant=="a" else .267))
    boat = trimmed(material("ya-boats-"+variant),52)
    bx,by,bw,bh = paste(blank(base.size),boat,(fx,fy),width=fw)
    lamp = (bx+bw*(.59 if variant=="a" else .46),by+bh*.55)
    stage.alpha_composite(gaussian(base.size,lamp,(w*.106,h*.055),"#DA9550",105))
    rear = trimmed(material("ya-support"),52)
    paste(stage,with_opacity(rear,.73),(fx+w*.13,by+bh*.31),width=fw*.56)
    paste(stage,boat,(fx,fy),width=fw)
    stage.alpha_composite(gaussian(base.size,lamp,(w*.050,h*.023),"#EAB362",34))
    vertical(letters,(114 if not wide else 97,163 if not wide else 121),"崖山",116 if not wide else 92,"#F2E5C8",125 if not wide else 99)
    vertical(letters,(198 if not wide else 166,149 if not wide else 113),"夜",36,"#D0A770")
    # Read the approved narration for display instead of restating it.
    narrator = data["yashan"]["shots"][3]["narration"].split("。")[0]+"。"
    if set(map(ord,narrator)) - SUPPORTED:
        raise ValueError("Missing narration glyph")
    draw = ImageDraw.Draw(letters)
    for j,line in enumerate(narrator.split("，")):
        line += "，" if j==0 else ""
        draw.text((w/2,h-(156 if not wide else 89)+j*(75 if not wide else 49)),line,
                  anchor="mm",font=face(59 if not wide else 39),fill="#F7EBD3",
                  stroke_width=1,stroke_fill="#151E26")
    basis_icon(letters,True)
    return base,paint,stage,letters


def yizhou(kind,plane,data):
    base,land = geometry(kind,plane,data)
    w,h = base.size
    variant = kind[-1]
    paint = region_paper("yizhou-sky-"+variant,base,land,"yizhou")
    stage,letters = blank(base.size),blank(base.size)
    x,y = plane.point(data["yizhou"]["places"]["yizhou"]["coords"])
    wall = trimmed(material("yi-wall"),55)
    # The actual city anchor remains fixed. The camera gives the painted wall a broad foreground.
    wx,wy,ww,wh = paste(stage,wall,(x-w*.10 if variant=="a" else x-w*.15,
                                   y+h*(.34 if variant=="a" else .38)),width=w*(1.25 if variant=="a" else 1.43))
    person = trimmed(material("yi-watch"))
    bx,by = wx+ww*(.75 if variant=="a" else .69),wy+wh*.20
    shadow = blank(base.size)
    shadow.alpha_composite(gaussian(base.size,(bx,by-110),(w*.14,h*.095),"#E8A64E",146))
    shadow.alpha_composite(stage)
    stage = shadow
    paste(stage,person,(bx,by),height=305 if variant=="a" else 330)
    x=110 if variant=="a" else 144
    vertical(letters,(x,182),"伊州",114,"#FAE9CC" if variant=="a" else INK,123)
    vertical(letters,(x+77,188),"守望",36,"#F7D3A2" if variant=="a" else RED,43)
    tx,ty=round(bx+145),round(by-246)
    slip = ImageDraw.Draw(letters)
    slip.rectangle((tx-32,ty-38,tx+32,ty+265),fill="#E9D1A5",outline="#8D442B",width=3)
    slip.line((tx,ty-52,tx,ty-36),fill="#7A4A32",width=2)
    vertical(letters,(tx,ty+10),"失联十余年",39,"#49362A",47)
    basis_icon(letters,variant=="a")
    return base,paint,stage,letters


def roles():
    base = flat(SHEET_SIZE,"#E8D9BB")
    # Use the generated paper fibers without importing the atlas geometry.
    sample = material("atlas-a").crop((80,36,400,280))
    paper = ImageOps.fit(sample,SHEET_SIZE,Image.Resampling.LANCZOS)
    grain = ImageOps.grayscale(paper).filter(ImageFilter.GaussianBlur(.8))
    grain = ImageChops.subtract(grain,grain.filter(ImageFilter.GaussianBlur(25)),offset=232)
    paint = ImageChops.multiply(base.convert("RGB"),grain.convert("RGB")).convert("RGBA")
    stage,letters = blank(SHEET_SIZE),blank(SHEET_SIZE)
    d = ImageDraw.Draw(letters)
    d.text((540,144),"彩色皮影",font=face(93),fill=INK,anchor="mm")
    for row,(era,caption) in enumerate([("song","宋代"),("modern","近现代")]):
        y=305+row*771
        d.text((112,y),caption,font=face(43),fill=RED)
        d.line((112,y+60,971,y+60),fill="#A38869",width=2)
        for i,sprite in enumerate(sprites(era)):
            x=239+i%3*304
            bottom=y+325+i//3*294
            paste(stage,sprite,(x,bottom),height=220)
            d.text((x,bottom+30),ROLE_NAMES[i],font=face(31),fill=INK,anchor="mm")
    basis_icon(letters)
    return base,paint,stage,letters


def png(im):
    buf=BytesIO()
    im.save(buf,format="PNG",optimize=True)
    return buf.getvalue()


def export(id,layers):
    base,_,_,_=layers
    merged=blank(base.size)
    for layer in layers:
        merged.alpha_composite(layer)
    merged.convert("RGB").save(PROOFS/(id+".jpg"),quality=93,optimize=True,subsampling=0)
    w,h=base.size
    doc=ET.Element("image",{"version":"0.0.3","w":str(w),"h":str(h),"name":id})
    stack=ET.SubElement(doc,"stack")
    thumb=merged.copy()
    thumb.thumbnail((256,256))
    with ZipFile(SOURCES/(id+".ora"),"w",compression=ZIP_DEFLATED) as z:
        z.writestr("mimetype","image/openraster",compress_type=ZIP_STORED)
        for j in reversed(range(len(layers))):
            path=f"data/layer-{j}.png"
            ET.SubElement(stack,"layer",{"name":LAYER_NAMES[j],"src":path,"opacity":"1.0",
                                        "visibility":"visible","composite-op":"svg:src-over","x":"0","y":"0"})
            z.writestr(path,png(layers[j]))
        z.writestr("stack.xml",ET.tostring(doc,encoding="utf-8",xml_declaration=True))
        z.writestr("mergedimage.png",png(merged))
        z.writestr("Thumbnails/thumbnail.png",png(thumb))


def main():
    global SUPPORTED
    SUPPORTED=glyph_support()
    data=get_data()
    PROOFS.mkdir(exist_ok=True)
    SOURCES.mkdir(exist_ok=True)
    counts={}
    for id,plane in PLANES.items():
        if id.startswith("prologue"):
            layers,counts[id]=prologue(id,plane,data)
        elif id.startswith("yashan"):
            layers=yashan(id,plane,data)
        else:
            layers=yizhou(id,plane,data)
        export(id,layers)
        print(id,flush=True)
    export("roles",roles())
    (HERE/"prologue-placement.json").write_text(json.dumps(counts,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8")
    print("roles",flush=True)


if __name__=="__main__":
    main()
