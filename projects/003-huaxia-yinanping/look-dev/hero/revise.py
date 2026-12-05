"""Prepare the approved paper map, two cast sheets and reusable ships for round three."""
from collections import defaultdict
import json
import math

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

import compose as poster
from accuracy import Plane, geometry, get_data

HERO = poster.HERE
PLATES = HERO / "plates"
CROP = Plane(1080, 1920, (105, 35), (16.3, 47), (549, 1060), False, "#C0CCC4", "#E7DABA")


def nearby(points):
    """Group overlapping 5 px story marks, using their actual projected centers."""
    cells = defaultdict(list)
    for x,y,key in points:
        cells[(math.floor(x/5),math.floor(y/5))].append((x,y,key))
    seen = set()
    for x,y,key in points:
        if key in seen:
            continue
        seen.add(key)
        group = [(x,y,key)]
        for a,b,_ in group:
            gx,gy = math.floor(a/5),math.floor(b/5)
            for i in range(gx-1,gx+2):
                for j in range(gy-1,gy+2):
                    for u,v,k in cells[(i,j)]:
                        if k not in seen and math.hypot(u-a,v-b)<5:
                            seen.add(k)
                            group.append((u,v,k))
        yield sum(x for x,_,_ in group)/len(group),sum(y for _,y,_ in group)/len(group),[k for _,_,k in group]


def stand(anchor,sprite,occupied,marks):
    x,y=anchor
    h=60
    w=h*sprite.width/sprite.height
    for radius in (0,26,48,72,96,122,157,195,233,272,309):
        for i in range(16 if radius else 1):
            angle=i*math.tau/16 + radius*.024
            u,v=x+radius*math.cos(angle),y+radius*math.sin(angle)
            bounds=(u-w/2-6,v-h-8,u+w/2+6,v+3)
            l,t,r,b=bounds
            if l<20 or r>1060 or t<105 or b>1860:
                continue
            if any(l<q[2] and r>q[0] and t<q[3] and b>q[1] for q in occupied):
                continue
            if any(l-7<a<r+7 and t-7<c<b+7 for a,c,_ in marks):
                continue
            occupied.append(bounds)
            return (u,v),bounds
    raise ValueError("No free puppet position")


