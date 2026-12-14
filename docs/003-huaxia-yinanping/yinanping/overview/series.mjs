import {yuJieEpisode,yuJieId,yuJieTitle} from "./yu-jie-episode.mjs?v=3";
import {shiErEpisode,shiErId,shiErTitle} from "./shi-er-episode.mjs?v=3";
import {shenGardenEpisode,shenGardenId,shenGardenTitle} from "./shen-garden-episode.mjs?v=3";
import {liangZhuEpisode,liangZhuId,liangZhuTitle} from "./liang-zhu-episode.mjs?v=7";
import {xinQijiEpisode,xinQijiId,xinQijiTitle} from "./xin-qiji-episode.mjs?v=2";
import {yueCaseEpisode,yueCaseId,yueCaseTitle} from "./yue-case-episode.mjs?v=2";
import {liQingzhaoEpisode,liQingzhaoId,liQingzhaoTitle} from "./li-qingzhao-episode.mjs?v=1";
import {baziEpisode,baziId,baziTitle} from "./bazi-army-episode.mjs?v=1";
import {huangzhouEpisode,huangzhouId,huangzhouTitle} from "./huangzhou-episode.mjs?v=1";
import {wangFuEpisode,wangFuId,wangFuTitle} from "./wang-fu-episode.mjs?v=2";
import {diQingEpisode,diQingId,diQingTitle} from "./di-qing-episode.mjs?v=3";
import {biShengEpisode,biShengId,biShengTitle} from "./bi-sheng-episode.mjs";
import {clamp,unitAt} from "./timeline.mjs";
import {themes} from "./series-themes.mjs";
import {voiceKey} from "./series-voice.mjs";
import {editYizhou,yizhouId} from "./yizhou-episode.mjs";
import {anxiBeitingEpisode,anxiBeitingId} from "./anxi-beiting-episode.mjs";
import {luoyangId,luoyangEpisode} from "./luoyang-episode.mjs";
import {liYuId,liYuEpisode} from "./li-yu-episode.mjs";
import {liYuAfterJinlingId,liYuAfterJinlingTitle,liYuAfterJinlingEpisode} from "./li-yu-after-jinling-episode.mjs";
import {yangYeId,yangYeEpisode} from "./yang-ye-episode.mjs";
import {chanzhouId,chanzhouEpisode} from "./chanzhou-episode.mjs";
import {fanEstateId,fanEstateEpisode} from "./fan-estate-episode.mjs?v=bi-sheng-1";
import {zhengXiaId,zhengXiaEpisode} from "./zheng-xia-episode.mjs?v=wang-fu-1";
import {zongZeId,zongZeEpisode} from "./zong-ze-episode.mjs";
import {yueWithdrawalId,yueWithdrawalEpisode} from "./yue-fei-withdrawal-episode.mjs";
import {diaoyuId,diaoyuEpisode} from "./diaoyucheng-episode.mjs?v=4";
import {bayanId,bayanEpisode,bayanTitle} from "./bayan-episode.mjs?v=4";
import {yashanId,yashanEpisode} from "./yashan-episode.mjs?v=linan-1";
import {wenTianxiangId,wenTianxiangEpisode} from "./wen-tianxiang-episode.mjs?v=heart-1";
import {zhengSixiaoId,zhengSixiaoEpisode,zhengSixiaoTitle} from "./zheng-sixiao-episode.mjs?v=3";
import {xieFangdeId,xieFangdeEpisode,xieFangdeTitle} from "./xie-fangde-episode.mjs?v=2";
import {huangDaopoId,huangDaopoEpisode} from "./huang-daopo-episode.mjs?v=quehua-1";
import {zhaoMengfuId,zhaoMengfuEpisode,zhaoMengfuTitle} from "./zhao-mengfu-episode.mjs?v=3";
import {douEId,douEEpisode,douETitle} from "./dou-e-episode.mjs?v=3";
import {dengLetterId,dengLetterEpisode,dengLetterTitle} from "./deng-letter-episode.mjs?v=3";
import {anqingId,anqingEpisode,anqingTitle} from "./anqing-episode.mjs?v=1";
import {wangDeedId,wangDeedEpisode,wangDeedTitle} from "./wang-deed-episode.mjs?v=1";
import {fangXiaoruId,fangXiaoruEpisode} from "./fang-xiaoru-episode.mjs";
import {beijingDefenseId,beijingDefenseEpisode,beijingDefenseTitle} from "./beijing-defense-episode.mjs?v=1";
import {longchangId,longchangEpisode,longchangTitle} from "./longchang-episode.mjs?v=2";
import {xiangjiId,xiangjiEpisode,xiangjiTitle} from "./xiangji-episode.mjs?v=1";
import {yangJishengId,yangJishengEpisode,yangJishengTitle} from "./yang-jisheng-episode.mjs?v=4";
import {taizhouId,taizhouEpisode,taizhouTitle} from "./taizhou-episode.mjs?v=2";
import {yuQianId,yuQianEpisode} from "./yu-qian-episode.mjs";
import {panJixunId,panJixunEpisode,panJixunTitle} from "./pan-jixun-episode.mjs?v=3";
import {haiRuiId,haiRuiEpisode,haiRuiTitle} from "./hai-rui-episode.mjs?v=3";
import {qinLiangyuId,qinLiangyuEpisode,qinLiangyuTitle} from "./qin-liangyu-episode.mjs?v=3";
import {zhouShunchangId,zhouShunchangEpisode,zhouShunchangTitle} from "./zhou-shunchang-episode.mjs?v=4";
import {xiongTingbiId,xiongTingbiEpisode,xiongTingbiTitle} from "./xiong-tingbi-episode.mjs?v=4";
import {zuoGuangdouId,zuoGuangdouEpisode,zuoGuangdouTitle} from "./zuo-guangdou-episode.mjs?v=2";
import {liaodongRefugeesId,liaodongRefugeesEpisode,liaodongRefugeesTitle} from "./liaodong-refugees-episode.mjs?v=3";
import {xuGuangqiId,xuGuangqiEpisode,xuGuangqiTitle} from "./xu-guangqi-episode.mjs?v=2";
import {geChengId,geChengEpisode,geChengTitle} from "./ge-cheng-episode.mjs?v=2";
import {zhangJuzhengId,zhangJuzhengEpisode,zhangJuzhengTitle} from "./zhang-juzheng-episode.mjs?v=3";
import {suzhouFiveId,suzhouFiveEpisode} from "./suzhou-five-episode.mjs?v=3";
import {ningyuanId,ningyuanEpisode,ningyuanTitle} from "./ningyuan-episode.mjs?v=4";
import {sheGuardianId,sheGuardianEpisode,sheGuardianTitle} from "./she-guardian-episode.mjs?v=4";
import {xuJingwenId,xuJingwenEpisode} from "./xu-jingwen-episode.mjs?v=3";
import {songYingxingId,songYingxingTitle,songYingxingEpisode} from "./song-yingxing-episode.mjs?v=1";
import {luXiangshengId,luXiangshengTitle,luXiangshengEpisode} from "./lu-xiangsheng-episode.mjs?v=1";
import {wuYouxingId,wuYouxingTitle,wuYouxingEpisode} from "./wu-youxing-episode.mjs?v=3";
import {chongzhenId,chongzhenTitle,chongzhenEpisode} from "./chongzhen-episode.mjs?v=4";
import {yangzhouId,yangzhouTitle,yangzhouEpisode} from "./yangzhou-episode.mjs";
import {jiadingId,jiadingTitle,jiadingEpisode} from "./jiading-episode.mjs";
import {jiangyinId,jiangyinEpisode} from "./jiangyin-episode.mjs?v=gu-yanwu-1";
import {guYanwuId,guYanwuTitle,guYanwuEpisode} from "./gu-yanwu-episode.mjs";
import {xiaWanchunId,xiaWanchunTitle,xiaWanchunEpisode} from "./xia-wanchun-episode.mjs";
import {liDingguoId,liDingguoTitle,liDingguoEpisode} from "./li-dingguo-episode.mjs";
import {chenYunId,chenYunTitle,chenYunEpisode} from "./chen-yun-episode.mjs";
import {xieQinggaoId,xieQinggaoTitle,xieQinggaoEpisode} from "./xie-qinggao-episode.mjs";
import {linZexuId,linZexuTitle,linZexuEpisode} from "./lin-zexu-episode.mjs";
import {yuanmingyuanId,yuanmingyuanTitle,yuanmingyuanEpisode} from "./yuanmingyuan-episode.mjs";
import {shiDakaiId,shiDakaiTitle,shiDakaiEpisode} from "./shi-dakai-episode.mjs";
import {guoSongtaoId,guoSongtaoTitle,guoSongtaoEpisode} from "./guo-songtao-episode.mjs";
import {zuogongWillowId,zuogongWillowTitle,zuogongWillowEpisode} from "./zuogong-willow-episode.mjs";
import {westernCampaignId,westernCampaignTitle,westernCampaignEpisode} from "./western-campaign-episode.mjs";
import {ironTearsId,ironTearsTitle,ironTearsEpisode} from "./iron-tears-episode.mjs";
import {chineseExclusionId,chineseExclusionTitle,chineseExclusionEpisode} from "./chinese-exclusion-episode.mjs";
import {zhennanId,zhennanTitle,zhennanEpisode} from "./zhennan-episode.mjs";
import {zuoBaoguiId,zuoBaoguiTitle,zuoBaoguiEpisode} from "./zuo-baogui-episode.mjs";
import {liugongdaoId,liugongdaoTitle,liugongdaoEpisode} from "./liugongdao-episode.mjs";
import {tanSitongId,tanSitongTitle,tanSitongEpisode} from "./tan-sitong-episode.mjs";
import {guangxuId,guangxuTitle,guangxuEpisode} from "./guangxu-episode.mjs";
import {zhanTianyouId,zhanTianyouTitle,zhanTianyouEpisode} from "./zhan-tianyou-episode.mjs";
import {qiuJinId,qiuJinTitle,qiuJinEpisode} from "./qiu-jin-episode.mjs";
import {qiaopiId,qiaopiTitle,qiaopiEpisode} from "./qiaopi-episode.mjs";
import {wuLiandeId,wuLiandeTitle,wuLiandeEpisode} from "./wu-liande-episode.mjs";
import {burmaRoadId,burmaRoadTitle,burmaRoadEpisode} from "./burma-road-episode.mjs";
import {sichuanArmyId,sichuanArmyTitle,sichuanArmyEpisode} from "./sichuan-army-episode.mjs?v=nanyuan-1";
import {nanyuanId,nanyuanTitle,nanyuanEpisode} from "./nanyuan-episode.mjs?v=1";
import {jiangZhuyunId,jiangZhuyunTitle,jiangZhuyunEpisode} from "./jiang-zhuyun-episode.mjs?v=2";
import {abingId,abingTitle,abingEpisode} from "./abing-episode.mjs?v=2";
import {qianXuesenId,qianXuesenTitle,qianXuesenEpisode} from "./qian-xuesen-episode.mjs?v=4";
import {tombKeepersId,tombKeepersTitle,tombKeepersEpisode} from "./tomb-keepers-episode.mjs?v=3";
import {yangQiuId,yangQiuTitle,yangQiuEpisode} from "./yang-qiu-episode.mjs?v=2";
import {liangCityId,liangCityTitle,liangCityEpisode} from "./liang-city-episode.mjs?v=2";
import {shangganlingId,shangganlingTitle,shangganlingEpisode} from "./shangganling-episode.mjs?v=2";
import {tangFeifanId,tangFeifanTitle,tangFeifanEpisode} from "./tang-feifan-episode.mjs?v=1";
import {duguimaId,duguimaTitle,duguimaEpisode} from "./duguima-episode.mjs?v=3";
import {canalForestId,canalForestTitle,canalForestEpisode} from "./canal-forest-episode.mjs?v=5";
import {yuMinId,yuMinTitle,yuMinEpisode} from "./yu-min-episode.mjs?v=3";
import {jiaoYulouId,jiaoYulouTitle,jiaoYulouEpisode} from "./jiao-yulou-episode.mjs?v=2";
import {yuYouRenId,yuYouRenTitle,yuYouRenEpisode} from "./yu-you-ren-episode.mjs?v=1";
import {yuanLongpingId,yuanLongpingTitle,yuanLongpingEpisode} from "./yuan-longping-episode.mjs?v=3";
import {thirdFrontId,thirdFrontTitle,thirdFrontEpisode} from "./third-front-episode.mjs?v=1";
import {guoYonghuaiId,guoYonghuaiTitle,guoYonghuaiEpisode} from "./guo-yonghuai-episode.mjs?v=1";
import {tangshanEarthquakeId,tangshanEarthquakeTitle,tangshanEarthquakeEpisode} from "./tangshan-earthquake-episode.mjs?v=1";
import {liuGaokaoId,liuGaokaoTitle,liuGaokaoEpisode} from "./liu-gaokao-episode.mjs?v=2";
import {chenTypesettingId,chenTypesettingTitle,chenTypesettingEpisode} from "./chen-typesetting-episode.mjs?v=1";
import {ruralTeacherId,ruralTeacherTitle,ruralTeacherEpisode} from "./rural-teacher-episode.mjs?v=1";
import {wangShunyouId,wangShunyouTitle,wangShunyouEpisode} from "./wang-shunyou-episode.mjs?v=2";
import {wangWeiId,wangWeiTitle,wangWeiEpisode} from "./wang-wei-episode.mjs?v=1";
import {sunZhigangId,sunZhigangTitle,sunZhigangEpisode} from "./sun-zhigang-episode.mjs?v=2";
import {nanRendongId,nanRendongTitle,nanRendongEpisode} from "./nan-rendong-episode.mjs?v=1";
import {huangXuhuaId,huangXuhuaTitle,huangXuhuaEpisode} from "./huang-xuhua-episode.mjs?v=1";
import {kaishanIslandId,kaishanIslandTitle,kaishanIslandEpisode} from "./kaishan-island-episode.mjs?v=1";
import {dongLishengId,dongLishengTitle,dongLishengEpisode} from "./dong-lisheng-episode.mjs?v=3";
import {liuHulanId,liuHulanTitle,liuHulanEpisode} from "./liu-hulan-episode.mjs?v=3";
import {wenYiduoId,wenYiduoTitle,wenYiduoEpisode} from "./wen-yiduo-episode.mjs?v=3";
import {changShuhongId,changShuhongTitle,changShuhongEpisode} from "./chang-shuhong-episode.mjs?v=3";
import {daiAnlanId,daiAnlanTitle,daiAnlanEpisode} from "./dai-anlan-episode.mjs?v=2";
import {jizhongId,jizhongTitle,jizhongEpisode} from "./jizhong-episode.mjs?v=2";
import {zuoQuanId,zuoQuanTitle,zuoQuanEpisode} from "./zuo-quan-episode.mjs?v=6";
import {famineId,famineTitle,famineEpisode} from "./henan-famine-episode.mjs?v=4";
import {langyaId,langyaTitle,langyaEpisode} from "./langyashan-episode.mjs?v=2";
import {zizhongId,zizhongTitle,zizhongEpisode} from "./zhang-zizhong-episode.mjs?v=2";
import {jingyuId,jingyuTitle,jingyuEpisode} from "./yang-jingyu-episode.mjs";
import {nanqiaoId,nanqiaoTitle,nanqiaoEpisode} from "./nanqiao-drivers-episode.mjs";
import {taierzhuangId,taierzhuangTitle,taierzhuangEpisode} from "./taierzhuang-episode.mjs";
import {luZuofuId,luZuofuTitle,luZuofuEpisode} from "./lu-zuofu-episode.mjs";
import {chenHuaiminId,chenHuaiminTitle,chenHuaiminEpisode} from "./chen-huaimin-episode.mjs";
import {eightWomenId,eightWomenTitle,eightWomenEpisode} from "./eight-women-episode.mjs";
import {tengxianId,tengxianTitle,tengxianEpisode} from "./tengxian-episode.mjs";
import {nanjingAlbumId,nanjingAlbumTitle,nanjingAlbumEpisode} from "./nanjing-album-episode.mjs";
import {sihangId,sihangTitle,sihangEpisode} from "./sihang-episode.mjs";
import {zhaoYimanId,zhaoYimanTitle,zhaoYimanEpisode} from "./zhao-yiman-episode.mjs";
import {fangZhiminId,fangZhiminTitle,fangZhiminEpisode} from "./fang-zhimin-episode.mjs";
import {jiHongchangId,jiHongchangTitle,jiHongchangEpisode} from "./ji-hongchang-episode.mjs";
import {wangGuoweiId,wangGuoweiTitle,wangGuoweiEpisode} from "./wang-guowei-episode.mjs";
import {shenShouId,shenShouTitle,shenShouEpisode} from "./shen-shou-episode.mjs";
import {angelIslandId,angelIslandTitle,angelIslandEpisode} from "./angel-island-episode.mjs";
import {zhangJianId,zhangJianTitle,zhangJianEpisode} from "./zhang-jian-episode.mjs";
import {taiwan1895Id,taiwan1895Title,taiwan1895Episode} from "./taiwan-1895-episode.mjs";
import {dengShichangId,dengShichangTitle,dengShichangEpisode} from "./deng-shichang-episode.mjs";
import {wuXunId,wuXunTitle,wuXunEpisode} from "./wu-xun-episode.mjs";
import {weiYuanId,weiYuanTitle,weiYuanEpisode} from "./wei-yuan-episode.mjs";
import {zhenjiangRefugeesId,zhenjiangRefugeesTitle,zhenjiangRefugeesEpisode} from "./zhenjiang-refugees-episode.mjs";
import {caoXueqinId,caoXueqinTitle,caoXueqinEpisode} from "./cao-xueqin-episode.mjs";
import {nalanLushiId,nalanLushiTitle,nalanLushiEpisode} from "./nalan-lushi-episode.mjs";
import {zhangHuangyanId,zhangHuangyanTitle,zhangHuangyanEpisode} from "./zhang-huangyan-episode.mjs";
import {liuRushiId,liuRushiTitle,liuRushiEpisode} from "./liu-rushi-episode.mjs";
import {huangZongxiId,huangZongxiTitle,huangZongxiEpisode} from "./huang-zongxi-episode.mjs";
import {zeelandiaId,zeelandiaTitle,zeelandiaEpisode} from "./zeelandia-episode.mjs";
import {daiMingshiId,daiMingshiEpisode} from "./dai-mingshi-episode.mjs";
import {guanChenId,guanChenEpisode} from "./guan-chen-episode.mjs";
import {linJueminId,linJueminEpisode} from "./lin-juemin-episode.mjs";
import {songJiaorenId,songJiaorenEpisode} from "./song-jiaoren-episode.mjs";
import {palaceRelicsId,palaceRelicsEpisode} from "./palace-relics-episode.mjs";
import {liandaId,liandaEpisode} from "./lianda-episode.mjs";
import {lisbonMaruId,lisbonMaruEpisode} from "./lisbon-maru-episode.mjs?v=dai-anlan-3";
import {dachenId,dachenEpisode} from "./dachen-episode.mjs?v=tang-feifan-1";
import {dengJiaxianId,dengJiaxianEpisode} from "./deng-jiaxian-episode.mjs?v=duguima-1";
import {veteransReturnId,veteransReturnEpisode} from "./veterans-return-episode.mjs";
import {zhangGuimeiId,zhangGuimeiEpisode} from "./zhang-guimei-episode.mjs";
import {yingxiuId,yingxiuEpisode} from "./yingxiu-episode.mjs";
import {huangDanianId,huangDanianEpisode} from "./huang-danian-episode.mjs";
import {biganEpisode,biganId} from "./bigan-episode.mjs";
import {boyiEpisode,boyiId,boyiTitle} from "./boyi-episode.mjs";
import {zhaoWangEpisode,zhaoWangId,zhaoWangTitle} from "./zhou-zhaowang-episode.mjs";
import {yuDingEpisode,yuDingId,yuDingTitle} from "./yu-ding-episode.mjs";
import {shaoGongEpisode,shaoGongId,shaoGongTitle} from "./shao-gong-episode.mjs";
import {xianGaoEpisode,xianGaoId,xianGaoTitle} from "./xian-gao-episode.mjs";
import {zhaoOrphanEpisode,zhaoOrphanId,zhaoOrphanTitle} from "./zhao-orphan-episode.mjs";
import {qiLiangWifeEpisode,qiLiangWifeId,qiLiangWifeTitle} from "./qi-liang-wife-episode.mjs";
import {confuciusEpisode,confuciusId,confuciusTitle} from "./confucius-episode.mjs";
import {yurangEpisode,yurangId,yurangTitle} from "./yurang-episode.mjs";
import {cowherdEpisode,jingweiEpisode,kuafuEpisode} from "./pre-qin-legend-episodes.mjs";
import {lianpoEpisode,quYuanEpisode,baiQiEpisode,dujiangyanEpisode,jingKeEpisode} from "./pre-qin-history-episodes.mjs";
import {wuZixuEpisode,wuZixuId} from "./wu-zixu-episode.mjs";
import {shangYangEpisode,shangYangId} from "./shang-yang-episode.mjs";
import {liMuEpisode,liMuId} from "./li-mu-episode.mjs";
import {qinLetterEpisode,qinLetterId} from "./qin-letter-episode.mjs?v=liye";
import {liyeEpisode,liyeId,liyeStory,liyeTitle} from "./liye-episode.mjs";
import {shaqiuEpisode,shaqiuId,shaqiuTitle} from "./shaqiu-episode.mjs?v=dazexiang";
import {dazeEpisode,dazeId,dazeStory,dazeTitle} from "./dazexiang-episode.mjs";
import {chuHanEpisode,chuHanId,chuHanTitle} from "./chu-han-episode.mjs?v=wujiang";
import {wujiangEpisode,wujiangId,wujiangTitle} from "./wujiang-episode.mjs";
import {tianHengEpisode,tianHengId,tianHengTitle} from "./tian-heng-episode.mjs?v=han-xin";
import {hanXinEpisode,hanXinId,hanXinTitle} from "./han-xin-episode.mjs?v=jia-yi-2";
import {jiaYiId,jiaYiTitle,jiaYiEpisode} from "./jia-yi-episode.mjs?v=2";
import {tiyingEpisode,tiyingId,tiyingTitle} from "./tiying-episode.mjs?v=1";
import {chaoCuoEpisode,chaoCuoId,chaoCuoTitle} from "./chao-cuo-episode.mjs?v=zhou-yafu";
import {zhouYafuEpisode,zhouYafuId,zhouYafuTitle} from "./zhou-yafu-episode.mjs?v=gan-fu";
import {ganFuEpisode,ganFuId,ganFuTitle} from "./gan-fu-episode.mjs";
import {jiAnEpisode,jiAnId,jiAnTitle} from "./ji-an-episode.mjs";
import {weiQingEpisode,weiQingId,weiQingTitle} from "./wei-qing-episode.mjs";
import {huoQubingEpisode,huoQubingId,huoQubingTitle} from "./huo-qubing-episode.mjs?v=hexi-leaders";
import {liGuangEpisode,liGuangId,liGuangTitle} from "./li-guang-episode.mjs";
import {simaQianEpisode,simaQianId,simaQianTitle} from "./sima-qian-episode.mjs";
import {juyanClerksEpisode,juyanClerksId,juyanClerksTitle} from "./juyan-clerks-episode.mjs";
import {chenTangEpisode,chenTangId,chenTangTitle} from "./chen-tang-episode.mjs";
import {wangZhaojunEpisode,wangZhaojunId,wangZhaojunTitle} from "./wang-zhaojun-episode.mjs";
import {liShanEpisode,liShanId,liShanTitle} from "./li-shan-episode.mjs?v=ma-yuan-wuling";
import {maYuanEpisode,maYuanId,maYuanTitle} from "./ma-yuan-episode.mjs";
import {mengGuangEpisode,mengGuangId,mengGuangTitle} from "./meng-guang-episode.mjs";
import {changshanId,suiyangId,changshanEpisode,suiyangEpisode} from "./anshi-cities-episode.mjs";
import {xuanzangId,xuanzangEpisode} from "./xuanzang-episode.mjs";
import {liuYuId,liuYuEpisode} from "./liu-yu-episode.mjs";
import {zuTiId,zuTiEpisode} from "./zu-ti-episode.mjs";
import {jiKangId,jiKangEpisode} from "./ji-kang-episode.mjs";
import {fanQiangId,gengGongId,gengGongEpisode} from "./geng-gong-episode.mjs";
import {fanQiangEpisode,fanQiangTitle} from "./fan-qiang-episode.mjs";
import {banChaoEpisode,banChaoId,banChaoTitle} from "./ban-chao-episode.mjs";
import {baoChuEpisode,baoChuId,baoChuTitle} from "./bao-chu-episode.mjs";
import {guoZhouEpisode,guoZhouId,guoZhouTitle} from "./guo-jia-zhou-yu-episode.mjs";
import {caiYanEpisode,caiYanId,caiYanTitle} from "./cai-yan-episode.mjs";
import {jianglingEpisode,jianglingId,jianglingTitle} from "./jiangling-episode.mjs";
import {caoZhiEpisode,caoZhiId,caoZhiTitle} from "./cao-zhi-episode.mjs";
import {wuzhangEpisode,wuzhangId,wuzhangTitle} from "./wuzhangyuan-episode.mjs";
import {caoMaoEpisode,caoMaoId,caoMaoTitle} from "./cao-mao-episode.mjs";
import {shuSuccessorsEpisode,shuSuccessorsId,shuSuccessorsTitle} from "./shu-successors-episode.mjs";
import {jiangWeiEpisode,jiangWeiId,jiangWeiTitle} from "./jiang-wei-episode.mjs";
import {yuGunEpisode,yuGunId,yuGunTitle} from "./yu-gun-episode.mjs";
import {liuKunEpisode,liuKunId,liuKunTitle} from "./liu-kun-episode.mjs";
import {feishuiEpisode,feishuiId,feishuiTitle} from "./feishui-episode.mjs";
import {taoEpisode,taoId,taoTitle} from "./tao-yuanming-episode.mjs";
import {tanEpisode,tanId,tanTitle} from "./tan-daoji-episode.mjs";
import {mulanEpisode,mulanId,mulanTitle} from "./mulan-episode.mjs";
import {huluEpisode,huluId,huluTitle} from "./hulu-guang-episode.mjs";
import {lanlingEpisode,lanlingId,lanlingTitle} from "./lanling-episode.mjs";
import {wangBoEpisode,wangBoId,wangBoTitle} from "./wang-bo-episode.mjs";
import {tianbaoReportsEpisode,tianbaoReportsId,tianbaoReportsTitle} from "./tianbao-reports-episode.mjs";
import {jianzhenEpisode,jianzhenId,jianzhenTitle} from "./jianzhen-episode.mjs";
import {liangSongPoetsEpisode,liangSongPoetsId,liangSongPoetsTitle} from "./li-bai-gao-shi-episode.mjs";
import {suWuLiLingId,suWuLiLingEpisode} from "./su-wu-li-ling-episode.mjs?v=sima-qian";
import {duFuEpisode,duFuId,duFuTitle} from "./du-fu-cottage-episode.mjs";
import {gaoFengEpisode,gaoFengId,gaoFengTitle} from "./gao-feng-tongguan-episode.mjs";
import {maweiEpisode,maweiId,maweiTitle} from "./mawei-episode.mjs";
import {nanJiyunEpisode,nanJiyunId,nanJiyunTitle} from "./nan-jiyun-episode.mjs";
import {twoCapitalsEpisode,twoCapitalsId,twoCapitalsTitle} from "./two-capitals-episode.mjs";
import {baiYuanEpisode,baiYuanId,baiYuanTitle} from "./bai-yuan-episode.mjs";
import {liuLiuEpisode,liuLiuId,liuLiuTitle} from "./liu-liu-episode.mjs";
import {zhangYichaoEpisode,zhangYichaoId,zhangYichaoTitle} from "./zhang-yichao-episode.mjs";
import {hehuangEldersEpisode,hehuangEldersId,hehuangEldersTitle} from "./hehuang-elders-episode.mjs";
import {caoYijinEpisode,caoYijinId,caoYijinTitle} from "./cao-yijin-episode.mjs";
import {dunhuangScribesEpisode,dunhuangScribesId,dunhuangScribesTitle} from "./dunhuang-scribes-episode.mjs";
import {jianzhou945Episode,jianzhou945Id,jianzhou945Title} from "./jianzhou-945-episode.mjs";
import {dunhuangWomenEpisode,dunhuangWomenId,dunhuangWomenTitle} from "./dunhuang-women-episode.mjs";
import {chaiRongEpisode,chaiRongId,chaiRongTitle} from "./chai-rong-episode.mjs?v=full-episodes-1";
import {scenePeople} from "./spine-context.mjs";

