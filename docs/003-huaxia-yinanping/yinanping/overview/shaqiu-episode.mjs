import {arrow,callout,episode,focus,link,place,point,say} from "./pre-qin-episode-tools.mjs?v=shaqiu";

export const shaqiuId = "emotion-treachery-zhao-gao";
export const shaqiuTitle = "沙丘的车继续向前";

const annals = ["《史记·秦始皇本纪》","https://zh.wikisource.org/zh-hans/史記/卷006"];
const liSi = ["《史记·李斯列传》","https://zh.wikisource.org/zh-hans/史記/卷087"];
const meng = ["《史记·蒙恬列传》","https://zh.wikisource.org/zh-hans/史記/卷088"];
const chen = ["《史记·陈涉世家》","https://zh.wikisource.org/zh-hans/史記/卷048"];
const bamboo = ["陈侃理〈《史记》与《赵正书》——历史记忆的战争〉","https://fh.pku.edu.cn/docs/2018-11/20181110165249809759.pdf#page=9"];
const shaqiuStudy = ["《邯郸学院学报》 · 沙丘平台地望","https://dept.hdc.edu.cn/u/cms/xb/201801/06091255h6u1.pdf#page=23"];
const yulin = ["陕西地方志《榆林市志》 · 上郡与肤施","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/yls_16204/201405/P020240923617521731618.pdf#page=93"];
const roadway = ["中国社会科学网 · 秦直道与车队返抵咸阳","https://www.cssn.cn/dfpd/djbd/202506/t20250619_5880112.shtml"];

const places = {
  qianling:place("迁陵县 · 今湘西里耶",[109.295,28.789],["湖南省文物局 · 里耶秦简","https://wwj.hunan.gov.cn/wwj/c100310/c100313/202510/t20251031_33837727.html"],"里耶出土了秦迁陵县档案。上一站在这里看地方如何收发公文。"),
  xianyang:place("咸阳 · 秦都",[108.87,34.38],annals,"全国政令从关中发出。车队回到这里后才公布始皇死讯。","left"),
  lingnan:place("岭南 · 秦置郡一带",[111.3,23.7],annals,"秦统一六国之后，继续向南拓展，设南海、桂林等郡。"),
  langya:place("琅邪 · 今青岛西南一带",[120,35.66],annals,"《秦始皇本纪》列出的最后一次巡行节点之一。"),
  shaqiu:place("沙丘 · 今邢台平乡、广宗一带",[115.182,36.965],shaqiuStudy,"《史记》记载始皇死于沙丘平台。标的是沙丘一带，平台的具体位置存在不同认定。"),
  shangjun:place("上郡 · 今陕北一带",[109.76,38.01],yulin,"秦北部郡县，蒙恬统兵守边，扶苏在军中监督。点位用于定位上郡，二人接诏的地点未详。","left"),
  jingxing:place("井陉 · 太行通道",[114.14,38.04],roadway,"据《史记》，车队从此穿过太行山，往北到九原。"),
  jiuyuan:place("九原 · 今包头一带",[109.88,40.61],roadway,"《史记》记车队抵达九原后，从直道南返咸阳。"),
  daze:place("大泽乡 · 今安徽宿州一带",[117.10,33.50],chen,"戍卒陈胜、吴广在这里起事。"),
};

const territory = [103.0,22.0,125.0,42.5];
const journey = [105.5,32.1,122.3,42.4];
const north = [105.0,32.4,117.4,42.4];
const middle = [105.5,30.8,121.2,39.0];
const camera = (id,bounds,start) => ({id:shaqiuId+"-"+id,bounds,start});
const cueView = (cue,text,view) => ({...callout(cue,text),view});
const mark = (cue,id,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,id,symbol,title,detail,tone),stageLabel,stageDetail});
const route = (cue,path,label,tone,traveler,travelMs=3700) =>
  ({...arrow(cue,path,label,tone,traveler),compact:true,travelMs});

