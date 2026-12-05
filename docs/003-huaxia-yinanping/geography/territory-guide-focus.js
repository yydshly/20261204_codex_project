(() => {
  const focus = (seconds, label, at, hint, options) => ({ seconds, label, at, hint, ...options });
  const via = (cue, seconds, label, through, hint) =>
    focus(seconds, label, (cue.route || cue.move)[through], hint, { through });
  const yuanBeforeSouth = "yuan-before-south";
  const anchor = (year, id) => window.TERRITORY_SHAPES[year].find(shape => shape.id === id).anchor;
  const hexi = [[94.66,40.14], [103.84,36.06]];
  const lingnan = [[106,22], [114.4,25]];

  // Times are in seconds on the current MiniMax clips. The prompts paraphrase the caption.
  const directions = {
    "early-shang": cue => [
      focus(0, "郑州商城", cue.at, "先在中原找到早商城址。"),
      focus(7.44, "盘龙城", [114.27,30.69], "向南看江汉的遗址，读懂两地的文化联系。")
    ],
    zhou: cue => [
      via(cue, 0, "丰镐", 0, "先找关中的旧都。"),
      via(cue, 3.16, "洛邑", 1, "沿箭头向东，看周王室的新中心。")
    ],
    "jin-after": cue => [
      focus(0, "旧晋与三家色块", cue.at, "沿虚线认出旧晋，再看韩、赵、魏已经分别着色。", {
        context: ["Han", "Zhao", "Wei"].map(id => anchor(-400, id))
      }),
      focus(8, "赵", anchor(-400, "Zhao"), "辨认三晋中的赵。"),
      focus(10.04, "魏", anchor(-400, "Wei"), "看魏与其他诸侯国的相对位置。"),
      focus(12.88, "韩", anchor(-400, "Han"), "在黄河中游找到韩的色块。"),
      focus(14.24, "秦", anchor(-400, "Qin"), "向西看秦，接上之后的七雄竞争。")
    ],
    hexi: cue => [
      via(cue, 0, "武威", 0, "从走廊东端开始。"),
      via(cue, 3.28, "张掖", 1, "沿祁连山北侧继续向西。"),
      via(cue, 3.93, "酒泉", 2, "看绿洲如何把走廊连起来。"),
      via(cue, 4.87, "敦煌", 3, "从西端接向西域。")
    ],
    "nanyue-before": cue => [
      focus(0, "南岭", [112.62,25.38], "先分辨山岭两侧的西汉和南越。"),
      focus(4.8, "番禺", cue.at, "沿珠江找到南越国的都城。")
    ],
    "nanyue-fall": cue => [
      focus(0, "南岭", [112.62,25.38], "由北往南看岭间通道。"),
      focus(13.18, "番禺", cue.at, "找到前111年易手的南越都城。")
    ],
    "nanyue-commanderies": cue => [
      focus(0, "番禺", cue.at, "看斜纹覆盖的易手范围，再看番禺由都城变为南海郡治。", { context: lingnan }),
      focus(9.59, "合浦一带", [109.20,21.67], "向西沿海，在北部湾辨认合浦郡所在地区。")
    ],
    yongjia: cue => [
      via(cue, 0, "洛阳", 0, "先找西晋的旧都。"),
      via(cue, 5.34, "建康", 1, "向东南越过长江，看政权在江南立足。")
    ],
    "tang-west": cue => [
      via(cue, 0, "敦煌", 0, "从河西走廊西端出发。"),
      via(cue, 3.5, "西州", 1, "找到吐鲁番盆地的绿洲节点。"),
      via(cue, 5.33, "龟兹", 2, "看绿洲与驻军如何继续向西连接。")
    ],
    "yuan-linan": cue => [
      { ...via(cue, 0, "襄阳 · 元宋对峙前情", 0, "1272年橙色是南宋，西北紫灰虚边是蒙古诸政权合绘。先认出南宋，再找襄阳。"), transition: yuanBeforeSouth },
      { ...via(cue, 3.75, "从汉水进入长江", 1, "顺着汉水和长江，找出沿江进入江南的通道。"), transition: yuanBeforeSouth },
      { ...via(cue, 7.17, "临安易手 · 江南归元", 3, "以1300年例对照南宋结束后的统一范围。"),
        territory: ["元朝色块已延伸到原南宋的江南和东南沿海。", "临安先易手，余部抵抗延续到1279年；画面以1300年例展示最终结果。"] }
    ],
    ili: cue => [
      focus(0, "伊犁河谷", cue.at, "先找到进入天山北侧的伊犁河谷。"),
      focus(8.71, "天山南北", [84,42], "再看天山两侧，比较准噶尔旧图与清廷新范围。", { context: [[77,38.6], [91,46]] })
    ],
    "qing-ending": cue => [
      focus(0, "北京", cue.at, "先找到清末中央官署所在的城市。"),
      focus(10.69, "台湾与澎湖", [120.41,23.61], "看清末年例里台澎已经单独着色。")
    ],
    "republic-jurisdiction": cue => [
      focus(0, "库伦", cue.at, "把当地实际政治控制与民国的领土表述分开阅读。"),
      focus(13.26, "台湾与澎湖", [120.41,23.61], "对照海峡两侧，台湾、澎湖当时仍由日本管治。")
    ],
    "estuary-before": cue => [
      focus(0, "珠江口", cue.at, "在完整全图找到珠江口，再看右下角小窗。"),
      focus(4.06, "香港 · 珠江口东侧", [114.16,22.29], "在小窗东侧看交接以前的香港。"),
      focus(5.35, "澳门 · 珠江口西侧", [113.54,22.19], "把视线转向小窗西侧，比较两地交接前的颜色。")
    ]
  };

  // These cues hold one map focus while their narration explains the change.
  const single = {
    erlitou: ["辨认二里头都邑。地图用遗址点表示已知位置。"],
    "jin-before": ["先认住新田所在的晋国色块，下一张图再看它怎样分开。", [[111,38.5], [115,35]]],
    "hexi-before": ["沿祁连山北侧，从武威一带向西找到敦煌。", hexi],
    "xin-breakup": ["在关中找到长安，先定位西汉与新朝共用的统治中心。"],
    "han-breakup": ["先辨认洛阳和东汉的统一色块，再看下一段如何分开。", [[104,31], [120,34]]],
    "tang-gaochang": ["在吐鲁番盆地找到高昌与西州所在的通道节点。"],
    "later-jin-established": ["在辽东东侧找到赫图阿拉，辨认后金建国时的中心。", [[123.43,41.8]]]
  };

  function frames(cue) {
    if (cue.segments) {
      const starts = window.TERRITORY_GUIDE_AUDIO[cue.id]?.frameMs;
      return cue.segments.map((segment, index) => ({
        ...segment,
        seconds: starts?.[index] === undefined ? (index === 0 ? 0 : Infinity) : starts[index] / 1000,
      }));
    }
    if (directions[cue.id]) return directions[cue.id](cue);
    const [hint, context] = single[cue.id] || [`在图上找到${cue.label}，对照旁白中的范围和位置。`];
    return [focus(0, cue.label, cue.at, hint, { context })];
  }

  window.getTerritoryGuideFrames = frames;
})();
