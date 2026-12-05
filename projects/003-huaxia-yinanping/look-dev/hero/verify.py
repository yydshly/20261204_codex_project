"""Verify poster dimensions, reconstruction, attribution, and story placement."""
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile
from collections import Counter
import json
import xml.etree.ElementTree as ET

from PIL import Image, ImageChops

from accuracy import HERE, PLANES, get_data
from compose import LAYER_NAMES, SHEET_SIZE
from revise import CROP


def main():
    expected = {id:(plane.width,plane.height) for id,plane in PLANES.items()}
    expected["roles"] = SHEET_SIZE
    expected.update({
        "prologue-a-r3":SHEET_SIZE,"yashan-b-r3":SHEET_SIZE,"yizhou-b-r3":SHEET_SIZE,
        "yashan-wide-r3":(1366,1024),"roles-tang-r3":SHEET_SIZE,"roles-modern-r3":SHEET_SIZE,
    })
    actual = {p.stem for p in (HERE/"proofs").glob("*.jpg")}
    assert actual==set(expected),actual
    assert {p.stem for p in (HERE/"sources").glob("*.ora")}==actual
    for id,size in expected.items():
        with Image.open(HERE/"proofs"/(id+".jpg")) as proof:
            assert proof.size==size and proof.mode=="RGB",id
        with ZipFile(HERE/"sources"/(id+".ora")) as z:
            assert z.read("mimetype")==b"image/openraster",id
            metadata=ET.fromstring(z.read("stack.xml"))
            layers=list(metadata.find("stack"))
            assert [n.attrib["name"] for n in layers]==list(reversed(LAYER_NAMES)),id
            merged=Image.new("RGBA",size)
            for layer in reversed(layers):
                image=Image.open(BytesIO(z.read(layer.attrib["src"]))).convert("RGBA")
                assert image.size==size,id
                assert image.getbbox() is not None,id
                if layer.attrib["name"] in ("文字层","舞台层"):
                    assert image.getchannel("A").getextrema()[0]==0,id
                merged.alpha_composite(image)
            actual_image=Image.open(BytesIO(z.read("mergedimage.png"))).convert("RGBA")
            assert not ImageChops.difference(merged,actual_image).convert("RGB").getbbox(),id

    manifest=[m for m in json.loads((HERE.parent/"images.json").read_text(encoding="utf-8"))["images"]
              if m["file"].startswith("hero/materials/")]
    assert len({m["file"] for m in manifest})==len(manifest)
    assert {Path(m["file"]).stem for m in manifest}=={p.stem for p in (HERE/"materials").glob("*.webp")}
    for m in manifest:
        assert m["prompt"] and m["tool"] and m["generated_on"],m["id"]
        if m["reference"]:
            assert (HERE.parent/m["reference"]).is_file(),m["id"]
        with Image.open(HERE.parent/m["file"]) as image:
            if m["transparent"]:
                assert image.mode=="RGBA" and image.getchannel("A").getextrema()[0]==0,m["id"]

    actors=get_data()["actors"]
    by_id={a["story_id"]:a for a in actors}
    data=json.loads((HERE/"prologue-placement.json").read_text(encoding="utf-8"))
    for id,edition in data.items():
        plane=PLANES[id]
        puppets=edition["puppets"]
        points=edition["points"]
        assert len(puppets)==32
        assert sum(len(p["story_ids"]) for p in points)==220
        ids=[p["story_id"] for p in puppets]+[i for point in points for i in point["story_ids"]]
        assert Counter(ids)==Counter(by_id.keys()),id
        assert {p["story_id"] for p in puppets}=={a["story_id"] for a in actors if a["stop"]},id
        for mark in puppets:
            exact=plane.point(by_id[mark["story_id"]]["event_place"]["coords"])
            assert all(abs(a-b)<.01 for a,b in zip(exact,mark["anchor"])),mark
        for mark in points:
            assert 0<=mark["x"]<plane.width and 0<=mark["y"]<plane.height,mark
            items=[by_id[i]["event_place"] for i in mark["story_ids"]]
            if all(p["off_map"] for p in items):
                continue
            assert not any(p["off_map"] for p in items),mark
            actual=tuple(sum(plane.point(p["coords"])[coord] for p in items)/len(items) for coord in (0,1))
            assert all(abs(a-b)<.01 for a,b in zip(actual,[mark["x"],mark["y"]])),mark
    updated=json.loads((HERE/"prologue-r3-placement.json").read_text(encoding="utf-8"))
    marks=updated["marks"]
    people=updated["puppets"]
    assert len(people)==32 and sum(len(g["ids"]) for g in marks)==220
    ids=[p["story_id"] for p in people]+[i for g in marks for i in g["ids"]]
    assert Counter(ids)==Counter(by_id.keys())
    boxes=[]
    edge={i for ids in updated["edge_groups"].values() for i in ids}
    for p in people:
        exact=CROP.point(by_id[p["story_id"]]["event_place"]["coords"])
        assert all(abs(a-b)<.01 for a,b in zip(exact,p["anchor"]))
        l,t,r,b=p["bounds"]
        assert all(not(l<q[2] and r>q[0] and t<q[3] and b>q[1]) for q in boxes)
        assert all(not(l-7 < x < r+7 and t-7 < y < b+7) for x,y in (g["point"] for g in marks))
        boxes.append(p["bounds"])
    for mark in marks:
        x,y=mark["point"]
        assert 0<=x<1080 and 0<=y<1920
        if set(mark["ids"]).issubset(edge):
            continue
        coords=[CROP.point(by_id[k]["event_place"]["coords"]) for k in mark["ids"]]
        assert sum(a for a,_ in coords)/len(coords)==x and sum(b for _,b in coords)/len(coords)==y
        assert all(any(0<(a-c)**2+(b-d)**2<25 or j!=n and a==c and b==d
                       for j,(c,d) in enumerate(coords)) or len(coords)==1
                   for n,(a,b) in enumerate(coords)),mark
    print(f"Hero proofs: {len(expected)} posters, four independently composited layers each.")
    print(f"Assets: {len(manifest)} ImageGen records. All prologues: 32 puppets + 220 story marks.")


if __name__=="__main__":
    main()
