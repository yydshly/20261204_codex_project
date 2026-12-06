export const anxiBeitingId = "garrison-tang-anxi-beiting";
export const anxiReport = "781年，北庭：安西北庭使者重新向长安通报。";

const locations = {
  anxi:{name:"安西 · 龟兹",coords:[82.96,41.72]},
  beiting:{name:"北庭",coords:[89.18,44.09]},
  xizhou:{name:"西州（今吐鲁番一带）",coords:[89.53,42.85]},
  changan:{name:"长安",coords:[108.94,34.26]},
};
const pins = (...places) => ({type:"light",places});
const focus = (place,beat,symbol,title,detail,fallback=0,tone="ink") => ({type:"focus",place,beat,symbol,title,detail,tone,fallback});
const beitingAftermath = "790年北庭降于吐蕃，守将杨袭古率部退到西州。次年，他随回鹘军出兵，战败后被诱至回鹘牙帐杀害。";
const guoAftermath = "郭昕所在的安西有另外一条时间线，他最后的下落与安西易手的确切时间仍待考。";

export function anxiBeitingEpisode() {
  const scene = {places:locations};
  const shot = (heading,when,area,narration,visual) => ({
    map:"tang-retreat",edition:"result",scene,heading,orientation:{when,area},narration,
    showStoryMarkers:false,time:11000,...visual,
  });
  return [
    shot("郭昕、李元忠：等了十余年的奏报", "肃宗末年至781年", "安西 · 北庭 · 长安",
      "郭昕是郭子仪的侄子，肃宗末年已任四镇留后。他和驻北庭的李元忠多次遣使，十余年未能通报。781年，使者绕经回纥抵达朝廷。唐廷授郭昕安西大都护、李元忠北庭大都护。",{
        originalOrder:0, phase:"opening",
        lensPlaces:["anxi","beiting","changan"],caption:"底色参照800年例 · 781年通报以虚线示意",
        actions:[pins("anxi","beiting","changan"),
          focus("anxi","guo-command","official","安西 · 郭昕","原任四镇留后"),
          {type:"route",paths:[["anxi","changan"]],approximate:true,tone:"dispatch",arc:true,traveler:"letter",travelMs:2450,fallback:300},
          focus("changan","anxi-report","letter","781年，两镇通报抵达","郭昕、李元忠随后获授都护",2400,"message")],
        sources:[["《旧唐书》卷一二〇","https://zh.wikisource.org/zh-hant/舊唐書/卷120"],
          ["《资治通鉴》卷二二七","https://zh.wikisource.org/zh-hant/資治通鑑/卷227"]],
      }),
    shot("朝廷一度想召回两位守将", "784年 · 兴元元年", "长安 · 安西 · 北庭",
      "平定朱泚之乱后，吐蕃向唐廷索取此前约定的土地。唐德宗考虑召回郭昕和李元忠。李泌提醒，远处两镇的将士和居民已经守了多年，最终这次召还和交地都没有实行。",{
        phase:"action",lensPlaces:["anxi","beiting","changan"],caption:"朝廷议两镇去留 · 底色参照800年例",
        actions:[pins("anxi","beiting","changan"),focus("changan","court-debate","book","784年 · 议召两镇守将","李泌反对放弃久守的军民"),
          focus("changan","recall-not-enacted","book","召还、交地未施行","安西、北庭的驻守者仍在当地",2200,"blocked")],
        sources:[["《资治通鉴》卷二三一","https://zh.wikisource.org/zh-hant/資治通鑑/卷231"]],
      }),
    shot("北庭失守，安西守将的结局待考", "790—791年", "北庭 · 西州 · 安西",
      beitingAftermath+guoAftermath,{
        phase:"aftermath",continueAt:"shazhou-uprising",lensPlaces:["anxi","beiting","xizhou"],caption:"箭头示北庭退往西州的方向 · 郭昕去向见史料说明",
        outcome:beitingAftermath,memory:guoAftermath,
        actions:[pins("anxi","beiting","xizhou"),focus("beiting","beiting-falls","fort","790年 · 北庭失守","杨袭古率部退往西州"),
          {type:"route",paths:[["beiting","xizhou"]],approximate:true,tone:"march",arrow:true,traveler:"column",fallback:700},
          focus("xizhou","yang-retreat","soldier","杨袭古退至西州","次年再战，后遇害",2650,"blocked"),
          focus("anxi","guo-unknown","fort","郭昕此后去向待考","北庭失守与安西易手各有时间线",5350,"blocked")],
        sources:[["《唐会要》卷七三","https://zh.wikisource.org/zh-hans/唐會要/卷073#北庭都護府"]],
      }),
  ];
}
