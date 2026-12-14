"""Synthesize the three pilot stories with the MiniMax voice used by the guide."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
import wave

ROOT = Path(__file__).resolve().parents[3]
GUIDE = ROOT / "docs/003-huaxia-yinanping/yinanping"
DATA = GUIDE / "data/tour"
OUTPUT = GUIDE / "assets/tour/audio"
PILOTS = ("guard-medieval-yashan", "emotion-hero-lin-juemin", "emotion-folk-she-guardian")
MODEL = "speech-2.8-hd"
VOICE = "Chinese (Mandarin)_Radio_Host"
RATE = 32000
PRONUNCIATION = {
    "三桷垭": "(san1)(jue2)(ya1)",
    "倮波": "(luo3)(bo1)",
    "陈堃銶": "(chen2)(kun1)(qiu2)",
    "铅山": "(yan2)(shan1)",
    "余阙": "(yu2)(que4)",
    "亳州": "(bo2)(zhou1)",
    "王清甫": "(wang2)(qing1)(fu3)",
    "吴阿衡": "(wu2)(a1)(heng2)",
    "蒿水桥": "(hao1)(shui3)(qiao2)",
    "涂绍煃": "(tu2)(shao4)(kui3)",
    "佰聚": "(bo2)(ju4)",
    "石白米": "(dan4)(bai2)(mi3)",
    "石粟": "(dan4)(su4)",
    "邝埜": "(kuang4)(ye3)",
    "王竑": "(wang2)(hong2)",
    "孙镗": "(sun1)(tang2)",
    "瓦剌": "(wa3)(la4)",
    "戴铣": "(dai4)(xian3)",
    "醴陵": "(li3)(ling2)",
    "瘗旅文": "(yi4)(lv3)(wen2)",
    "项脊轩": "(xiang4)(ji3)(xuan1)",
    "熙甫": "(xi1)(fu3)",
    "象牙笏": "(xiang4)(ya2)(hu4)",
    "仇鸾": "(qiu2)(luan2)",
    "俺答": "(an3)(da2)",
    "庚戌": "(geng1)(xu1)",
    "杨应尾": "(yang2)(ying4)(wei3)",
    "忠愍": "(zhong1)(min3)",
    "台州": "(tai1)(zhou1)",
    "桃渚": "(tao2)(zhu3)",
    "圻头": "(qi2)(tou2)",
    "鸳鸯阵": "(yuan1)(yang1)(zhen4)",
    "狼筅": "(lang2)(xian3)",
    "楼楠": "(lou2)(nan2)",
    "秦良玉": "(qin2)(liang2)(yu4)",
    "文震亨": "(wen2)(zhen4)(heng1)",
    "毛一鹭": "(mao2)(yi1)(lu4)",
    "朱祖文": "(zhu1)(zu3)(wen2)",
    "周茂兰": "(zhou1)(mao4)(lan2)",
    "曹变蛟": "(cao2)(bian4)(jiao1)",
    "熊廷弼": "(xiong2)(ting2)(bi4)",
    "王化贞": "(wang2)(hua4)(zhen1)",
    "罗一贯": "(luo2)(yi1)(guan4)",
    "熊兆珪": "(xiong2)(zhao4)(gui1)",
    "韩爌": "(han2)(kuang4)",
    "佘幼芝": "(she2)(you4)(zhi1)",
    "佘义士": "(she2)(yi4)(shi4)",
    "佘家": "(she2)(jia1)",
    "叶恭绰": "(ye4)(gong1)(chuo4)",
    "东莞石碣": "(dong1)(guan3)(shi2)(jie2)",
    "金启倧": "(jin1)(qi3)(zong1)",
    "觉华岛": "(jue2)(hua2)(dao3)",
    "袁崇焕": "(yuan2)(chong2)(huan4)",
    "蓟州": "(ji4)(zhou1)",
    "左光斗": "(zuo3)(guang1)(dou3)",
    "左光霁": "(zuo3)(guang1)(ji4)",
    "杨涟": "(yang2)(lian2)",
    "孙奇逢": "(sun1)(qi2)(feng2)",
    "方苞": "(fang1)(bao1)",
    "榆关": "(yu2)(guan1)",
    "马千乘": "(ma3)(qian1)(sheng4)",
    "浑河": "(hun2)(he2)",
    "张鹤鸣": "(zhang1)(he4)(ming2)",
    "童仲揆": "(tong2)(zhong4)(kui2)",
    "奢崇明": "(she1)(chong2)(ming2)",
    "朱燮元": "(zhu1)(xie4)(yuan2)",
    "夔州": "(kui2)(zhou1)",
    "蟒袍": "(mang3)(pao2)",
    "椵岛": "(jia3)(dao3)",
    "萨尔浒": "(sa4)(er3)(hu3)",
    "赫图阿拉": "(he4)(tu2)(a1)(la1)",
    "贺世贤": "(he4)(shi4)(xian2)",
    "袁应泰": "(yuan2)(ying4)(tai4)",
    "梁之垣": "(liang2)(zhi1)(yuan2)",
    "黄中色": "(huang2)(zhong1)(se4)",
    "荷锄": "(he4)(chu2)",
    "石砫": "(shi2)(zhu4)",
    "徐光启": "(xu2)(guang1)(qi3)",
    "利玛窦": "(li4)(ma3)(dou4)",
    "几何": "(ji3)(he2)",
    "伟烈亚力": "(wei3)(lie4)(ya4)(li4)",
    "篝灯函丈": "(gou1)(deng1)(han2)(zhang4)",
    "李之藻": "(li3)(zhi1)(zao3)",
    "日食": "(ri4)(shi2)",
    "葛成": "(ge3)(cheng2)",
    "葛贤": "(ge3)(xian2)",
    "葛成墓": "(ge3)(cheng2)(mu4)",
    "曹时聘": "(cao2)(shi2)(pin4)",
    "阊门": "(chang1)(men2)",
    "潘季驯": "(pan1)(ji4)(xun4)",
    "雒遵": "(luo4)(zun1)",
    "缕堤": "(lv3)(di1)",
    "高家堰": "(gao1)(jia1)(yan4)",
    "惓惓": "(quan2)(quan2)",
    "白茆河": "(bai2)(mao2)(he2)",
    "朱翊钧": "(zhu1)(yi4)(jun1)",
    "丘橓": "(qiu1)(shun4)",
    "赏赉": "(shang3)(lai4)",
    "吴中行": "(wu2)(zhong1)(xing2)",
    "何陋轩": "(he2)(lou4)(xuan1)",
    "会稽": "(kuai4)(ji1)",
    "鄞县": "(yin2)(xian4)",
    "鄮城": "(mao4)(cheng2)",
    "四明图经": "(si4)(ming2)(tu2)(jing1)",
    "咸淳毗陵志": "(xian2)(chun2)(pi2)(ling2)(zhi4)",
    "濠梁": "(hao2)(liang2)",
    "符离": "(fu2)(li2)",
    "贾瑞": "(jia3)(rui4)",
    "平戎策": "(ping2)(rong2)(ce4)",
    "鹧鸪天": "(zhe4)(gu1)(tian1)",
    "万俟卨": "(mo4)(qi2)(xie4)",
    "大散关": "(da4)(san4)(guan1)",
    "秦桧": "(qin2)(hui4)",
    "栖霞岭": "(qi1)(xia2)(ling3)",
    "郦食其": "(li4)(yi4)(ji1)",
    "龙且": "(long2)(ju1)",
    "陈豨": "(chen2)(xi1)",
    "下邳": "(xia4)(pi1)",
    "臧荼": "(zang1)(tu2)",
    "蒯通": "(kuai3)(tong1)",
    "良狗亨": "(liang2)(gou3)(peng1)",
    "晁错": "(chao2)(cuo4)",
    "刘濞": "(liu2)(bi4)",
    "菑川": "(zi1)(chuan1)",
    "睢阳": "(sui1)(yang2)",
    "袁盎": "(yuan2)(ang4)",
    "韩颓当": "(han2)(tui2)(dang1)",
    "郦寄": "(li4)(ji4)",
    "月氏": "(yue4)(zhi1)",
    "大宛": "(da4)(yuan1)",
    "甘父": "(gan1)(fu3)",
    "堂邑父": "(tang2)(yi4)(fu3)",
    "太中大夫": "(tai4)(zhong1)(da4)(fu1)",
    "汲黯": "(ji2)(an4)",
    "汲冢": "(ji2)(zhong3)",
    "濮阳": "(pu2)(yang2)",
    "谒者": "(ye4)(zhe3)",
    "雒阳": "(luo4)(yang2)",
    "荥阳": "(xing2)(yang2)",
    "矫制": "(jiao3)(zhi4)",
    "高阙": "(gao1)(que4)",
    "朔方": "(shuo4)(fang1)",
    "托克托": "(tuo1)(ke4)(tuo1)",
    "单于": "(chan2)(yu2)",
    "磴口": "(deng4)(kou3)",
    "休屠王": "(xiu1)(chu2)(wang2)",
    "浑邪王": "(hun2)(ye2)(wang2)",
    "焉支山": "(yan1)(zhi1)(shan1)",
    "公孙敖": "(gong1)(sun1)(ao2)",
    "戍卒": "(shu4)(zu2)",
    "张掖": "(zhang1)(ye4)",
    "悬泉置": "(xuan2)(quan2)(zhi4)",
    "赵食其": "(zhao4)(yi4)(ji1)",
    "元狩": "(yuan2)(shou4)",
    "会稽山": "(kuai4)(ji1)(shan1)",
    "郅支": "(zhi4)(zhi1)",
    "呼韩邪": "(hu1)(han2)(ye2)",
    "阏氏": "(yan1)(zhi1)",
    "王嫱": "(wang2)(qiang2)",
    "复株累": "(fu4)(zhu1)(lei3)",
    "须卜居次": "(xu1)(bu3)(ju1)(ci4)",
    "淯阳": "(yu4)(yang2)",
    "瑕丘": "(xia2)(qiu1)",
    "钟离意": "(zhong1)(li2)(yi4)",
    "下隽": "(xia4)(juan4)",
    "薏苡": "(yi4)(yi3)",
    "耿弇": "(geng3)(yan3)",
    "五噫歌": "(wu3)(yi1)(ge1)",
    "皋伯通": "(gao1)(bo2)(tong1)",
    "舂米": "(chong1)(mi3)",
    "鲍昱": "(bao4)(yu4)",
    "鄯善": "(shan4)(shan4)",
    "龟兹": "(qiu1)(ci2)",
    "于阗": "(yu2)(tian2)",
    "黎弇": "(li2)(yan3)",
    "任尚": "(ren2)(shang4)",
    "鲍出": "(bao4)(chu1)",
    "李傕": "(li3)(jue2)",
    "郭汜": "(guo1)(si4)",
    "左冯翊": "(zuo3)(feng2)(yi4)",
    "鱼豢": "(yu2)(huan4)",
    "蹋顿": "(ta4)(dun4)",
    "田畴": "(tian2)(chou2)",
    "郭奕": "(guo1)(yi4)",
    "刘琮": "(liu2)(cong2)",
    "蔡琰": "(cai4)(yan3)",
    "蔡邕": "(cai4)(yong1)",
    "董祀": "(dong3)(si4)",
    "美稷": "(mei3)(ji4)",
    "麋芳": "(mi2)(fang1)",
    "吕蒙": "(lv3)(meng2)",
    "虞翻": "(yu2)(fan1)",
    "临沮": "(lin2)(ju3)",
    "大昆弥": "(da4)(kun1)(mi2)",
    "杨恽": "(yang2)(yun4)",
    "李奎": "(li3)(kui2)",
    "蒋琬": "(jiang3)(wan3)",
    "费祎": "(fei4)(yi1)",
    "沓中": "(ta4)(zhong1)",
    "傅佥": "(fu4)(qian1)",
    "郪道": "(qi1)(dao4)",
    "雒县": "(luo4)(xian4)",
    "卫瓘": "(wei4)(guan4)",
    "田续": "(tian2)(xu4)",
    "郤正": "(xi4)(zheng4)",
    "斜谷": "(ye2)(gu3)",
    "庾衮": "(yu3)(gun3)",
    "司马冏": "(si1)(ma3)(jiong3)",
    "司马玮": "(si1)(ma3)(wei3)",
    "阳翟": "(yang2)(di2)",
    "林虑": "(lin2)(lv4)",
    "庾蔑": "(yu3)(mie4)",
}


def load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


def config(path):
    values = {}
    if path:
        for line in path.read_text(encoding="utf-8-sig").splitlines():
            key, separator, value = line.removeprefix("export ").partition("=")
            if separator and key.strip() in ("MINIMAX_API_BASE", "MINIMAX_API_KEY"):
                values[key.strip()] = value.strip().strip("'").strip('"')
    key = os.getenv("MINIMAX_API_KEY") or values.get("MINIMAX_API_KEY")
    url = urlsplit(os.getenv("MINIMAX_API_BASE") or values.get("MINIMAX_API_BASE", "https://api.minimaxi.com"))
    if not key or url.scheme != "https" or url.hostname not in ("api.minimaxi.com", "api.minimax.cn", "api.minimax.io"):
        raise SystemExit("Supply the project's authorized MiniMax configuration.")
    return key, f"https://{url.hostname}/v1/t2a_v2"


def split(text):
    return re.findall(r"[^。！？；，]+[。！？；，]*|[。！？；，]+", text)


def clip_request(text, speed):
    packet = {"model": MODEL, "text": text, "language_boost": "Chinese", "stream": False,
              "output_format": "hex", "voice_setting": {"voice_id": VOICE, "speed": speed, "vol": 1, "pitch": 0},
              "audio_setting": {"sample_rate": RATE, "bitrate": 64000, "format": "mp3", "channel": 1}}
    tone = [f"{name}/{reading}" for name, reading in PRONUNCIATION.items() if name in text]
    if tone:
        packet["pronunciation_dict"] = {"tone": tone}
    return json.dumps(packet, ensure_ascii=False).encode()


def clip_cache(encoded, cache):
    return cache / (hashlib.sha256(encoded).hexdigest()[:16] + ".mp3")


def request_clip(text, speed, authorization, cache, before_request=None):
    encoded = clip_request(text, speed)
    target = clip_cache(encoded, cache)
    if not target.exists():
        if authorization is None:
            raise RuntimeError("MiniMax clip is not cached")
        key, endpoint = authorization
        req = Request(endpoint, data=encoded,
                      headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
        error = "empty audio"
        for delay in (0, 2, 7, 15, 30, 55):
            if delay:
                time.sleep(delay)
            if before_request:
                before_request()
            try:
                with urlopen(req, timeout=70) as response:
                    result = json.load(response)
                raw = (result.get("data") or {}).get("audio")
                if raw:
                    target.write_bytes(bytes.fromhex(raw))
                    break
                error = (result.get("base_resp") or {}).get("status_code", "empty audio")
                if error not in (1002, "empty audio"):
                    break
            except HTTPError as exc:
                error = f"HTTP {exc.code}"
                if exc.code != 429 and exc.code < 500:
                    break
            except (URLError, TimeoutError, ValueError) as exc:
                error = type(exc).__name__
        else:
            raise RuntimeError(f"MiniMax unavailable ({error})")
        if not target.exists():
            raise RuntimeError(f"MiniMax unavailable ({error})")
    return subprocess.run(["ffmpeg", "-v", "error", "-i", str(target), "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-"],
                          capture_output=True, check=True).stdout


def plan():
    chapters = {chapter["id"]: chapter for chapter in load("tour-chapters.json")["chapters"]}
    stops = {stop["story_id"]: stop for stop in load("tour-stops.json")}
    archive = json.loads(subprocess.run(
        ["node", "--input-type=module", "-e",
         "import { stories } from './audit/audit-data.mjs'; console.log(JSON.stringify(Object.fromEntries(stories.filter(s=>s.emotion.quote).map(s=>[s.id,s.emotion.quote.text]))));"],
        cwd=GUIDE, capture_output=True, check=True, encoding="utf-8",
    ).stdout)
    by_id = {scene["story_id"]: scene for scene in load("tour-scenes.json")["scenes"]}
    for identifier in PILOTS:
        chapter = chapters[stops[identifier]["chapter_id"]]
        # A story episode opens with the supplied three lines for its era.
        yield identifier, "background", list(chapter["background"].values()), None
        for i, shot in enumerate(by_id[identifier]["shots"], 1):
            quote = archive[identifier] if any(a.get("voice") for a in shot["actions"]) else None
            yield identifier, str(i), split(shot["narration"]), quote


def pcm_wave(data):
    output = io.BytesIO()
    with wave.open(output, "wb") as sound:
        sound.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        sound.writeframes(data)
    return output.getvalue()


def build(pilot, shot, paragraphs, quote, authorization, cache):
    # Source wording is preserved. Separate requests establish measured sentence times.
    sentence_texts = [part for paragraph in paragraphs for part in split(paragraph)]
    chunks, captions = [], []
    length = 0

    def silence(milliseconds):
        nonlocal length
        frames = RATE * milliseconds // 1000
        chunks.append(bytes(frames * 2))
        length += frames

    def append(text, speed, voice=False):
        nonlocal length
        start = round(length * 1000 / RATE)
        data = request_clip(text, speed, authorization, cache)
        length += len(data) // 2
        chunks.append(data)
        captions.append({"text": text, "start": start, "end": round(length * 1000 / RATE), "voice": voice})

    for index, sentence in enumerate(sentence_texts):
        if index:
            silence(115)
        append(sentence, .93)
    if quote:
        silence(600)
        for index, sentence in enumerate(split(quote)):
            if index:
                silence(115)
            append(sentence, .84, voice=True)
        silence(600)
    wav = pcm_wave(b"".join(chunks))
    fingerprint = hashlib.sha256(wav).hexdigest()[:12]
    name = f"{pilot}-{shot}-{fingerprint}.mp3"
    out = OUTPUT / name
    if not out.exists():
        subprocess.run(["ffmpeg","-v","error","-y","-f","wav","-i","-","-c:a","libmp3lame","-b:a","64k",str(out)],
                       input=wav, check=True)
    print(pilot, shot, round(length * 1000 / RATE), flush=True)
    return pilot, shot, {"file": name, "duration": round(length * 1000 / RATE), "sentences": captions}


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--env-file", type=Path)
    args.add_argument("--cache", required=True, type=Path)
    settings = args.parse_args()
    authorization = config(settings.env_file)
    settings.cache.mkdir(parents=True, exist_ok=True)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    result = {"provider": "MiniMax", "model": MODEL, "voice": VOICE, "stories": {}}
    with ThreadPoolExecutor(max_workers=4) as pool:
        tasks = [pool.submit(build, *item, authorization, settings.cache) for item in plan()]
        for task in tasks:
            pilot, shot, clip = task.result()
            result["stories"].setdefault(pilot, {})[shot] = clip
    (DATA / "tour-audio.json").write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
