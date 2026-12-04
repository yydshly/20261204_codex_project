(() => {
  const yinxu = [114.31,36.12];
  const guanzhong = [108.75,34.47];
  const river = name => window.GEO_BASE.rivers.find(item => item.name === name).path;
  const definitions = {
    yinxu: {
      term: "安阳 · 洹河",
      detail: "今河南北部。洹河流过殷墟，宫殿宗庙区在南岸，王陵区在北岸。",
      inset: { guide:true, anchor:yinxu, bounds:[114.267,36.099,114.357,36.158], label:"安阳 · 洹河两岸" },
      landmarks: [
        {at:[114.309,36.114],label:"宫殿宗庙",insetOnly:true,labelSide:"south"},
        {at:[114.301,36.135],label:"王陵",insetOnly:true,labelSide:"north"},
        {at:[114.322,36.124],label:"洹河",pin:false,insetOnly:true,labelSide:"east"}
      ],
      traces:[{kind:"water",insetOnly:true,coordinates:[[114.267,36.133],[114.283,36.124],[114.300,36.119],[114.309,36.120],[114.322,36.125],[114.34,36.126],[114.355,36.122]]}]
    },
    guanzhong: {
      term: "关中平原",
      detail: "今陕西中部，秦岭以北、渭河沿线。西安在平原中部，周原在西部。",
      landmarks: [{at:guanzhong,label:"关中平原",span:[1.75,.44],labelSide:"west"}],
      traces: [{kind:"water",coordinates:river("Wei").filter(([lon])=>lon>=107 && lon<=110.3)}]
    },
    "luoyang-basin": {
      term: "洛阳盆地 · 伊洛之间",
      detail: "今河南西部。二里头在洛阳城区以东、伊河与洛河邻近处。",
      landmarks: [{at:[112.45,34.66],label:"今洛阳",labelSide:"west"}]
    },
    "fen-river": {
      term: "汾河 · 晋阳",
      detail: "汾河纵贯山西中部。晋阳在今太原西南，新田在其南面的侯马一带。",
      traces:[{kind:"water",coordinates:river("Fen").filter(([,lat])=>lat>=35.55 && lat<=38.22)}],
      landmarks: [{at:[111.85,36.67],label:"汾河",pin:false,labelSide:"east"},{at:[111.33,35.61],label:"新田 · 今侯马"}]
    },
    "zhi-clan": {
      term: "智氏（知氏）",
      detail: "春秋末年晋国掌权的卿族，首领称智伯，也写作知伯。智氏与韩、赵、魏原本都在晋国之内。"
    },
    "jianghan": {
      term: "江汉 · 长江中游",
      detail: "长江、汉水在今武汉一带交汇。赤壁在这段长江附近，荆州是更大的历史行政区域。",
      landmarks: [{at:[114.29,30.57],label:"长江与汉水 · 今武汉",labelSide:"east"}]
    },
    hexi: {
      term: "河西走廊",
      detail: "今甘肃西北部，沿祁连山北麓从武威到敦煌。这里是中原向西域的陆路通道。",
      landmarks: [{at:[99.1,39.25],label:"河西走廊",span:[3.5,.82],labelSide:"north"}]
    },
    yanyun: {
      term: "燕云十六州",
      detail: "燕指幽州，今北京一带。云指云州，今山西大同一带。两地帮助定位燕云诸州。",
      landmarks: [{at:[116.39,39.91],label:"幽州 · 今北京"},{at:[113.30,40.08],label:"云州 · 今大同",labelSide:"west"}]
    },
    huining: {
      term: "会宁 · 完颜阿骨打",
      detail: "会宁在今哈尔滨阿城一带。完颜阿骨打整合女真诸部，建立金。",
      landmarks: [{at:[126.97,45.52],label:"会宁 · 今哈尔滨阿城",labelSide:"east"}]
    },
    shanhaiguan: {
      term: "山海关 · 盛京",
      detail: "山海关在今河北秦皇岛，北京的东北方向。沿海再往东北进入辽东，盛京即今沈阳。",
      landmarks: [{at:[119.76,40.01],label:"山海关 · 今秦皇岛",labelSide:"east"}]
    },
    ili: {
      term: "伊犁河谷",
      detail: "今新疆西部，从伊宁向西通往哈萨克斯坦，伊犁河最终汇入巴尔喀什湖。",
      landmarks: [{at:[81.33,43.92],label:"今伊宁"},{at:[74.2,46.42],label:"巴尔喀什湖",pin:false}]
    },
    argun: {
      term: "额尔古纳河",
      detail: "位于今内蒙古东北缘。它与石勒喀河汇合后形成黑龙江干流。",
      landmarks: [{at:[120.49,51.88],label:"额尔古纳河",pin:false,labelSide:"south"}],
      traces: [{kind:"water",coordinates:river("Argun’")}]
    }
  };

  const byCue = {
    erlitou: [["luoyang-basin"]],
    "zhou-west": [["guanzhong"],["guanzhong"]],
    zhou: [["guanzhong"],[]],
    "jin-before": [["fen-river"]],
    "qin-before": [["guanzhong"],["guanzhong"]],
    "chu-han-rivalry": [["guanzhong"],[]],
    "western-han-founded": [["guanzhong"],[]],
    "xin-breakup": [["guanzhong"]],
    "hexi-before": [["hexi"]],
    "red-cliffs-geography": [["jianghan"],["jianghan"],["jianghan"],[]],
    "tang-west": [["hexi"],[],[]],
    "tang-before-rebellion": [["hexi"],["hexi"]],
    "tang-retreat": [["hexi"],["hexi"]],
    "song-before": [[],["yanyun"]],
    yanyun: [[],[],["yanyun"]],
    "jin-founded": [["huining"],["huining"]],
    "shanhaiguan": [["shanhaiguan"],["shanhaiguan"]],
    ili: [["ili"],["ili"]],
    northwest: [["ili"],["ili"]]
  };

  window.withTerritoryGuideReferences = (cue, frame, index) => {
    const refs = (frame.references || byCue[cue.id]?.[index] || []).map(id => definitions[id]);
    if (!refs.length) return frame;
    return {
      ...frame,
      glossary: refs.map(({term,detail}) => ({term,detail})),
      landmarks: [...refs.flatMap(ref => ref.landmarks || []), ...(frame.landmarks || [])],
      traces: [...refs.flatMap(ref => ref.traces || []), ...(frame.traces || [])],
      inset: refs.find(ref => ref.inset)?.inset
    };
  };
})();
