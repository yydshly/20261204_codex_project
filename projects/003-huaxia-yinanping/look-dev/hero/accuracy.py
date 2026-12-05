"""Draw the factual reference planes and registration masks from the existing 015 data."""
from dataclasses import dataclass
from pathlib import Path
import argparse
import math
import json
import subprocess
from PIL import Image, ImageDraw
import numpy as np

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[3]
LOOK=HERE.parent

@dataclass
class Plane:
    width:int
    height:int
    center:tuple
    scale:tuple
    anchor:tuple
    near:bool
    sea:str
    land:str

    def point(self,xy):
        x,y=xy
        return ((x-self.center[0])*self.scale[0]+self.anchor[0],
                (self.center[1]-y)*self.scale[1]+self.anchor[1])

PLANES={
    "prologue-a":Plane(1080,1920,(106,35),(13.2,29),(568,1025),False,"#C2D0C9","#E9DDBE"),
    "prologue-b":Plane(1080,1920,(106,35),(13.4,29),(568,1020),False,"#AFC2BC","#E0DBC2"),
    "yashan-a":Plane(1080,1920,(113.08,22.25),(255,280),(533,805),True,"#071A2A","#244047"),
    "yashan-b":Plane(1080,1920,(113.08,22.25),(253,284),(518,787),True,"#0A1B2D","#263745"),
    "yashan-wide":Plane(1366,1024,(113.08,22.25),(252,255),(712,382),True,"#081B2B","#223B43"),
    "yizhou-a":Plane(1080,1920,(93.51,42.82),(194,241),(572,1060),True,"#B4AEA0","#BCA382"),
    "yizhou-b":Plane(1080,1920,(93.51,42.82),(184,229),(574,1024),True,"#A8ABA4","#B4A180"),
}

def get_data():
    result=subprocess.run(["node",str(LOOK/"compile.mjs"),"-"],cwd=ROOT,
                          capture_output=True,check=True,encoding="utf-8")
    return json.loads(result.stdout)

def area(coords):
    q=np.asarray(coords)
    p=np.roll(q,1,axis=0)
    return np.sum(p[:,0]*q[:,1]-q[:,0]*p[:,1])*.5

def see(plane, coords):
    u=[plane.point(xy) for xy in coords]
    if not u:
        return []
    if max(x for x,y in u)<0 or min(x for x,y in u)>plane.width or max(y for x,y in u)<0 or min(y for x,y in u)>plane.height:
        return []
    return u

def land_mask(plane,area_rings):
    im=Image.new("L",(plane.width,plane.height),0)
    draw=ImageDraw.Draw(im)
    in_frame=[(area(ring),points) for ring in area_rings if (points:=see(plane,ring))]
    if not in_frame:
        return im
    largest=math.copysign(1,max(in_frame,key=lambda pair:abs(pair[0]))[0])
    for signed,points in sorted(in_frame,key=lambda pair:-abs(pair[0])):
        draw.polygon(points,fill=255 if signed*largest>=0 else 0)
    return im

def stroke(im,plane,routes,color,width=1):
    art=ImageDraw.Draw(im,"RGBA")
    for vector in routes:
        if points:=see(plane,vector):
            art.line(points,fill=color,width=width,joint="curve")

def geometry(kind,plane,data,reference=False):
    globe=data["geography"]
    mask=land_mask(plane,globe["land"] if plane.near else globe["context"])
    if kind.startswith("yizhou") and mask.getbbox() is None:
        raise ValueError("Hami must be on recorded land")
    sea=Image.new("RGB",mask.size,"#C2D0CC" if reference else plane.sea)
    land=Image.new("RGB",mask.size,"#E7D8B8" if reference else plane.land)
    image=Image.composite(land,sea,mask).convert("RGBA")
    boundaries=Image.new("RGBA",mask.size)
    if kind.startswith("prologue"):
        # Native 015 polygons remain registered on the exact projection.
        for group in globe["maps"]["today"]["groups"]:
            for contour in group["rings"]:
                if points:=see(plane,contour):
                    ImageDraw.Draw(boundaries).polygon(points,fill=(133,84,62,15))
                    ImageDraw.Draw(boundaries).line(points+[points[0]],fill=(100,66,43,36),width=1)
    shore=(70,67,53,151) if reference or not plane.near else (100,162,153,108)
    stroke(boundaries,plane,globe["coast"],shore,2 if reference or not plane.near else 1)
    rivers=(74,109,102,105) if not plane.near else (130,154,145,49)
    stroke(boundaries,plane,globe["rivers"],rivers,2 if not plane.near else 1)
    image=Image.alpha_composite(image,boundaries)
    if reference:
        draw=ImageDraw.Draw(image)
        if kind.startswith("yashan"):
            for name in ["yashan","jian1","jian2","jian3","jian4"]:
                x,y=plane.point(data["yashan"]["places"][name]["coords"])
                if 0<x<plane.width and 0<y<plane.height:
                    draw.ellipse([x-5,y-5,x+5,y+5],outline="#B54B2C",width=2)
        if kind.startswith("yizhou"):
            x,y=plane.point(data["yizhou"]["places"]["yizhou"]["coords"])
            draw.ellipse([x-7,y-7,x+7,y+7],outline="#B54B2C",width=3)
    return image,mask

def main():
    a=argparse.ArgumentParser()
    a.add_argument("--references",type=Path,required=True)
    settings=a.parse_args()
    settings.references.mkdir(parents=True,exist_ok=True)
    data=get_data()
    for name in ("prologue-a","yashan-a","yashan-wide","yizhou-a"):
        image,_=geometry(name,PLANES[name],data,reference=True)
        image.save(settings.references/(name+".png"))
    print(settings.references)

if __name__=="__main__":
    main()