const motifs={
  guard:["last-stand","home-and-country","treachery-collapse","loyalty-injustice"],
  travel:["exile-and-return","far-from-home","waiting","unfulfilled"],
  writing:["cultural-flame","friendship","true-affection"],
};
export const marks={
  guard:{label:"守",color:"#a04531"},
  travel:{label:"行",color:"#396b65"},
  writing:{label:"文",color:"#775336"},
  life:{label:"生",color:"#607145"},
};
export const statusText={
  route:"行进", siege:"围困", retreat:"退守", cutoff:"隔绝", point:"故事",
};
export const evidenceText={legend:"传说",literature:"文学"};
export const bounds=[63,2,150,63];
export const offMap=([lon,lat])=>lon<bounds[0]||lat<bounds[1]||lon>bounds[2]||lat>bounds[3];
export const yearText=story=>story.intro.split("，",1)[0];
export const summary=story=>story.intro.slice(story.intro.indexOf("：")+1);
export const storyLink=story=>"index.html#emotion-story-"+encodeURIComponent(story.story_id);
const compactTitle=(text)=>text.split(/[：，。？！]/u)[0];
const reading=(text,min,max)=>clamp(1000+Array.from(text).length*210,min,max);
const mapShot=(map,camera={},actions=[])=>({map,camera,actions});
const placeDot=story=>({story,place:story.event_place});

