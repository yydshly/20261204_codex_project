import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {runInNewContext} from "node:vm";
import {buildSeries,frameAt,marks} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series.mjs";
import {anxiBeitingId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/anxi-beiting-episode.mjs";
import {luoyangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/luoyang-episode.mjs";
import {liYuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/li-yu-episode.mjs";
import {yangYeId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yang-ye-episode.mjs";
import {chanzhouId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/chanzhou-episode.mjs";
import {fanEstateId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/fan-estate-episode.mjs";
import {zhengXiaId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zheng-xia-episode.mjs";
import {zongZeId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zong-ze-episode.mjs";
import {yueWithdrawalId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yue-fei-withdrawal-episode.mjs";
import {diaoyuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/diaoyucheng-episode.mjs";
import {yashanId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yashan-episode.mjs";
import {wenTianxiangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/wen-tianxiang-episode.mjs";
import {huangDaopoId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/huang-daopo-episode.mjs";
import {fangXiaoruId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/fang-xiaoru-episode.mjs";
import {yuQianId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yu-qian-episode.mjs";
import {panJixunId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/pan-jixun-episode.mjs";
import {suzhouFiveId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/suzhou-five-episode.mjs";
import {xuJingwenId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/xu-jingwen-episode.mjs";
import {jiangyinId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/jiangyin-episode.mjs";
import {daiMingshiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/dai-mingshi-episode.mjs";
import {guanChenId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/guan-chen-episode.mjs";
import {linJueminId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/lin-juemin-episode.mjs";
import {songJiaorenId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/song-jiaoren-episode.mjs";
import {palaceRelicsId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/palace-relics-episode.mjs";
import {liandaId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/lianda-episode.mjs";
import {lisbonMaruId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/lisbon-maru-episode.mjs";
import {dachenId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/dachen-episode.mjs";
import {dengJiaxianId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/deng-jiaxian-episode.mjs";
import {veteransReturnId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/veterans-return-episode.mjs";
import {zhangGuimeiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zhang-guimei-episode.mjs";
import {yingxiuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yingxiu-episode.mjs";
import {huangDanianId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/huang-danian-episode.mjs";
import {biganId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/bigan-episode.mjs";
import {wuZixuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/wu-zixu-episode.mjs";
import {shangYangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/shang-yang-episode.mjs";
import {liMuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/li-mu-episode.mjs";
import {changshanId,suiyangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/anshi-cities-episode.mjs";
import {xuanzangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/xuanzang-episode.mjs";
import {liuYuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/liu-yu-episode.mjs";
import {zuTiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zu-ti-episode.mjs";
import {jiKangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/ji-kang-episode.mjs";
import {gengGongId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/geng-gong-episode.mjs";
import {suWuLiLingId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/su-wu-li-ling-episode.mjs";
import {qinLetterId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/qin-letter-episode.mjs";
import {themes} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series-themes.mjs";

const site=new URL("../../../docs/003-huaxia-yinanping/yinanping/",import.meta.url);
const read=path=>readFileSync(new URL(path,site),"utf8");
const json=path=>JSON.parse(read(path));
const stops=json("data/tour/tour-stops.json");
const {scenes}=json("data/tour/tour-scenes.json");
const chapterData=json("data/tour/tour-chapters.json");
const catalog=json("overview/catalog.json");
const directedPhases={
  "emotion-exp-jia-yi":["opening","action","action","action","action","resolution","aftermath"],
  "emotion-early-tiying-petition":["opening","action","action","action","resolution","aftermath","aftermath"],
  "emotion-v3-tang-feifan":["opening","opening","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "guard-modern-shangganling":["opening","opening","action","action","action","resolution","resolution","aftermath","aftermath"],
  "emotion-v4-liang-city-wall":["opening","opening","action","action","resolution","action","action","aftermath","aftermath"],
  "emotion-modern-yang-qiu":["opening","opening","action","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-folk-tomb-keepers":["opening","opening","action","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-exp-qian-xuesen":["opening","opening","action","action","action","resolution","resolution","aftermath","aftermath"],
  "emotion-ed-abing":["opening","opening","action","action","action","resolution","aftermath","aftermath"],
  "emotion-fl-yu-jie":["opening","action","action","action","action","resolution","aftermath"],
  "guard-yuan-linan":["opening","action","action","action","action","resolution","aftermath"],
  "emotion-v4-zheng-sixiao":["opening","action","action","resolution","aftermath"],
  "emotion-v4-xie-fangde":["opening","action","action","action","resolution","aftermath"],
  "emotion-v4-zhao-mengfu":["opening","action","action","action","resolution","aftermath"],
  "emotion-v4-dou-e":["opening","action","action","action","resolution","aftermath"],
  "emotion-middle-deng-letter":["opening","action","action","action","resolution","aftermath"],
  "guard-yuan-anqing":["opening","action","action","action","action","action","resolution","aftermath"],
  "civilian-yuan-wang-qingfu":["opening","action","action","resolution","resolution","aftermath"],
  "emotion-fl-wang-yangming":["opening","action","action","action","action","resolution","resolution","aftermath"],
  "emotion-v4-gui-youguang":["opening","action","action","action","action","resolution","aftermath"],
  "emotion-v4-yang-jisheng":["opening","action","action","action","action","action","resolution","aftermath"],
  "guard-mq-taizhou":["opening","action","action","action","action","action","resolution","resolution","aftermath"],
  "emotion-exp-hai-rui":["opening","action","action","action","action","action","resolution","resolution","aftermath"],
  "emotion-horizon-qin-liangyu":["opening","action","action","action","action","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-treachery-late-ming":["opening","action","action","action","action","aftermath","action","resolution","aftermath","aftermath"],
  "emotion-v4-xiong-tingbi":["opening","action","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-folk-she-guardian":["opening","action","action","action","action","action","aftermath","aftermath","aftermath"],
  "guard-mq-ningyuan":["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-zuo-shi":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "civilian-late-liaodong-refugees":["opening","action","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-sent-xu-guangqi":["opening","action","action","action","action","action","action","aftermath","aftermath"],
  "emotion-folk-ge-cheng":["opening","action","action","action","resolution","aftermath","aftermath"],
  "emotion-horizon-zhang-juzheng":["opening","action","action","action","action","action","resolution","resolution","aftermath"],
  "guard-middle-yu-qian-beijing":["opening","action","action","action","action","action","resolution","aftermath"],
  "emotion-exp-lu-you":["opening","action","action","resolution","aftermath","aftermath"],
  "emotion-v4-lu-you-shen-garden":["opening","action","action","resolution","aftermath"],
  "emotion-v4-liang-zhu":["opening","action","action","action","action","aftermath"],
  "emotion-hero-xin-qiji":["opening","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-treachery-qin-hui":["opening","action","action","action","action","resolution","aftermath","aftermath"],
  "li-qingzhao-jinshi":["opening","action","action","action","action","action","action","aftermath"],
  "emotion-ed-bazi-army":["opening","action","action","action","action","action","action","aftermath"],
  "su-shi-huangzhou-writing":["opening","action","action","action","action","action","aftermath"],
  "emotion-v4-su-shi-wang-fu":["opening","action","action","action","action","aftermath"],
  "emotion-exp-di-qing":["opening","action","action","action","action","action","action","aftermath","aftermath"],
  "emotion-ed-bi-sheng":["opening","action","action","action","action","action","aftermath"],
  "guard-medieval-two-capitals":["opening","action","action","action","action","action","action","aftermath","aftermath"],
  "emotion-sent-bai-yuan":["opening","action","action","action","action","action","action","aftermath","aftermath"],
  "emotion-early-liu-liu-farewell":["opening","action","action","action","action","action","aftermath","aftermath"],
  "emotion-horizon-zhang-yichao":["opening","action","action","action","action","action","action","aftermath","aftermath"],
  "emotion-fl-hehuang-elders":["opening","action","action","action","action","action","action","aftermath","aftermath"],
  "emotion-fl-cao-yijin":["opening","action","action","action","action","action","aftermath"],
  "emotion-folk-dunhuang-scribes":["opening","action","action","action","action","action","aftermath","aftermath","aftermath"],
  "guard-five-jianzhou-945":["opening","action","action","action","action","action","aftermath","aftermath","aftermath"],
  "civilian-dunhuang-womens-association":["opening","action","action","action","action","action","aftermath"],
  "emotion-horizon-chai-rong":["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-li-yu":["opening","action","action","action","action","aftermath","aftermath"],
  "emotion-ed-nan-jiyun":["opening","action","action","action","action","aftermath","aftermath"],
  "emotion-v4-mawei":["opening","context","action","action","action","aftermath","aftermath","aftermath","aftermath"],
  "emotion-v4-gao-feng-tongguan":["opening","context","action","action","action","action","action","aftermath","aftermath"],
  "emotion-exp-du-fu":["opening","context","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-xiang-yu-wujiang":["opening","action","action","action","action","aftermath"],
  "tour-dazexiang":["opening","action","action","action","action","aftermath"],
  "tour-qin-liye":["opening","action","action","action","action","aftermath"],
  "emotion-treachery-zhao-gao":["opening","action","action","action","action","aftermath"],
  "chu-han-struggle":["opening","action","action","action","action","action","action","aftermath"],
  "emotion-folk-tian-heng":["opening","action","action","action","action","action","aftermath"],
  "emotion-v4-han-xin":["opening","action","action","action","action","action","aftermath"],
  "emotion-horizon-chao-cuo":["opening","action","action","action","action","action","aftermath"],
  "emotion-exp-zhou-yafu":["opening","action","action","action","action","action","aftermath","aftermath"],
  "civilian-han-ganfu":["opening","action","action","action","action","aftermath","aftermath"],
  "emotion-ed-ji-an":["opening","action","action","action","aftermath","aftermath"],
  "guard-ancient-wei-qing":["opening","action","action","action","aftermath","aftermath"],
  "guard-ancient-huo-qu-bing":["opening","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-hero-li-guang":["opening","action","action","action","action","aftermath","aftermath"],
  "sima-qian-shiji":["opening","action","action","action","action","aftermath","aftermath"],
  "emotion-sent-juyan-clerks":["opening","action","action","action","action","aftermath","aftermath"],
  "emotion-hero-chen-tang":["opening","action","action","action","action","action","aftermath","aftermath"],
  "emotion-fl-wang-zhaojun":["opening","action","action","action","aftermath","aftermath","aftermath","aftermath"],
  "emotion-early-li-shan-care":["opening","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-exp-ma-yuan":["opening","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-early-meng-guang-home":["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-fl-fan-qiang":["opening","action","action","action","action","aftermath","aftermath"],
  "garrison-ban-chao-return":["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-early-bao-chu-family":["opening","action","action","action","aftermath","aftermath"],
  "emotion-exp-zhouyu-guojia":["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-horizon-cai-wenji":["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  "guard-early-jiangling":["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-cao-zhi":["opening","action","action","action","aftermath","aftermath"],
  "guard-ancient-wuzhangyuan":["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-ed-northern-forts":["opening","action","action","action","action","action","action","aftermath"],
  "emotion-v4-jiang-wei":["opening","action","action","action","action","action","aftermath","aftermath"],
  "emotion-hero-liu-kun":["opening","action","action","action","action","action","aftermath"],
  "guard-ancient-feishui":["opening","action","action","action","action","action","aftermath"],
  "emotion-sent-tao-yuanming":["opening","action","action","action","memory","aftermath"],
  "emotion-v4-tan-daoji":["opening","action","action","action","action","action","aftermath"],
  "emotion-folk-mulan-fubing":["opening","context","action","action","action","memory","aftermath"],
  "emotion-hero-hulu-guang":["opening","action","action","action","action","action","aftermath"],
  "emotion-exp-gao-changgong":["opening","action","action","action","action","action","aftermath"],
  "emotion-sent-wang-bo":["opening","context","action","action","action","action","aftermath"],
  "emotion-treachery-li-yang":["opening","context","action","action","action","action","action","aftermath","aftermath"],
  "emotion-sent-libai-gaoshi":["opening","context","action","action","action","action","action","aftermath","aftermath"],
  "emotion-fl-jianzhen":["opening","context","action","action","action","action","action","action","aftermath","aftermath"],
  "expansion-shu-han-successors":["opening","action","action","action","action","action","action","aftermath"],
  "emotion-sent-cao-mao":["opening","action","action","action","aftermath","aftermath","aftermath","aftermath"],
  "emotion-v4-boyi-shuqi":["opening","action","action","aftermath","aftermath"],
  "emotion-v4-zhou-zhaowang":["opening","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-yu-ding-soldiers":["opening","action","action","action","aftermath","aftermath"],
  "emotion-v4-shao-gong":["opening","action","action","action","action","aftermath"],
  "emotion-folk-xian-gao":["opening","action","action","action","aftermath","aftermath"],
  "emotion-v4-zhao-orphan":["opening","action","action","aftermath","aftermath","aftermath"],
  "civilian-spring-qi-liang-wife":["opening","action","action","aftermath","aftermath","aftermath"],
  "emotion-fl-confucius":["opening","action","action","action","action","aftermath","aftermath"],
  "emotion-v3-yurang-houying":["opening","action","action","context","action","action","aftermath","aftermath"],
  "emotion-v4-niulang-zhinu":["opening","action","aftermath"],
  "emotion-v4-jingwei":["opening","action","aftermath"],
  "emotion-v4-kuafu":["opening","action","aftermath"],
  "emotion-exp-lianpo":["opening","action","action","aftermath"],
  "qu-yuan-poetry":["opening","action","action","aftermath"],
  "emotion-v4-bai-qi":["opening","action","action","aftermath"],
  "perspective-dujiangyan":["opening","action","action","aftermath"],
  "jing-ke-qin":["opening","action","action","aftermath"],
  [biganId]:["opening","action","action","aftermath","aftermath"],
  [wuZixuId]:["opening","action","action","action","action","aftermath","aftermath"],
  [shangYangId]:["opening","action","action","action","action","action","aftermath"],
  [liMuId]:["opening","action","action","action","action","aftermath"],
  [changshanId]:["opening","action","action","action","aftermath"],
  [suiyangId]:["opening","action","action","action","action","context","action","action","action","action","aftermath"],
  [xuanzangId]:["opening","context","context","context","action","action","action","action","action","action","aftermath"],
  [liuYuId]:["opening","context","context","action","action","action","action","action","action","aftermath"],
  [zuTiId]:["opening","action","action","action","action","action","action","action","aftermath"],
  [jiKangId]:["opening","action","action","action","action","action","action","aftermath"],
  [gengGongId]:["opening","action","action","action","action","action","action","aftermath"],
  [suWuLiLingId]:["opening","action","action","action","action","action","aftermath"],
  [qinLetterId]:["opening","action","action","action","action","aftermath"],
  [chanzhouId]:["opening","action","action","action","action","action","aftermath","aftermath","aftermath"],
  [fanEstateId]:["opening","action","action","action","action","action","aftermath","aftermath"],
  [zhengXiaId]:["opening","action","action","action","action","aftermath","aftermath"],
  [zongZeId]:["opening","action","action","action","action","action","aftermath","aftermath","aftermath"],
  [yueWithdrawalId]:["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  [diaoyuId]:["opening","action","action","action","action","action","aftermath","aftermath","aftermath","aftermath"],
  [yashanId]:["opening","action","action","action","action","action","action","aftermath","aftermath"],
  [wenTianxiangId]:["opening","action","action","action","action","action","action","aftermath","aftermath"],
  [huangDaopoId]:["opening","action","action","action","action","action","aftermath","aftermath"],
  [fangXiaoruId]:["opening","action","action","action","action","action","action","action","action","aftermath"],
  [yuQianId]:["opening","action","action","action","action","action","action","action","aftermath","aftermath"],
  [panJixunId]:["opening","action","action","action","action","action","action","aftermath","aftermath"],
  [suzhouFiveId]:["opening","action","action","action","aftermath"],
  [xuJingwenId]:["opening","action","action","action","aftermath"],
  "emotion-sent-song-yingxing":["opening","action","action","action","action","action","action","aftermath"],
  "emotion-hero-lu-xiangsheng":["opening","action","action","action","action","action","action","action","aftermath"],
  "emotion-ed-jiading-1645":["opening","action","action","action","action","action","action","action","aftermath"],
  "city-yangzhou":["opening","action","action","action","action","action","action","action","aftermath"],
  "emotion-sent-chongzhen":["opening","action","action","action","action","action","action","aftermath"],
  "civilian-ming-wu-youxing":["opening","action","action","action","action","action","action","action","aftermath"],
  [jiangyinId]:["opening","action","action","action","action","action","aftermath"],
  "emotion-fl-gu-yanwu":["opening","action","action","action","action","action","action","aftermath","aftermath"],
  "emotion-hero-xia-wanchun":["opening","action","action","action","action","aftermath","aftermath"],
  "emotion-hero-li-dingguo":["opening","action","action","action","action","action","action","aftermath","aftermath","aftermath"],
  "guard-mq-zeelandia":["opening","action","action","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-huang-zongxi":["opening","action","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-liu-rushi":["opening","action","action","action","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-zhang-huangyan":["opening","action","action","action","action","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-nalan-lushi":["opening","action","action","action","aftermath","aftermath","aftermath"],
  "emotion-v4-cao-xueqin":["opening","action","action","action","action","action","aftermath","aftermath","aftermath"],
  "civilian-qing-chen-yun":["opening","action","action","action","action","action","action","aftermath","aftermath"],
  "emotion-qing-xie-hailu":["opening","action","action","action","action","action","aftermath"],
  "emotion-exp-lin-zexu":["opening","action","action","action","action","action","action","action","aftermath","aftermath"],
  "guard-mq-western-campaign":["opening","action","action","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-late-qing-iron-tears":["opening","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-v4-chinese-exclusion":["opening","action","action","action","action","action","resolution","aftermath","aftermath"],
  "guard-mq-zhennan":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-exp-zuo-baogui":["opening","action","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-ed-zhan-tianyou":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-horizon-qiu-jin":["opening","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-sent-qiaopi":["opening","action","action","action","resolution","aftermath","aftermath"],
  "emotion-v3-wu-liande":["opening","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-ed-burma-road":["opening","action","action","resolution","action","aftermath","aftermath","aftermath"],
  "emotion-v4-tong-zhao-nanyuan":["opening","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-horizon-sichuan-army":["opening","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "civilian-republic-henan-famine-railway":["opening","action","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-v4-jiang-zhuyun":["opening","opening","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-folk-wheelbarrow":["opening","opening","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-v4-liu-hulan":["opening","opening","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-v4-wen-yiduo":["opening","action","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-horizon-chang-shuhong":["opening","action","action","action","action","action","action","action","action","resolution","aftermath"],
  "expedition-burma":["opening","action","action","action","action","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-fl-jizhong-tunnels":["opening","action","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-exp-zuo-quan":["opening","action","action","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-v4-langyashan":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-v4-zhang-zizhong":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-hero-yang-jingyu":["opening","action","action","action","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-ed-nanqiao-drivers":["opening","action","action","action","action","action","action","action","action","resolution","aftermath","aftermath"],
  "guard-modern-taierzhuang":["opening","action","action","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-sent-lu-zuofu":["opening","action","action","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-hero-chen-huaimin":["opening","action","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-fl-eight-women":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-exp-wang-mingzhang":["opening","action","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "civilian-republic-nanjing-evidence-album":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath"],
  "guard-modern-sihang":["opening","action","action","resolution","aftermath","aftermath","aftermath","aftermath","aftermath"],
  "emotion-hero-zhao-yiman":["opening","action","action","action","resolution","aftermath","aftermath"],
  "emotion-exp-fang-zhimin":["opening","action","action","action","action","resolution","aftermath"],
  "emotion-exp-ji-hongchang":["opening","action","action","action","resolution","aftermath"],
  "emotion-v4-wang-guowei":["opening","action","action","action","resolution","aftermath","aftermath"],
  "emotion-republic-shen-embroidery":["opening","action","action","action","action","resolution","aftermath"],
  "emotion-v4-angel-island":["opening","action","action","action","action","aftermath","aftermath"],
  "emotion-sent-guangxu":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-horizon-tan-sitong":["opening","action","action","action","action","action","resolution","aftermath","aftermath"],
  "guard-mq-liugongdao":["opening","action","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-sent-zhang-jian":["opening","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-ed-taiwan-1895":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-hero-deng-shichang":["opening","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-fl-zuogong-willow":["opening","action","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-ed-guo-songtao":["opening","action","action","action","action","action","resolution","aftermath"],
  "emotion-v4-shi-dakai":["opening","action","action","action","action","action","action","resolution","aftermath"],
  "emotion-v4-yuanmingyuan":["opening","action","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath","aftermath"],
  "emotion-folk-wu-xun":["opening","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-ed-wei-yuan":["opening","action","action","action","action","action","resolution","aftermath"],
  "civilian-late-zhenjiang-1842":["opening","action","action","action","action","action","aftermath","aftermath"],
  [daiMingshiId]:["opening","action","action","action","action","action","aftermath"],
  [guanChenId]:["opening","action","action","action","action","action","action","action","aftermath"],
  [linJueminId]:["opening","action","action","action","action","action","action","action","aftermath"],
  [songJiaorenId]:["opening","action","action","action","action","action","action","action","aftermath"],
  [palaceRelicsId]:["opening","action","action","action","action","action","action","action","action","aftermath"],
  [lisbonMaruId]:["opening","action","action","action","action","action","action","aftermath"],
  [dachenId]:["opening","action","action","action","action","action","action","aftermath"],
  [dengJiaxianId]:["opening","action","action","action","action","action","aftermath"],
  "civilian-modern-duguima":["opening","opening","action","action","resolution","resolution","aftermath"],
  "emotion-ed-saihanba-hongqi":["opening","action","action","resolution","resolution","action","action","action","action","aftermath"],
  "emotion-modern-yu-min":["opening","action","action","action","action","resolution","action","aftermath"],
  "emotion-exp-jiao-yulou":["opening","opening","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-v4-yu-you-ren":["opening","opening","action","action","action","action","resolution","aftermath"],
  "emotion-ed-yuan-longping":["opening","opening","action","action","action","action","action","action","resolution","aftermath"],
  "emotion-sent-third-front":["opening","opening","opening","action","action","action","action","resolution","aftermath"],
  "emotion-modern-guo-yonghuai":["opening","opening","action","action","action","action","resolution","aftermath"],
  "emotion-v4-tangshan-earthquake":["opening","opening","action","action","action","resolution","aftermath","aftermath","aftermath","aftermath"],
  "emotion-modern-liu-gaokao":["opening","opening","action","action","action","resolution","aftermath","aftermath"],
  "emotion-modern-chen-typesetting":["opening","opening","action","action","resolution","action","aftermath","aftermath"],
  "emotion-sent-rural-teacher":["opening","opening","action","action","resolution","action","aftermath","aftermath"],
  "emotion-folk-wang-shunyou":["opening","opening","action","action","resolution","aftermath","aftermath","aftermath"],
  "civilian-modern-kaishan-island":["opening","opening","action","action","action","action","resolution","aftermath","aftermath"],
  "emotion-modern-huang-xuhua":["opening","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-exp-nan-rendong":["opening","opening","action","action","resolution","aftermath","aftermath"],
  "emotion-modern-wang-wei":["opening","action","action","resolution","aftermath","aftermath","aftermath"],
  "emotion-modern-sun-zhigang-2003":["opening","action","action","action","action","resolution","aftermath","aftermath"],
  [veteransReturnId]:["opening","action","action","action","action","action","action","aftermath"],
  [zhangGuimeiId]:["opening","action","action","action","action","action","aftermath"],
  [yingxiuId]:["opening","action","action","action","action","action","aftermath"],
  [huangDanianId]:["opening","action","action","action","action","action","aftermath"],
  [liandaId]:["opening","action","action","action","action","action","action","action","action","aftermath"],
  [yangYeId]:["opening","action","action","action","action","action","action","aftermath","aftermath"],
  [liYuId]:["opening","action","action","action","action","aftermath","aftermath","aftermath"],
  [luoyangId]:["opening","action","action","action","action","aftermath","aftermath","aftermath"],
};
const guide={window:{}};
for(const [,path] of read("tour-paper.html").matchAll(/<script defer src="(\.\.\/geography\/[^"]+)"/gu)){
  if(["territory-map.js","territory-embed.js"].some(name=>path.endsWith(name)))continue;
  runInNewContext(read(path),guide,{filename:path});
}
const cues=new Set(guide.window.TERRITORY_GUIDE_SECTIONS.flatMap(section=>section.cues.map(cue=>cue.id)));
const series=buildSeries(chapterData,stops,scenes,catalog);
const actual=series.units.filter(unit=>unit.kind==="story"&&!unit.story.supplemental);
assert.equal(actual.length,252);
assert.deepEqual([...actual].sort((a,b)=>a.story.order-b.story.order).map(unit=>unit.key),stops.map(story=>story.story_id));
const supplements=series.units.filter(unit=>unit.story?.supplemental);
assert.deepEqual(supplements.map(unit=>unit.key),["tour-qin-liye","tour-dazexiang"]);
assert.equal(series.byStory.size,Object.keys(catalog).length+supplements.length);
assert.equal(actual.filter(unit=>unit.featureShots.length>1).length,32);
assert.equal(series.chapters.filter(chapter=>chapter.eras).length,9);
for(const chapter of series.chapters.filter(chapter=>chapter.eras)){
  const entries=actual.filter(unit=>unit.chapter.id===chapter.id);
  assert.equal(entries.length,chapter.story_count);
  assert(entries.every(entry=>entry.theme.title));
  const markers=series.units.filter(unit=>unit.kind==="thread"&&unit.chapter.id===chapter.id);
  assert.equal(markers.length,themes[chapter.id].length);
  assert(entries.every((entry,i)=>!i||entry.story.year>=entries[i-1].story.year));
  assert.equal(series.units.find(unit=>unit.key===chapter.id+"-end").dots.length,entries.length);
}
for(const unit of [...actual,...supplements]) {
  assert(marks[unit.story.mark],unit.key);
  assert(unit.frames.every(frame=>frame.shot.narration&&!/（015）/u.test(frame.shot.narration)),unit.key);
  const {frames,featureShots}=unit;
  assert.equal(frames[0].shot.phase,"opening",unit.key);
  const last=frames.at(-1).shot;
  assert.equal(last.phase,"aftermath",unit.key);
  assert(unit.story.episode.sources.length,unit.key);
  if(directedPhases[unit.key]){
    assert.deepEqual(frames.map(({shot})=>shot.phase),directedPhases[unit.key]);
    assert(frames.every(({shot})=>shot.sources.length>=(unit.key===yueWithdrawalId?1:2)&&shot.spoken.length),unit.key);
    assert(last.spoken.some(line=>line.kind==="memory"));
  }else{
    assert.equal(frames.length,featureShots.length+2,unit.key);
    assert(frames.slice(1,-1).every(({shot},i)=>shot.phase==="action"&&
      (shot.originalOrder===i || (unit.key===anxiBeitingId && shot.originalOrder===undefined && shot.sources?.length))),unit.key);
    assert(last.outcome&&last.memory,unit.key);
  }
  if(featureShots.length===1)assert.equal(featureShots[0].map,unit.story.map_id,unit.key);
  if(unit.story.event_place.off_map)assert(unit.frames.every(frame=>!frame.shot.camera?.center),unit.key);
}
for(const [i,frame] of series.frames.entries()){
  assert(cues.has(frame.shot.map),frame.shot.map);
  if(frame.shot.next_map)assert(cues.has(frame.shot.next_map),frame.shot.next_map);
  assert.equal(frame.start,series.frames[i-1]?.end??0);
  assert.equal(frameAt(series,frame.start),frame);
}
assert.equal(series.units[0].dots.length,252);
assert(series.units.at(-1).dots.length>=252);
const homepage=read("index.html");
assert(homepage.includes('href="tour.html">地图导览'));
const tourPage=read("tour.html");
const playbackMenu=tourPage.match(/<details id="tour-playback-menu"[^>]*>([\s\S]*?)<\/details>/u)?.[1];
assert(playbackMenu?.includes('href="tour.html?mode=overview" data-overview-pace="full">全史地图概览'));
assert(playbackMenu?.includes('href="tour.html?mode=overview&amp;pace=quick" data-overview-pace="quick">历史主线速览'));
assert(playbackMenu?.includes('id="tour-start-all" type="button" disabled>从头连播252篇'));
assert(read("tour-paper.html").includes('href="?mode=stories"'));
assert(read("overview/series-player.mjs").includes('pilot.href="tour-song.html"'));
assert(read("tour-song.html").includes('src="overview/player.mjs"'));
execFileSync(process.execPath,[fileURLToPath(new URL("prepare-series.mjs",import.meta.url)),"--check"]);
console.log("全史地图导览校验通过："+actual.length+" 篇，9 个时代、"+
  series.units.filter(u=>u.kind==="thread").length+" 条线索、32 个重点故事，"+series.frames.length+" 个画面。");