export function shaqiuEpisode() {
  return episode(places,[
    {
      phase:"opening",map:"qin",segment:1,next_map:"qin",nextSegment:2,
      cutCue:"秦又往南",cutAfter:17500,caption:"前221年 · 六国旧地归秦",
      afterCaption:"约前210年 · 秦兼并六国及岭南设郡后的年例",
      regionalCamera:camera("empire",territory,[113.5,33,1.08]),
      heading:"从县衙的往来文书，转向天子巡行的车队",
      when:"前221年至前210年 · 秦统一后",area:"迁陵 · 咸阳 · 岭南",sites:["qianling","xianyang","lingnan"],
      opening:"离开湘西迁陵，把地图拉回秦都咸阳。再往东看巡行的地方。",
      spoken:[
        say("上一站在湘西迁陵，县衙把来往的文书留在了木简上。现在，从一个县拉回秦朝全图。","context"),
        say("看地图西侧的咸阳。那里是秦都。地方由郡、县官按朝廷法令办事。秦又往南，越过南岭设郡。","context"),
        say("天下的命令从咸阳发出。可十一年后，皇帝在外巡行，最要紧的消息却没有先送回咸阳。","question"),
      ],
      actions:[
        point("湘西迁陵","qianling"),
        mark("湘西迁陵","qianling","tablet","上篇 · 迁陵县文书","户籍、口粮和往来公文","memory","里耶秦简","迁陵县档案"),
        point("西侧的咸阳","xianyang"),
        mark("西侧的咸阳","xianyang","fort","咸阳 · 秦朝的都城","六国旧地纳入秦的郡县","geography","秦统一","咸阳为都"),
        point("越过南岭","lingnan"),
        mark("越过南岭","lingnan","fort","岭南 · 秦朝设郡","范围取约前210年例","geography","向岭南","越岭设郡"),
      ],
      sources:[annals,places.qianling.source],
    },
    {
      phase:"action",map:"qin",segment:2,regionalCamera:camera("east",journey,[116.3,36.2,1.32]),
      heading:"巡行走到沙丘，扶苏人在西北的上郡",
      when:"前210年 · 最后一次巡行",area:"琅邪 → 沙丘 · 上郡",sites:["langya","shaqiu","shangjun"],
      opening:"先向东找巡行车队，再向西找扶苏和蒙恬。",
      caption:"末次巡行仅标所涉方位 · 沙丘为区域约位",
      spoken:[
        say("始皇最后一次出巡，北行时经过海边的琅邪。随驾的有丞相李斯，还有始皇的儿子胡亥。赵高经手皇帝的印玺。"),
        say("始皇途中病重。《史记》说，他让人封好一封信，召长子扶苏回咸阳会丧。信还没送出，始皇在沙丘去世。"),
        say("扶苏为什么不在车队里？从沙丘往西看，陕北有个上郡。扶苏先前因进谏被派去那里，负责监督蒙恬的守边军队。"),
      ],
      actions:[
        point("海边的琅邪","langya"),
        mark("海边的琅邪","langya","cart","琅邪 · 巡行经过海边","李斯、胡亥随行；赵高经手印玺","geography","琅邪","海边巡行"),
        route("最后一次出巡",["langya","shaqiu"],"琅邪至沙丘 · 巡行方向","planned","cart"),
        point("始皇在沙丘","shaqiu"),
        mark("始皇在沙丘","shaqiu","letter","沙丘 · 召扶苏的信没发出","《史记》载始皇在此去世","ink","沙丘","始皇去世"),
        point("陕北有个上郡","shangjun"),
        mark("陕北有个上郡","shangjun","soldier","上郡 · 扶苏监督蒙恬军","今陕北一带，军中具体地点未详","geography","上郡","扶苏在边"),
        cueView("陕北有个上郡","沙丘在东，上郡在西。始皇与长子隔着关东和太行。",[112.8,37.3,1.32]),
      ],
      sources:[annals,liSi,shaqiuStudy,yulin],
    },
    {
      phase:"action",map:"qin",segment:2,regionalCamera:camera("order",north,[113.8,37.8,1.30]),
      heading:"沿途还在送饭，送往边军的信已经换了",
      when:"前210年 · 沙丘秘不发丧",area:"沙丘 → 上郡",sites:["shaqiu","shangjun"],
      opening:"一封信没有发出，另一封盖上皇帝印玺送往上郡。",
      caption:"按《史记》讲述 · 虚线表示传令方向",
      spoken:[
        say("按《史记》的说法，李斯担心皇帝死在外面会引发变乱，暂不发丧。沿途照常给车里送饭。百官来奏事，车里的近侍仍代为答复。"),
        say("赵高先说动胡亥。他又劝李斯，说扶苏若即位，蒙恬可能接替他的相位。李斯最终同意。"),
        say("三人扣下原信，假称受了始皇遗诏，立胡亥为太子。另一封信盖了皇帝的印玺，命扶苏和蒙恬自尽。使者带着它去了上郡。"),
      ],
      actions:[
        point("暂不发丧","shaqiu"),
        mark("沿途照常给车里送饭","shaqiu","cart","车队照走 · 死讯扣下","送饭与奏事仍照常进行","ink","车队","暂不发丧"),
        mark("赵高先说动胡亥","shaqiu","person","赵高、胡亥、李斯","《史记》记三人参与改立","ink","沙丘","改立太子"),
        {type:"focus-clear",cue:"使者带着它去了上郡"},
        route("使者带着它去了上郡",["shaqiu","shangjun"],"向西传令 · 上郡接诏","envoy","letter",2400),
        point("使者带着它去了上郡","shangjun"),
        cueView("另一封信盖了皇帝的印玺","车队里扣下的是死讯。边军收到的是一封盖了皇帝印玺的命令。",[112.5,35.6,1.18]),
      ],
      sources:[annals,liSi],
    },
    {
      phase:"action",map:"qin",segment:2,regionalCamera:camera("north",north,[110.05,38,2.03]),
      heading:"扶苏照办，蒙恬还想查问",
      when:"前210年起 · 上郡接诏",area:"上郡 · 今陕北一带",sites:["shangjun"],
      opening:"同一封诏书，扶苏与蒙恬作了两种选择。",
      caption:"点位仅指上郡一带 · 军营与阳周囚所均不精确落点",
      spoken:[
        say("《李斯列传》说，使者拆开诏书，扶苏看后落泪。蒙恬拦住他。皇帝在外，只来了一位使者，怎么知道这封诏书是真的？"),
        say("蒙恬劝他再请示一遍，扶苏仍自尽了。蒙恬拒绝领死，被关在阳周。信上还写着，要把军队交给副将王离。"),
        say("《蒙恬列传》接着写，胡亥做了皇帝，又派人到阳周传令。蒙恬申辩也没能让使者改命，最后服药自尽。","resolution"),
      ],
      actions:[
        point("使者拆开诏书","shangjun"),
        mark("蒙恬拦住他","shangjun","letter","蒙恬 · 请求再核问","只来了一位使者","ink","蒙恬","请再查问"),
        mark("扶苏仍自尽了","shangjun","person","扶苏 · 奉诏自尽","蒙恬没有照办，被囚阳周","loss","扶苏","奉诏自尽"),
        mark("又派人到阳周","shangjun","soldier","蒙恬 · 在阳周去世","胡亥即位后再遣使者","loss","阳周","狱中结局"),
      ],
      sources:[liSi,meng,yulin],
    },
    {
      phase:"action",map:"qin",segment:2,regionalCamera:camera("return",north,[111.3,38.4,1.32]),
      heading:"车过井陉、经九原，回咸阳才公布死讯",
      when:"前210年 · 咸阳发丧",area:"沙丘 → 井陉 → 九原 → 咸阳",sites:["shaqiu","jingxing","jiuyuan","xianyang"],
      opening:"沿已知节点看车队怎样回到秦都，再对读另一份古书。",
      caption:"车队所经节点据《史记》 · 连线示意",
      spoken:[
        say("再回到那支车队。按《秦始皇本纪》，它从沙丘走井陉，过太行，到北边的九原，再沿直道南下。回到咸阳以后，才公布始皇死讯。"),
        say("胡亥即位，成为秦二世。北大藏西汉竹书《赵正书》另有一说。它写的是始皇病重时，李斯等人请立胡亥，始皇答应了。"),
        say("两种记载都写到胡亥继位，对是谁作的决定却说法不同。今天还不能从这两种说法里还原沙丘的全部经过。","memory"),
      ],
      actions:[
        point("从沙丘走井陉","shaqiu","jingxing","jiuyuan","xianyang"),
        route("从沙丘走井陉",["shaqiu","jingxing","jiuyuan","xianyang"],"井陉 → 九原 → 秦直道南返","planned","cart",6400),
        mark("回到咸阳以后","xianyang","fort","咸阳 · 公布始皇死讯","胡亥继位为秦二世","geography","回咸阳","胡亥继位"),
        cueView("回到咸阳以后","沿已知节点连线。九原再向南，抵达关中的咸阳。",[109.5,36.3,1.48]),
        mark("《赵正书》另有一说","xianyang","tablet","《赵正书》与《史记》","两种传述对继位授权的记法不同","memory","《赵正书》","另有记载"),
      ],
      sources:[annals,roadway,bamboo],
    },
    {
      phase:"aftermath",map:"qin",segment:2,
      regionalCamera:camera("ending",middle,[112.8,34.3,1.27]),
      heading:"咸阳仍在征人，视线向东转到大泽乡",
      when:"前209年 · 秦二世元年",area:"咸阳 · 大泽乡",
      sites:["xianyang","daze"],
      opening:"从关中的咸阳向东看。大泽乡在今天安徽宿州一带。",
      caption:"约前210年秦疆作底 · 大泽乡标所在区域",
      spoken:[
        say("胡亥即位后，朝廷继续征发人力、调运粮草。把地图从咸阳向东移，找到今天安徽宿州一带的大泽乡。","resolution"),
        say("前二百零九年，一队被征去戍边的人走到这里。陈胜和吴广后来借扶苏的名义号召众人。沙丘那封信里的名字，在史书记下的起事中再次出现。","memory"),
        say("下一篇就从这群戍卒讲起。出了咸阳的命令，为什么到了大泽乡，就执行不下去了？","question"),
      ],
      actions:[
        point("朝廷继续征发人力","xianyang"),
        point("安徽宿州一带","daze"),
        cueView("从咸阳向东移","从秦都向东看今天的安徽宿州一带。",[114.2,34.1,1.24]),
        mark("走到这里","daze","soldier","大泽乡 · 戍卒经过","陈胜和吴广在这支队里","ink","大泽乡","戍卒经过"),
      ],
      relatedStories:[link("tour-dazexiang","大泽乡起事")],
      sources:[annals,chen],
    },
  ],{eraLabel:"秦汉",shortLabels:true});
}