function marker(story) {
  if(story.dynamic_type==="route"||story.dynamic_type==="retreat")return "travel";
  if(story.dynamic_type==="cutoff"||story.dynamic_type==="siege")return "guard";
  if(story.motifs.includes("cultural-flame"))return "writing";
  for(const [name,tags] of Object.entries(motifs)){
    if(tags.some(tag=>story.motifs.includes(tag)))return name;
  }
  return "life";
}

function basicShot(story) {
  const route=story.route;
  const place=story.event_place;
  const scene={places:{event:place}};
  const actions=[{type:"light",places:["event"]}];
  if(route) {
    const {start,end}=route;
    Object.assign(scene.places,{start,end});
    if(!start.off_map&&!end.off_map){
      actions.unshift({type:"route",paths:[["start","end"]],approximate:true});
      actions[1]={type:"light",places:["start","end"]};
    }
  }
  if(story.dynamic_type==="siege")actions.unshift({type:"route",rings:["event"]});
  if(story.dynamic_type==="cutoff"&&!place.off_map)actions.unshift({type:"shade",opacity:.43});
  const visible=Object.values(scene.places).filter(p=>!p.off_map);
  const pair=visible.length>1?visible.slice(-2):null;
  const [x,y]=pair?pair[0].coords.map((v,i)=>(v+pair[1].coords[i])/2):place.coords;
  const span=pair?Math.max(...pair[0].coords.map((v,i)=>Math.abs(v-pair[1].coords[i]))):0;
  const cam=place.off_map?{}:{center:[x,y],zoom:span?clamp(50/span,1.2,4.8):3.1};
  return {...mapShot(story.map_id,cam,place.off_map?[]:actions),narration:summary(story),scene};
}