def prologue():
    data=get_data()
    base,land=geometry("prologue-r3",CROP,data)
    paper=poster.world_paper("prologue-a",land,base.size)
    theater,letters=poster.blank(base.size),poster.blank(base.size)
    pins=ImageDraw.Draw(theater)
    words=ImageDraw.Draw(letters)
    groups=defaultdict(list)
    points=[]
    for a in data["actors"]:
        if a["stop"]:
            continue
        x,y=CROP.point(a["event_place"]["coords"])
        if a["event_place"]["off_map"] or not (15<x<1065 and 60<y<1860):
            side="left" if x<540 else "right"
            groups[side].append(a["story_id"])
        else:
            points.append((x,y,a["story_id"]))
    marks=list(nearby(points))
    for side,ids in groups.items():
        marks.append((25 if side=="left" else 1053,1530 if side=="left" else 1440,ids))

    people=[]
    occupied=[]
    for a in (a for a in data["actors"] if a["stop"]):
        x,y=CROP.point(a["event_place"]["coords"])
        era="figures-modern-r3" if a["style"]=="modern" or a["year"]>=1894 else (
            "figures-tang" if 618<=a["year"]<907 else "figures-song")
        index=poster.ROLE_OVERRIDES.get(a["story_id"],poster.ROLE_INDEX[a["role"]])
        sprite=cast(era)[index]
        foot,bounds=stand((x,y),sprite,occupied,marks)
        people.append((a["story_id"],(x,y),foot,bounds,sprite))
        if math.hypot(foot[0]-x,foot[1]-y)>3:
            pins.line((x,y,*foot),fill="#9C7756",width=1)
        poster.point_ellipse(pins,x,y,2,fill="#655243")
    for x,y,ids in marks:
        count=len(ids)
        radius=2.5 if count==1 else 8
        poster.point_ellipse(pins,x,y,radius,fill="#9E4E3D",outline=poster.PAPER,width=1)
        if count>1:
            words.text((x,y),str(count),fill=poster.PAPER,font=poster.face(11,"sans"),anchor="mm")
    for _,_,foot,_,sprite in people:
        poster.paste(theater,sprite,foot,height=60)
    poster.vertical(letters,(108,178),"三千年的人",102,poster.INK,112)
    poster.vertical(letters,(179,175),"华夏意难平",32,poster.RED,37)
    poster.basis_icon(letters)
    poster.export("prologue-a-r3",(base,paper,theater,letters))
    out={"puppets":[{"story_id":key,"anchor":start,"figure":foot,"bounds":box} for key,start,foot,box,_ in people],
         "marks":[{"ids":ids,"point":[x,y]} for x,y,ids in marks],"edge_groups":groups}
    (HERO/"prologue-r3-placement.json").write_text(json.dumps(out,ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf-8")


def cutout(art):
    alpha=art.getchannel("A").point(lambda x:0 if x<22 else x)
    im=art.copy()
    im.putalpha(alpha)
    return poster.trimmed(im)


def cast(era):
    if era=="figures-song":
        return poster.sprites("song")
    atlas=poster.material(era)
    w,h=atlas.size
    rows=[(0,w//3,w*2//3,w),(0,w//3,round(w*.633),w)]
    figures=[cutout(atlas.crop((rows[y][x],y*h//2,rows[y][x+1],(y+1)*h//2))) for y in range(2) for x in range(3)]
    if era=="figures-modern-r3":
        figures[5]=cutout(poster.material("modern-mounted-r3"))
    return figures


def role_sheet(era,title):
    size=poster.SHEET_SIZE
    base=poster.flat(size,"#E8D9BB")
    sample=poster.material("atlas-a").crop((80,36,400,280))
    fiber=ImageOps.fit(sample,size,Image.Resampling.LANCZOS).convert("L")
    fiber=ImageChops.subtract(fiber,fiber.filter(ImageFilter.GaussianBlur(20)),offset=230)
    art=ImageChops.multiply(base.convert("RGB"),fiber.convert("RGB")).convert("RGBA")
    objects,words=poster.blank(size),poster.blank(size)
    d=ImageDraw.Draw(words)
    d.text((540,190),title,font=poster.face(80),fill=poster.INK,anchor="mm")
    d.line((99,287,976,287),fill="#AD9272",width=2)
    for i,sprite in enumerate(cast(era)):
        x=244+i%3*293
        y=952+i//3*670
        height=min(480,245*sprite.height/sprite.width)
        poster.paste(objects,sprite,(x,y),height=height)
        d.text((x,y+56),poster.ROLE_NAMES[i],font=poster.face(39),fill=poster.INK,anchor="mm")
    poster.basis_icon(words)
    poster.export("roles-"+("tang" if era=="figures-tang" else "modern")+"-r3",(base,art,objects,words))


def wet_fleet():
    """Share one immersion mask and its flipped pixels with the water reflection pass."""
    fleet=cutout(poster.material("fleet-b-unlit"))
    fleet.thumbnail((1150,690),Image.Resampling.LANCZOS)
    alpha=np.asarray(fleet.getchannel("A"),dtype=np.float32)
    hh,ww=alpha.shape
    bottom=np.where(alpha>90,np.arange(hh)[:,None],0).max(axis=0)
    bottom=np.maximum(bottom,hh*.32)
    # Smooth the hull contact into the wave direction, preserving each boat's painted depth.
    bottom=np.convolve(np.pad(bottom,(9,9),mode="edge"),np.ones(19)/19,mode="valid")
    line=bottom-hh*.105
    rows=np.arange(hh)[:,None]
    wet=np.clip((line[None,:]-rows+3)/9,0,1)
    rgb=np.asarray(fleet.convert("RGB"),dtype=np.float32)
    luma=rgb.mean(axis=2,keepdims=True)
    rgb=(rgb*.67+luma*.33)*np.array([.70,.78,.91])+[6,11,15]
    boat=Image.fromarray(np.uint8(np.clip(rgb,0,255))).convert("RGBA")
    boat.putalpha(Image.fromarray(np.uint8(alpha*wet)))
    boat.save(PLATES/"fleet-waterline.webp",quality=92,method=5)
    # Radially broken ripples sample the same hull column at its bespoke waterline.
    reflection=np.zeros((72,ww,4),dtype=np.uint8)
    original=np.asarray(boat)
    for row in range(72):
        xx=np.clip(np.arange(ww)+round(5*math.sin(row*.5)+2*math.sin(row*1.7)),0,ww-1)
        yy=np.clip(np.round(line[xx]-row*1.5-8).astype(int),0,hh-1)
        values=original[yy,xx,:].copy()
        values[:,:3]=np.uint8(values[:,:3]*np.array([.52,.66,.79])+np.array([4,8,13]))
        values[:,3]=np.uint8(values[:,3]*max(0,1-row/70)*(.39+.33*math.sin(row*1.1)**2))
        reflection[row]=values
    Image.fromarray(reflection).filter(ImageFilter.GaussianBlur(.8)).save(PLATES/"fleet-reflection.webp",quality=90,method=5)
    (PLATES/"fleet-line.json").write_text(json.dumps({"height":hh,"width":ww,"line":[round(x,2) for x in line]}),encoding="utf-8")


def scenery():
    wall=cutout(poster.material("yi-wall-earth"))
    wall.thumbnail((1350,480),Image.Resampling.LANCZOS)
    x=round(wall.width*.633)
    contour=np.asarray(wall.getchannel("A"))>110
    roof=round(np.where(contour[:,x-4:x+5].any(axis=1))[0][0]/wall.height,4)
    wall.save(PLATES/"earth-wall.webp",quality=92,method=5)
    guard=cutout(poster.material("yi-watch-tang"))
    guard.thumbnail((460,800),Image.Resampling.LANCZOS)
    guard.save(PLATES/"tang-guard.webp",quality=93,method=5)
    (PLATES/"wall-line.json").write_text(json.dumps({"platform":[.633,roof]}),encoding="utf-8")

    atlas=poster.material("atlas-a").convert("L")
    tonal=np.asarray(atlas,dtype=np.float32)
    brush=np.asarray(atlas.filter(ImageFilter.GaussianBlur(24)),dtype=np.float32)-tonal
    shade=poster.flat(atlas.size,"#4F4B3C")
    shade.putalpha(Image.fromarray(np.uint8(np.clip(brush*1.14,0,112))))
    shade.save(PLATES/"map-brush.webp",quality=88,method=5)


def main():
    poster.SUPPORTED=poster.glyph_support()
    PLATES.mkdir(exist_ok=True)
    prologue()
    role_sheet("figures-tang","唐代皮影")
    role_sheet("figures-modern-r3","近现代皮影")
    wet_fleet()
    scenery()


if __name__=="__main__":
    main()