function sceneShots(scene,story) {
  return scene.shots.map((shot,index)=>{
    const narration=shot.narration.replace(/\s*[（(]015[）)]/gu,"");
    const motion=shot.actions.some(action=>action.type==="route"||action.type==="break");
    const quote=shot.actions.some(action=>action.type==="float"&&action.voice)?story.quote:null;
    return {...shot,narration,quote,scene,
      people:scenePeople[story.story_id]?.[index+1],
      time:reading(narration, motion?3750:2950,6200)+(quote?1400:0),
    };
  });
}

const additionalPreQin = {
  "emotion-v4-niulang-zhinu":["牛郎织女",cowherdEpisode],
  "emotion-v4-jingwei":["精卫填海",jingweiEpisode],
  "emotion-v4-kuafu":["夸父逐日",kuafuEpisode],
  "emotion-exp-lianpo":["廉颇与蔺相如",lianpoEpisode],
  "qu-yuan-poetry":["屈原与楚地的诗歌",quYuanEpisode],
  "emotion-v4-bai-qi":["白起与长平",baiQiEpisode],
  "perspective-dujiangyan":["李冰与都江堰",dujiangyanEpisode],
  "jing-ke-qin":["荆轲与易水送别",jingKeEpisode],
};

function episodeShots(story, featureShots, hasScreenplay) {
  if(additionalPreQin[story.story_id])return additionalPreQin[story.story_id][1](story.quote);
  if(story.story_id===biganId)return biganEpisode(story.quote);
  if(story.story_id===boyiId)return boyiEpisode(story.quote);
  if(story.story_id===zhaoWangId)return zhaoWangEpisode(story.quote);
  if(story.story_id===yuDingId)return yuDingEpisode(story.quote);
  if(story.story_id===shaoGongId)return shaoGongEpisode(story.quote);
  if(story.story_id===xianGaoId)return xianGaoEpisode(story.quote);
  if(story.story_id===zhaoOrphanId)return zhaoOrphanEpisode(story.quote);
  if(story.story_id===qiLiangWifeId)return qiLiangWifeEpisode();
  if(story.story_id===confuciusId)return confuciusEpisode(story.quote);
  if(story.story_id===yurangId)return yurangEpisode(story.quote);
  if(story.story_id===wuZixuId)return wuZixuEpisode();
  if(story.story_id===shangYangId)return shangYangEpisode();
  if(story.story_id===liMuId)return liMuEpisode(story.quote);
  if(story.story_id===qinLetterId)return qinLetterEpisode();
  if(story.story_id===liyeId)return liyeEpisode();
  if(story.story_id===shaqiuId)return shaqiuEpisode();
  if(story.story_id===dazeId)return dazeEpisode();
  if(story.story_id===chuHanId)return chuHanEpisode();
  if(story.story_id===wujiangId)return wujiangEpisode(story.quote);
  if(story.story_id===tianHengId)return tianHengEpisode(story.quote);
  if(story.story_id===hanXinId)return hanXinEpisode(story.quote);
  if(story.story_id===jiaYiId)return jiaYiEpisode(story.quote);
  if(story.story_id===nanyuanId)return nanyuanEpisode();
  if(story.story_id===tiyingId)return tiyingEpisode();
  if(story.story_id===chaoCuoId)return chaoCuoEpisode(story.quote);
  if(story.story_id===zhouYafuId)return zhouYafuEpisode(story.quote);
  if(story.story_id===ganFuId)return ganFuEpisode();
  if(story.story_id===jiAnId)return jiAnEpisode(story.quote);
  if(story.story_id===weiQingId)return weiQingEpisode();
  if(story.story_id===huoQubingId)return huoQubingEpisode();
  if(story.story_id===liGuangId)return liGuangEpisode();
  if(story.story_id===suWuLiLingId)return suWuLiLingEpisode();
  if(story.story_id===simaQianId)return simaQianEpisode(story.quote);
  if(story.story_id===juyanClerksId)return juyanClerksEpisode(story.quote);
  if(story.story_id===chenTangId)return chenTangEpisode(story.quote);
  if(story.story_id===wangZhaojunId)return wangZhaojunEpisode(story.quote);
  if(story.story_id===liShanId)return liShanEpisode();
  if(story.story_id===maYuanId)return maYuanEpisode(story.quote);
  if(story.story_id===mengGuangId)return mengGuangEpisode();
  if(story.story_id===gengGongId)return gengGongEpisode();
  if(story.story_id===fanQiangId)return fanQiangEpisode(story.quote);
  if(story.story_id===banChaoId)return banChaoEpisode(story.quote);
  if(story.story_id===baoChuId)return baoChuEpisode();
  if(story.story_id===guoZhouId)return guoZhouEpisode(story.quote);
  if(story.story_id===caiYanId)return caiYanEpisode(story.quote);
  if(story.story_id===jianglingId)return jianglingEpisode();
  if(story.story_id===caoZhiId)return caoZhiEpisode(story.quote);
  if(story.story_id===wuzhangId)return wuzhangEpisode();
  if(story.story_id===caoMaoId)return caoMaoEpisode(story.quote);
  if(story.story_id===jiKangId)return jiKangEpisode(story.quote);
  if(story.story_id===shuSuccessorsId)return shuSuccessorsEpisode();
  if(story.story_id===jiangWeiId)return jiangWeiEpisode(story.quote);
  if(story.story_id===yuGunId)return yuGunEpisode(story.quote);
  if(story.story_id===liuKunId)return liuKunEpisode(story.quote);
  if(story.story_id===feishuiId)return feishuiEpisode();
  if(story.story_id===taoId)return taoEpisode(story.quote);
  if(story.story_id===tanId)return tanEpisode(story.quote);
  if(story.story_id===mulanId)return mulanEpisode(story.quote);
  if(story.story_id===huluId)return huluEpisode(story.quote);
  if(story.story_id===lanlingId)return lanlingEpisode(story.quote);
  if(story.story_id===wangBoId)return wangBoEpisode(story.quote);
  if(story.story_id===tianbaoReportsId)return tianbaoReportsEpisode(story.quote);
  if(story.story_id===jianzhenId)return jianzhenEpisode(story.quote);
  if(story.story_id===liangSongPoetsId)return liangSongPoetsEpisode(story.quote);
  if(story.story_id===duFuId)return duFuEpisode(story.quote);
  if(story.story_id===gaoFengId)return gaoFengEpisode(story.quote);
  if(story.story_id===maweiId)return maweiEpisode(story.quote);
  if(story.story_id===suiyangId)return suiyangEpisode();
  if(story.story_id===nanJiyunId)return nanJiyunEpisode(story.quote);
  if(story.story_id===twoCapitalsId)return twoCapitalsEpisode();
  if(story.story_id===baiYuanId)return baiYuanEpisode();
  if(story.story_id===liuLiuId)return liuLiuEpisode();
  if(story.story_id===zhangYichaoId)return zhangYichaoEpisode();
  if(story.story_id===hehuangEldersId)return hehuangEldersEpisode();
  if(story.story_id===caoYijinId)return caoYijinEpisode();
  if(story.story_id===dunhuangScribesId)return dunhuangScribesEpisode();
  if(story.story_id===jianzhou945Id)return jianzhou945Episode();
  if(story.story_id===dunhuangWomenId)return dunhuangWomenEpisode();
  if(story.story_id===chaiRongId)return chaiRongEpisode();
  if(story.story_id===changshanId)return changshanEpisode();
  if(story.story_id===luoyangId)return luoyangEpisode();
  if(story.story_id===liYuId)return liYuEpisode(story.quote);
  if(story.story_id===liYuAfterJinlingId)return liYuAfterJinlingEpisode(story.quote);
  if(story.story_id===yangYeId)return yangYeEpisode();
  if(story.story_id===chanzhouId)return chanzhouEpisode();
  if(story.story_id===biShengId)return biShengEpisode(story.quote);
  if(story.story_id===fanEstateId)return fanEstateEpisode({afterBiSheng:true});
  if(story.story_id===diQingId)return diQingEpisode(story.quote);
  if(story.story_id===zhengXiaId)return zhengXiaEpisode({afterDiQing:true});
  if(story.story_id===liQingzhaoId)return liQingzhaoEpisode();
  if(story.story_id===baziId)return baziEpisode(story.quote);
  if(story.story_id===huangzhouId)return huangzhouEpisode();
  if(story.story_id===wangFuId)return wangFuEpisode(story.quote);
  if(story.story_id===zongZeId)return zongZeEpisode(story.quote);
  if(story.story_id===yuJieId)return yuJieEpisode();
  if(story.story_id===shiErId)return shiErEpisode();
  if(story.story_id===shenGardenId)return shenGardenEpisode();
  if(story.story_id===liangZhuId)return liangZhuEpisode();
  if(story.story_id===xinQijiId)return xinQijiEpisode();
  if(story.story_id===yueCaseId)return yueCaseEpisode();
  if(story.story_id===yueWithdrawalId)return yueWithdrawalEpisode();
  if(story.story_id===diaoyuId)return diaoyuEpisode(story.quote,{afterYuJie:true});
  if(story.story_id===bayanId)return bayanEpisode();
  if(story.story_id===yashanId)return yashanEpisode({afterLinan:true});
  if(story.story_id===wenTianxiangId)return wenTianxiangEpisode(story.quote,{afterward:"zheng-sixiao"});
  if(story.story_id===zhengSixiaoId)return zhengSixiaoEpisode(story.quote);
  if(story.story_id===xieFangdeId)return xieFangdeEpisode(story.quote);
  if(story.story_id===huangDaopoId)return huangDaopoEpisode(story.quote,{fromJiangnan:true});
  if(story.story_id===zhaoMengfuId)return zhaoMengfuEpisode(story.quote);
  if(story.story_id===douEId)return douEEpisode(story.quote);
  if(story.story_id===dengLetterId)return dengLetterEpisode();
  if(story.story_id===anqingId)return anqingEpisode();
  if(story.story_id===wangDeedId)return wangDeedEpisode();
  if(story.story_id===fangXiaoruId)return fangXiaoruEpisode(story.quote);
  if(story.story_id===beijingDefenseId)return beijingDefenseEpisode();
  if(story.story_id===longchangId)return longchangEpisode(story.quote);
  if(story.story_id===xiangjiId)return xiangjiEpisode(story.quote);
  if(story.story_id===yangJishengId)return yangJishengEpisode(story.quote);
  if(story.story_id===taizhouId)return taizhouEpisode();
  if(story.story_id===yuQianId)return yuQianEpisode(story.quote);
  if(story.story_id===panJixunId)return panJixunEpisode(story.quote);
  if(story.story_id===haiRuiId)return haiRuiEpisode(story.quote);
  if(story.story_id===zhangJuzhengId)return zhangJuzhengEpisode(story.quote);
  if(story.story_id===geChengId)return geChengEpisode(story.quote);
  if(story.story_id===xuGuangqiId)return xuGuangqiEpisode(story.quote);
  if(story.story_id===liaodongRefugeesId)return liaodongRefugeesEpisode();
  if(story.story_id===qinLiangyuId)return qinLiangyuEpisode(story.quote);
  if(story.story_id===zhouShunchangId)return zhouShunchangEpisode(story.quote);
  if(story.story_id===xiongTingbiId)return xiongTingbiEpisode(story.quote);
  if(story.story_id===zuoGuangdouId)return zuoGuangdouEpisode(story.quote);
  if(story.story_id===suzhouFiveId)return suzhouFiveEpisode(story.quote);
  if(story.story_id===ningyuanId)return ningyuanEpisode();
  if(story.story_id===sheGuardianId)return sheGuardianEpisode(story.quote);
  if(story.story_id===xuJingwenId)return xuJingwenEpisode(story.quote);
  if(story.story_id===songYingxingId)return songYingxingEpisode(story.quote);
  if(story.story_id===luXiangshengId)return luXiangshengEpisode(story.quote);
  if(story.story_id===wuYouxingId)return wuYouxingEpisode(story.quote);
  if(story.story_id===chongzhenId)return chongzhenEpisode(story.quote);
  if(story.story_id===yangzhouId)return yangzhouEpisode();
  if(story.story_id===jiadingId)return jiadingEpisode(story.quote);
  if(story.story_id===jiangyinId)return jiangyinEpisode(story.quote);
  if(story.story_id===guYanwuId)return guYanwuEpisode(story.quote);
  if(story.story_id===xiaWanchunId)return xiaWanchunEpisode(story.quote);
  if(story.story_id===liDingguoId)return liDingguoEpisode(story.quote);
  if(story.story_id===chenYunId)return chenYunEpisode();
  if(story.story_id===xieQinggaoId)return xieQinggaoEpisode();
  if(story.story_id===linZexuId)return linZexuEpisode();
  if(story.story_id===yuanmingyuanId)return yuanmingyuanEpisode(story.quote);
  if(story.story_id===shiDakaiId)return shiDakaiEpisode();
  if(story.story_id===guoSongtaoId)return guoSongtaoEpisode(story.quote);
  if(story.story_id===zuogongWillowId)return zuogongWillowEpisode(story.quote);
  if(story.story_id===westernCampaignId)return westernCampaignEpisode();
  if(story.story_id===ironTearsId)return ironTearsEpisode();
  if(story.story_id===chineseExclusionId)return chineseExclusionEpisode();
  if(story.story_id===zhennanId)return zhennanEpisode();
  if(story.story_id===zuoBaoguiId)return zuoBaoguiEpisode(story.quote);
  if(story.story_id===liugongdaoId)return liugongdaoEpisode();
  if(story.story_id===tanSitongId)return tanSitongEpisode(story.quote);
  if(story.story_id===guangxuId)return guangxuEpisode(story.quote);
  if(story.story_id===zhanTianyouId)return zhanTianyouEpisode(story.quote);
  if(story.story_id===qiuJinId)return qiuJinEpisode(story.quote);
  if(story.story_id===qiaopiId)return qiaopiEpisode(story.quote);
  if(story.story_id===wuLiandeId)return wuLiandeEpisode(story.quote);
  if(story.story_id===burmaRoadId)return burmaRoadEpisode();
  if(story.story_id===sichuanArmyId)return sichuanArmyEpisode();
  if(story.story_id===sihangId)return sihangEpisode();
  if(story.story_id===jiangZhuyunId)return jiangZhuyunEpisode(story.quote);
  if(story.story_id===abingId)return abingEpisode();
  if(story.story_id===qianXuesenId)return qianXuesenEpisode(story.quote);
  if(story.story_id===tombKeepersId)return tombKeepersEpisode(story.quote);
  if(story.story_id===yangQiuId)return yangQiuEpisode();
  if(story.story_id===liangCityId)return liangCityEpisode();
  if(story.story_id===shangganlingId)return shangganlingEpisode();
  if(story.story_id===tangFeifanId)return tangFeifanEpisode();
  if(story.story_id===duguimaId)return duguimaEpisode();
  if(story.story_id===canalForestId)return canalForestEpisode();
  if(story.story_id===yuMinId)return yuMinEpisode();
  if(story.story_id===jiaoYulouId)return jiaoYulouEpisode();
  if(story.story_id===yuYouRenId)return yuYouRenEpisode();
  if(story.story_id===yuanLongpingId)return yuanLongpingEpisode();
  if(story.story_id===thirdFrontId)return thirdFrontEpisode();
  if(story.story_id===guoYonghuaiId)return guoYonghuaiEpisode(story.quote);
  if(story.story_id===tangshanEarthquakeId)return tangshanEarthquakeEpisode(story.quote);
  if(story.story_id===liuGaokaoId)return liuGaokaoEpisode();
  if(story.story_id===chenTypesettingId)return chenTypesettingEpisode();
  if(story.story_id===ruralTeacherId)return ruralTeacherEpisode(story.quote);
  if(story.story_id===wangShunyouId)return wangShunyouEpisode(story.quote);
  if(story.story_id===wangWeiId)return wangWeiEpisode(story.quote);
  if(story.story_id===sunZhigangId)return sunZhigangEpisode();
  if(story.story_id===nanRendongId)return nanRendongEpisode(story.quote);
  if(story.story_id===huangXuhuaId)return huangXuhuaEpisode(story.quote);
  if(story.story_id===kaishanIslandId)return kaishanIslandEpisode();
  if(story.story_id===dongLishengId)return dongLishengEpisode();
  if(story.story_id===liuHulanId)return liuHulanEpisode();
  if(story.story_id===wenYiduoId)return wenYiduoEpisode(story.quote);
  if(story.story_id===changShuhongId)return changShuhongEpisode(story.quote);
  if(story.story_id===daiAnlanId)return daiAnlanEpisode();
  if(story.story_id===jizhongId)return jizhongEpisode();
  if(story.story_id===zuoQuanId)return zuoQuanEpisode(story.quote);
  if(story.story_id===famineId)return famineEpisode();
  if(story.story_id===langyaId)return langyaEpisode();
  if(story.story_id===zizhongId)return zizhongEpisode(story.quote);
  if(story.story_id===jingyuId)return jingyuEpisode(story.quote);
  if(story.story_id===nanqiaoId)return nanqiaoEpisode(story.quote);
  if(story.story_id===taierzhuangId)return taierzhuangEpisode();
  if(story.story_id===luZuofuId)return luZuofuEpisode(story.quote);
  if(story.story_id===chenHuaiminId)return chenHuaiminEpisode(story.quote);
  if(story.story_id===eightWomenId)return eightWomenEpisode(story.quote);
  if(story.story_id===tengxianId)return tengxianEpisode(story.quote);
  if(story.story_id===nanjingAlbumId)return nanjingAlbumEpisode();
  if(story.story_id===zhaoYimanId)return zhaoYimanEpisode();
  if(story.story_id===fangZhiminId)return fangZhiminEpisode();
  if(story.story_id===jiHongchangId)return jiHongchangEpisode();
  if(story.story_id===wangGuoweiId)return wangGuoweiEpisode();
  if(story.story_id===shenShouId)return shenShouEpisode();
  if(story.story_id===angelIslandId)return angelIslandEpisode();
  if(story.story_id===zhangJianId)return zhangJianEpisode(story.quote);
  if(story.story_id===taiwan1895Id)return taiwan1895Episode(story.quote);
  if(story.story_id===dengShichangId)return dengShichangEpisode(story.quote);
  if(story.story_id===wuXunId)return wuXunEpisode(story.quote);
  if(story.story_id===weiYuanId)return weiYuanEpisode(story.quote);
  if(story.story_id===zhenjiangRefugeesId)return zhenjiangRefugeesEpisode();
  if(story.story_id===caoXueqinId)return caoXueqinEpisode(story.quote);
  if(story.story_id===nalanLushiId)return nalanLushiEpisode(story.quote);
  if(story.story_id===zhangHuangyanId)return zhangHuangyanEpisode();
  if(story.story_id===liuRushiId)return liuRushiEpisode(story.quote);
  if(story.story_id===huangZongxiId)return huangZongxiEpisode(story.quote);
  if(story.story_id===zeelandiaId)return zeelandiaEpisode();
  if(story.story_id===daiMingshiId)return daiMingshiEpisode(story.quote);
  if(story.story_id===guanChenId)return guanChenEpisode(story.quote);
  if(story.story_id===linJueminId)return linJueminEpisode(story.quote);
  if(story.story_id===songJiaorenId)return songJiaorenEpisode(story.quote);
  if(story.story_id===palaceRelicsId)return palaceRelicsEpisode(story.quote);
  if(story.story_id===liandaId)return liandaEpisode(story.quote);
  if(story.story_id===lisbonMaruId)return lisbonMaruEpisode(story.quote);
  if(story.story_id===dachenId)return dachenEpisode();
  if(story.story_id===dengJiaxianId)return dengJiaxianEpisode(story.quote);
  if(story.story_id===veteransReturnId)return veteransReturnEpisode(story.quote);
  if(story.story_id===zhangGuimeiId)return zhangGuimeiEpisode(story.quote);
  if(story.story_id===yingxiuId)return yingxiuEpisode();
  if(story.story_id===huangDanianId)return huangDanianEpisode(story.quote);
  if(story.story_id===xuanzangId)return xuanzangEpisode();
  if(story.story_id===liuYuId)return liuYuEpisode();
  if(story.story_id===zuTiId)return zuTiEpisode({chronological:true});
  if(story.story_id===anxiBeitingId)return anxiBeitingEpisode();
  const {opening,action,outcome,memory}=story.episode;
  const place=story.event_place;
  const focus=place.off_map?{}:{center:place.coords,zoom:3.2};
  const anchor=mapShot(story.map_id,focus,place.off_map?[]:[{type:"light",places:["event"]}]);
  const scene={places:{event:place}};
  const framing=(phase,narration)=>({...anchor,scene,phase,narration,time:reading(narration,3500,11000)});
  const body=featureShots.map((shot,originalOrder)=>({
    ...shot,originalOrder,phase:"action",
    ...(hasScreenplay?{}:{narration:action,time:reading(action,3500,10500)}),
  }));
  const episode=[
    framing("opening",opening),
    ...body,
    {...framing("aftermath",outcome+memory),outcome,memory},
  ];
  return story.story_id===yizhouId?editYizhou(episode,story):episode;
}

export function buildSeries(definition,stops,scenes,catalog,voice,{episodes=true}={}) {
  const entries=new Map(scenes.map(scene=>[scene.story_id,scene]));
  const indexed=[...stops].sort((a,b)=>a.order-b.order).map(stop=>{
    const data=catalog[stop.story_id];
    if(!data?.episode)throw new Error("故事缺少完整讲述索引："+stop.story_id);
    const story={...stop,...data,shortName:entries.get(stop.story_id)?.title||compactTitle(data.title)};
    story.mark=marker(story);
    return story;
  });
  const supplements={[qinLetterId]:liyeStory,[shaqiuId]:dazeStory};
  const indexedById=new Map(indexed.map(story=>[story.story_id,story]));
  const handoffs=new Map([[chuHanId,wujiangId],[chaoCuoId,zhouYafuId]]
    .filter(([before,after])=>indexedById.has(before)&&indexedById.has(after)));
  const followed=new Set(handoffs.values());
  const ordered=episodes ? indexed.flatMap(story=>{
    if(followed.has(story.story_id))return [];
    const supplement=supplements[story.story_id];
    // Tell the next perspective on the same event before moving on chronologically.
    const followup=indexedById.get(handoffs.get(story.story_id));
    if(followup)return [story,followup];
    return supplement ? [story,{...supplement,mark:marker(supplement),supplemental:true}] : [story];
  }) : indexed;
  const nextStory=new Map(ordered.slice(0,-1).map((story,index)=>[story.story_id,ordered[index+1]]));
  const chapters=definition.chapters;
  const units=[],frames=[],byStory=new Map();
  let duration=0;
  function add(unit,shots) {
    unit.start=duration;
    unit.index=units.length;
    unit.frames=shots.map((shot,i)=>{
      const recording=voice?.shots.get(voiceKey(unit.key,i));
      if(voice&&(!recording||recording.start+recording.track.start!==duration)){
        throw new Error("画面缺少对应配音或时间错位："+unit.key+"/"+i);
      }
      const frame={unit,shot,start:duration,end:duration+(recording?.length??shot.time),
        order:i,index:frames.length,recording};
      duration=frame.end;
      frames.push(frame);
      return frame;
    });
    unit.end=duration;
    units.push(unit);
    if(unit.story)byStory.set(unit.story.story_id,unit);
  }
  const prologue=chapters[0],epilogue=chapters.at(-1);
  const chronology=[...indexed].sort((a,b)=>a.year-b.year||a.order-b.order);
  add({key:prologue.id,kind:"prologue",chapter:prologue,dots:chronology.map(placeDot)},
    [{...mapShot("today"),time:6800}]);
  for(const chapter of chapters.filter(chapter=>chapter.eras)){
    const stories=ordered.filter(story=>story.chapter_id===chapter.id);
    const byAnchor=new Map(themes[chapter.id].map(([id,title,line])=>[id,{title,line}]));
    const maps=[...(chapter.lead_in_map?[chapter.lead_in_map]:[]),...chapter.maps];
    add({key:chapter.id,kind:"background",chapter,dots:[]},[
      {...mapShot(maps[0]),time:6900},
    ]);
    let theme,previous=null,seen=[];
    for(const story of stories){
      if(byAnchor.has(story.story_id)){
        theme=byAnchor.get(story.story_id);
        add({key:story.story_id+"-thread",kind:"thread",chapter,theme,dots:[...seen]},
          [{...mapShot(story.map_id),time:reading(theme.line,4500,6900)}]);
      }
      if(!theme)throw new Error("本段缺少开场线索："+chapter.id);
      const scene=entries.get(story.story_id);
      const featureShots=scene?sceneShots(scene,story):[basicShot(story)];
      if(!scene)featureShots[0].time=reading(featureShots[0].narration,3350,5100);
      const caseTitle={
        [boyiId]:boyiTitle,[zhaoWangId]:zhaoWangTitle,[yuDingId]:yuDingTitle,[shaoGongId]:shaoGongTitle,
        [xianGaoId]:xianGaoTitle,[zhaoOrphanId]:zhaoOrphanTitle,[qiLiangWifeId]:qiLiangWifeTitle,[confuciusId]:confuciusTitle,
        [yurangId]:yurangTitle,[liyeId]:liyeTitle,[shaqiuId]:shaqiuTitle,[dazeId]:dazeTitle,
        [chuHanId]:chuHanTitle,[wujiangId]:wujiangTitle,[tianHengId]:tianHengTitle,[hanXinId]:hanXinTitle,[jiaYiId]:jiaYiTitle,[tiyingId]:tiyingTitle,[nanyuanId]:nanyuanTitle,[chaoCuoId]:chaoCuoTitle,
        [zhouYafuId]:zhouYafuTitle,[ganFuId]:ganFuTitle,[jiAnId]:jiAnTitle,[weiQingId]:weiQingTitle,
        [huoQubingId]:huoQubingTitle,[liGuangId]:liGuangTitle,[simaQianId]:simaQianTitle,
        [juyanClerksId]:juyanClerksTitle,[chenTangId]:chenTangTitle,[wangZhaojunId]:wangZhaojunTitle,
        [liShanId]:liShanTitle,
        [maYuanId]:maYuanTitle,
        [mengGuangId]:mengGuangTitle,
        [fanQiangId]:fanQiangTitle,
        [banChaoId]:banChaoTitle,
        [baoChuId]:baoChuTitle,
        [guoZhouId]:guoZhouTitle,
        [caiYanId]:caiYanTitle,
        [jianglingId]:jianglingTitle,
        [caoZhiId]:caoZhiTitle,
        [wuzhangId]:wuzhangTitle,
        [caoMaoId]:caoMaoTitle,
        [shuSuccessorsId]:shuSuccessorsTitle,
        [jiangWeiId]:jiangWeiTitle,
        [yuGunId]:yuGunTitle,
        [liuKunId]:liuKunTitle,
        [feishuiId]:feishuiTitle,
        [taoId]:taoTitle,
        [tanId]:tanTitle,
        [mulanId]:mulanTitle,
        [huluId]:huluTitle,
        [lanlingId]:lanlingTitle,
        [wangBoId]:wangBoTitle,
        [tianbaoReportsId]:tianbaoReportsTitle,
        [jianzhenId]:jianzhenTitle,
        [liangSongPoetsId]:liangSongPoetsTitle,
        [duFuId]:duFuTitle,
        [gaoFengId]:gaoFengTitle,
        [maweiId]:maweiTitle,
        [nanJiyunId]:nanJiyunTitle,
        [twoCapitalsId]:twoCapitalsTitle,
        [baiYuanId]:baiYuanTitle,
        [liuLiuId]:liuLiuTitle,
        [zhangYichaoId]:zhangYichaoTitle,
        [hehuangEldersId]:hehuangEldersTitle,
        [caoYijinId]:caoYijinTitle,
        [dunhuangScribesId]:dunhuangScribesTitle,
        [jianzhou945Id]:jianzhou945Title,
        [dunhuangWomenId]:dunhuangWomenTitle,
        [chaiRongId]:chaiRongTitle,
        [liYuAfterJinlingId]:liYuAfterJinlingTitle,
        [diQingId]:diQingTitle,
        [liQingzhaoId]:liQingzhaoTitle,
        [yueCaseId]:yueCaseTitle,
        [xinQijiId]:xinQijiTitle,
        [liangZhuId]:liangZhuTitle,
        [shenGardenId]:shenGardenTitle,
        [shiErId]:shiErTitle,
        [yuJieId]:yuJieTitle,
        [bayanId]:bayanTitle,
        [zhengSixiaoId]:zhengSixiaoTitle,
        [xieFangdeId]:xieFangdeTitle,
        [zhaoMengfuId]:zhaoMengfuTitle,
        [douEId]:douETitle,
        [dengLetterId]:dengLetterTitle,
        [anqingId]:anqingTitle,
        [wangDeedId]:wangDeedTitle,
        [beijingDefenseId]:beijingDefenseTitle,
        [longchangId]:longchangTitle,
        [xiangjiId]:xiangjiTitle,
        [yangJishengId]:yangJishengTitle,
        [taizhouId]:taizhouTitle,
        [panJixunId]:panJixunTitle,
        [haiRuiId]:haiRuiTitle,
        [zhangJuzhengId]:zhangJuzhengTitle,
        [geChengId]:geChengTitle,
        [xuGuangqiId]:xuGuangqiTitle,
        [liaodongRefugeesId]:liaodongRefugeesTitle,
        [qinLiangyuId]:qinLiangyuTitle,
        [zhouShunchangId]:zhouShunchangTitle,
        [xiongTingbiId]:xiongTingbiTitle,
        [zuoGuangdouId]:zuoGuangdouTitle,
        [ningyuanId]:ningyuanTitle,
        [sheGuardianId]:sheGuardianTitle,
        [songYingxingId]:songYingxingTitle,
        [luXiangshengId]:luXiangshengTitle,
        [wuYouxingId]:wuYouxingTitle,
        [chongzhenId]:chongzhenTitle,
        [yangzhouId]:yangzhouTitle,
        [jiadingId]:jiadingTitle,
        [guYanwuId]:guYanwuTitle,
        [xiaWanchunId]:xiaWanchunTitle,
        [liDingguoId]:liDingguoTitle,
        [zeelandiaId]:zeelandiaTitle,
        [huangZongxiId]:huangZongxiTitle,
        [chenYunId]:chenYunTitle,
        [xieQinggaoId]:xieQinggaoTitle,
        [linZexuId]:linZexuTitle,
        [zhenjiangRefugeesId]:zhenjiangRefugeesTitle,
        [weiYuanId]:weiYuanTitle,
        [wuXunId]:wuXunTitle,
        [yuanmingyuanId]:yuanmingyuanTitle,
        [shiDakaiId]:shiDakaiTitle,
        [guoSongtaoId]:guoSongtaoTitle,
        [zuogongWillowId]:zuogongWillowTitle,
        [westernCampaignId]:westernCampaignTitle,
        [ironTearsId]:ironTearsTitle,
        [chineseExclusionId]:chineseExclusionTitle,
        [zhennanId]:zhennanTitle,
        [zuoBaoguiId]:zuoBaoguiTitle,
        [dengShichangId]:dengShichangTitle,
        [taiwan1895Id]:taiwan1895Title,
        [zhangJianId]:zhangJianTitle,
        [liugongdaoId]:liugongdaoTitle,
        [tanSitongId]:tanSitongTitle,
        [guangxuId]:guangxuTitle,
        [zhanTianyouId]:zhanTianyouTitle,
        [qiuJinId]:qiuJinTitle,
        [qiaopiId]:qiaopiTitle,
        [wuLiandeId]:wuLiandeTitle,
        [angelIslandId]:angelIslandTitle,
        [shenShouId]:shenShouTitle,
        [wangGuoweiId]:wangGuoweiTitle,
        [jiHongchangId]:jiHongchangTitle,
        [fangZhiminId]:fangZhiminTitle,
        [zhaoYimanId]:zhaoYimanTitle,
        [burmaRoadId]:burmaRoadTitle,
        [sichuanArmyId]:sichuanArmyTitle,
        [sihangId]:sihangTitle,
        [famineId]:famineTitle,
        [zuoQuanId]:zuoQuanTitle,
        [jizhongId]:jizhongTitle,
        [daiAnlanId]:daiAnlanTitle,
        [changShuhongId]:changShuhongTitle,
        [wenYiduoId]:wenYiduoTitle,
        [liuHulanId]:liuHulanTitle,
        [dongLishengId]:dongLishengTitle,
        [jiangZhuyunId]:jiangZhuyunTitle,
        [abingId]:abingTitle,
        [qianXuesenId]:qianXuesenTitle,
        [tombKeepersId]:tombKeepersTitle,
        [yangQiuId]:yangQiuTitle,
        [liangCityId]:liangCityTitle,
        [shangganlingId]:shangganlingTitle,
        [tangFeifanId]:tangFeifanTitle,
        [duguimaId]:duguimaTitle,
        [canalForestId]:canalForestTitle,
        [yuMinId]:yuMinTitle,
        [jiaoYulouId]:jiaoYulouTitle,
        [yuYouRenId]:yuYouRenTitle,
        [yuanLongpingId]:yuanLongpingTitle,
        [thirdFrontId]:thirdFrontTitle,
        [guoYonghuaiId]:guoYonghuaiTitle,
        [tangshanEarthquakeId]:tangshanEarthquakeTitle,
        [liuGaokaoId]:liuGaokaoTitle,
        [chenTypesettingId]:chenTypesettingTitle,
        [ruralTeacherId]:ruralTeacherTitle,
        [wangShunyouId]:wangShunyouTitle,
        [wangWeiId]:wangWeiTitle,
        [sunZhigangId]:sunZhigangTitle,
        [nanRendongId]:nanRendongTitle,
        [huangXuhuaId]:huangXuhuaTitle,
        [kaishanIslandId]:kaishanIslandTitle,
        [langyaId]:langyaTitle,
        [zizhongId]:zizhongTitle,
        [jingyuId]:jingyuTitle,
        [nanqiaoId]:nanqiaoTitle,
        [taierzhuangId]:taierzhuangTitle,
        [luZuofuId]:luZuofuTitle,
        [chenHuaiminId]:chenHuaiminTitle,
        [eightWomenId]:eightWomenTitle,
        [tengxianId]:tengxianTitle,
        [nanjingAlbumId]:nanjingAlbumTitle,
        [caoXueqinId]:caoXueqinTitle,
        [nalanLushiId]:nalanLushiTitle,
        [zhangHuangyanId]:zhangHuangyanTitle,
        [liuRushiId]:liuRushiTitle,
        [baziId]:baziTitle,
        [huangzhouId]:huangzhouTitle,
        [wangFuId]:wangFuTitle,
        [biShengId]:biShengTitle,
        [yingxiuId]:"汶川地震和映秀救援",[huangDanianId]:"黄大年回到地质宫",
      }[story.story_id] || additionalPreQin[story.story_id]?.[0];
      add({key:story.story_id,kind:"story",chapter,theme,story,previous,featureShots,caseTitle,dots:[...seen]},
        episodes?episodeShots(story,featureShots,Boolean(scene)):featureShots);
      if(!story.supplemental)seen.push(placeDot(story));
      previous=story;
    }
    add({key:chapter.id+"-end",kind:"closing",chapter,theme,dots:seen},
      [{...mapShot(maps.at(-1)),time:5000}]);
  }
  add({key:epilogue.id,kind:"epilogue",chapter:epilogue,
    dots:indexed.flatMap(story=>story.visit.map(place=>({story,place:{...place,off_map:offMap(place.coords)}})))},
    [{...mapShot("today"),time:7000}]);
  if(voice&&(duration!==voice.duration||frames.length!==voice.shots.size))throw new Error("配音与画面数量不一致");
  return {chapters,ordered,units,frames,byStory,nextStory,duration};
}

export function frameAt(series,time) {
  return unitAt(series.frames,clamp(time,0,series.duration-1)).unit;
}
