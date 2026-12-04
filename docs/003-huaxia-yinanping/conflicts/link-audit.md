# 《华夏对抗史》外链巡检清单

2026-12-03 运行 `node tools/validate_atlas.js --links`，并定向复查替代网址。按替换后的引用去重，860 个公开网址中有 624 个收到可用响应，0 个确认失效，236 个待核实。待核实原因包括超时、访问限制、服务器响应及连接错误。

## 明确失效的替换记录

香港差饷物业估价署旧年表 PDF 返回 404。香港岛的占领记录改引 1893 年出版的《Europe in China》第九章，换约日期改引《虎门条约》序文。定向复查时，《虎门条约》返回 200。《Europe in China》正文已核对，命令行探测仍超时，故列入待核实。

## 待核实原因

- `ECONNRESET` · 162 条
- `TimeoutError` · 48 条
- `ERR_TLS_CERT_ALTNAME_INVALID` · 7 条
- `403` · 6 条
- `DEPTH_ZERO_SELF_SIGNED_CERT` · 5 条
- `UND_ERR_SOCKET` · 3 条
- `ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED` · 2 条
- `503` · 1 条
- `429` · 1 条
- `CERT_HAS_EXPIRED` · 1 条

## 逐网址清单

条目 ID 对应项目中的事件、故事、人物或专题。同一网页上指向不同段落的链接合并计数。

### 720.1911museum.cn · 1 条

- `ERR_TLS_CERT_ALTNAME_INVALID` · `second-revolution-1913` · <https://720.1911museum.cn/list_30.html>

### aa.archives.gov.tw · 1 条

- `ECONNRESET` · `jinan-northern-expedition-and-withdrawal, jinan-incident-and-withdrawal` · <https://aa.archives.gov.tw/ELK/SearchDetailed?SystemID=MDAwMDE3MTc5Mg%3D%3D>

### afrc.mnd.gov.tw · 1 条

- `ECONNRESET` · `taierzhuang-xuzhou-1938, battle-of-wuhan-1938` · <https://afrc.mnd.gov.tw/faith_martyr/Content.aspx?ID=&MenuID=437>

### ahonline.drnh.gov.tw · 2 条

- `ECONNRESET` · `northern-expedition` · <https://ahonline.drnh.gov.tw/index.php?act=Archive%2FSearch%2FeyJxdWVyeSI6W3siZmllbGQiOiJpbl9zdG9yZV9ubyIsInZhbHVlIjoiMDAxMDAwMDA1NjY0QSIsImF0dHIiOiIrIn1dfQ%3D%3D>
- `ECONNRESET` · `burma-expedition-1942` · <https://ahonline.drnh.gov.tw/index.php?act=Archive%2FSearch%2FeyJxdWVyeSI6W3siZmllbGQiOiJpbl9zdG9yZV9ubyIsInZhbHVlIjoiMDAyMDAwMDAxMTk1QSIsImF0dHIiOiIrIn1dfQ%3D%3D>

### archives.ith.sinica.edu.tw · 4 条

- `TimeoutError` · `taiwan-yiwei-handover-1895, late-qing-ports/keelung, late-qing-ports/penghu-magong` · <https://archives.ith.sinica.edu.tw/collections_con.php?no=166>
- `TimeoutError` · `taiwan-cession-and-resistance, taiwan-yiwei-handover-1895, liu-yongfu` · <https://archives.ith.sinica.edu.tw/collections_con.php?no=167>
- `TimeoutError` · `taiwan-cession-and-resistance, taiwan-yiwei-handover-1895` · <https://archives.ith.sinica.edu.tw/collections_con.php?no=169>
- `TimeoutError` · `mudan-ryukyu-and-paiwan, mudan-expedition-1874` · <https://archives.ith.sinica.edu.tw/collections_con.php?no=84>

### art.archives.gov.tw · 2 条

- `ECONNRESET` · `sino-japanese-war-1937` · <https://art.archives.gov.tw/tw/art/1785.html>
- `ECONNRESET` · `civil-war-turning-points, huaihai-campaign-1948` · <https://art.archives.gov.tw/tw/art/2004.html>

### bva.jinan.gov.cn · 1 条

- `TimeoutError` · `jinan-campaign-1948` · <https://bva.jinan.gov.cn/col35120/art/2020/art_35120_4760459.html>

### ccj.pku.edu.cn · 1 条

- `TimeoutError` · `tang-silla-alliance-and-break, tang-korean-peninsula` · <https://ccj.pku.edu.cn/article/info?id=312603733>

### cdn.hebeidangshi.org.cn · 1 条

- `TimeoutError` · `hundred-regiments-1940` · <https://cdn.hebeidangshi.org.cn/single/17/24174.html>

### css.hunan.gov.cn · 1 条

- `ECONNRESET` · `changsha-hengyang-campaigns` · <https://css.hunan.gov.cn/css/tslm/hxws/wssy/201204/sxrj_52819_13/201609/t20160905_3253626.html>

### dag.nanjing.gov.cn · 2 条

- `ECONNRESET` · `resistance-handover/nanjing-urban` · <https://dag.nanjing.gov.cn/daggk/gzjs/>
- `ECONNRESET` · `sun-yat-sen` · <https://dag.nanjing.gov.cn/dawh/bycg/202212/t20221201_3770942.html>

### daj.shaanxi.gov.cn · 1 条

- `ECONNRESET` · `wei-qing` · <https://daj.shaanxi.gov.cn/Article/View?id=4134>

### daj.yueyang.gov.cn · 1 条

- `ECONNRESET` · `zuo-zongtang` · <https://daj.yueyang.gov.cn/6630/6648/71780/content_2356646.html>

### dangshi.people.com.cn · 5 条

- `ERR_TLS_CERT_ALTNAME_INVALID` · `truce-collapse-and-dabie` · <https://dangshi.people.com.cn/n/2013/0705/c85037-22091363.html>
- `ERR_TLS_CERT_ALTNAME_INVALID` · `resistance-handover/tingchigang-hq` · <https://dangshi.people.com.cn/n/2014/0208/c138896-24299997-2.html>
- `ERR_TLS_CERT_ALTNAME_INVALID` · `north-china-1931-1937/lugou-wanping-1937` · <https://dangshi.people.com.cn/n/2014/0331/c85037-24778065.html>
- `ERR_TLS_CERT_ALTNAME_INVALID` · `zhegan-campaign-1942` · <https://dangshi.people.com.cn/n/2014/1213/c85037-26201728.html>
- `ERR_TLS_CERT_ALTNAME_INVALID` · `ichigo-henan-guangxi-1944` · <https://dangshi.people.com.cn/n/2015/0429/c85037-26926353.html>

### dfz.cq.gov.cn · 2 条

- `ECONNRESET` · `southern-ming-southwest/chengdu, southern-ming-southwest/chongqing` · <https://dfz.cq.gov.cn/fzyd/qk/202311/P020230705825686427818.pdf>
- `ECONNRESET` · `southern-ming-southwest/chongqing` · <https://dfz.cq.gov.cn/zqlswh/rwby_417819/202311/t20231102_12510541.html>

### dfz.jl.gov.cn · 2 条

- `ECONNRESET` · `resistance-handover/changchun-urban` · <https://dfz.jl.gov.cn/zsjl/201108/t20110802_5216379.html>
- `ECONNRESET` · `liao-conquest-of-balhae` · <https://dfz.jl.gov.cn/zsjl/201111/t20111122_5216469.html>

### dfz.nanjing.gov.cn · 1 条

- `ECONNRESET` · `yangtze-crossing-campaign-1949` · <https://dfz.nanjing.gov.cn/gzdt/202404/t20240424_4215576.html>

### dfz.shaanxi.gov.cn · 7 条

- `ECONNRESET` · `song-jin-west/shangzhou, song-jin-west/shangjin, song-jin-west/fengyang` · <https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/aks_16206/201405/P020240923612325438013.pdf>
- `ECONNRESET` · `song-jin-west/heshangyuan` · <https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/bjs_16199/201405/P020240923617270088401.pdf>
- `ECONNRESET` · `chuan-shaan-song-jin` · <https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/hzs_16205/201405/P020240923623093011396.pdf>
- `ECONNRESET` · `song-jin-west/qianyou` · <https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/sls_16207/201405/P020240923605552014259.pdf>
- `ECONNRESET` · `song-jin-west/qianyou` · <https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/sls_16207/201405/P020240923607766472411.pdf>
- `TimeoutError` · `dashun-tongguan` · <https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923625160882829.pdf>
- `ECONNRESET` · `sanchuankou-yanzhou` · <https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/yas_16203/201405/P020240923616915252143.pdf>

### dfzb.abazhou.gov.cn · 2 条

- `ECONNRESET` · `jinchuan-after-war-garrisons, qing-jinchuan-wars` · <https://dfzb.abazhou.gov.cn/abzdfsbgs/c104050/201904/d2bc461469c34085b904a1337d6e7c43.shtml>
- `ECONNRESET` · `jinchuan-two-wars-and-local-rule` · <https://dfzb.abazhou.gov.cn/abzdfsbgs/c104057/201904/36dbd6a0c17d44d3aebe508f8142f577.shtml>

### dfzb.suzhou.gov.cn · 1 条

- `ECONNRESET` · `han-shizhong` · <https://dfzb.suzhou.gov.cn/dfzb/fzxh/200905/47516e5ee962413299898a0b557f97bb.shtml>

### dgsk.dg.gov.cn · 1 条

- `ECONNRESET` · `lin-zexu` · <https://dgsk.dg.gov.cn/dgsk/s29998/202106/4ddb6095537b471c9f5865cc739405b5.shtml>

### digitalarchive.npm.gov.tw · 7 条

- `ECONNRESET` · `yan-zhenqing` · <https://digitalarchive.npm.gov.tw/Collection/Detail?dep=P&id=3>
- `ECONNRESET` · `song-taizu` · <https://digitalarchive.npm.gov.tw/Collection/Detail/1864?dep=P>
- `ECONNRESET` · `qing-dzungar-tarim, qing-burmese-war` · <https://digitalarchive.npm.gov.tw/Collection/Detail/1907?dep=P>
- `ECONNRESET` · `song-gaozong` · <https://digitalarchive.npm.gov.tw/Collection/Detail/22629?dep=P>
- `ECONNRESET` · `le-yi, leyi-tian-dan-qi` · <https://digitalarchive.npm.gov.tw/Collection/Detail/29270?dep=P>
- `ECONNRESET` · `yan-zhenqing` · <https://digitalarchive.npm.gov.tw/Collection/Detail/29609?dep=P>
- `ECONNRESET` · `an-lushan-tang-resistance` · <https://digitalarchive.npm.gov.tw/Collection/Detail/3?dep=P>

### digitalatlas.ascdc.sinica.edu.tw · 1 条

- `TimeoutError` · `kangxi` · <https://digitalatlas.ascdc.sinica.edu.tw/map_detail.jsp?id=A103000041>

### dsyjy.yantai.gov.cn · 1 条

- `ECONNRESET` · `qi-jiguang` · <https://dsyjy.yantai.gov.cn/art/2010/11/15/art_1324_377726.html>

### emuseum.mfah.org · 1 条

- `403` · `guo-ziyi` · <https://emuseum.mfah.org/objects/155609/guo-ziyis-birthday-banquet>

### en.wikisource.org · 1 条

- `TimeoutError` · `late-qing-ports/hong-kong-island（定向复查；网页正文已人工核对）` · <https://en.wikisource.org/wiki/Europe_in_China/Chapter_9>

### fncjz.jszwfw.gov.cn · 1 条

- `ECONNRESET` · `resistance-handover/tingchigang-hq` · <https://fncjz.jszwfw.gov.cn/index.html>

### fushun.gov.cn · 1 条

- `ECONNRESET` · `tang-korean-peninsula` · <https://fushun.gov.cn/005/005002/20210706/8dd202c3-afc1-4ca6-a406-4f77f3dbe8d4.html>

### hbww.org.cn · 1 条

- `TimeoutError` · `gou-jian` · <https://hbww.org.cn/cszl/p/7387.html>

### historic.tainan.gov.tw · 1 条

- `TimeoutError` · `zheng-chenggong` · <https://historic.tainan.gov.tw/index.php?id=58&index=4&lang=cht&option=module&task=pageinfo>

### hzwmw.hzxcw.gov.cn · 1 条

- `TimeoutError` · `yue-fei` · <https://hzwmw.hzxcw.gov.cn/content/content_46262.html>

### innovation.jinan.gov.cn · 1 条

- `ECONNRESET` · `xin-qiji` · <https://innovation.jinan.gov.cn/col116736/art/2025/art_116736_4826990.html>

### iqh.ruc.edu.cn · 3 条

- `DEPTH_ZERO_SELF_SIGNED_CERT` · `ningyuan-ningjin` · <https://iqh.ruc.edu.cn/old/qdbjmzyj/bj_ztyj/dbbj/e638725cf7d345a8831c4ae3e0c92b90.htm>
- `DEPTH_ZERO_SELF_SIGNED_CERT` · `first-kuomintang-communist-war` · <https://iqh.ruc.edu.cn/old/qdshsyj/glygs/0552a16801384018a8cf5598f227f06d.htm>
- `DEPTH_ZERO_SELF_SIGNED_CERT` · `yuanfeng-western-xia-wars` · <https://iqh.ruc.edu.cn/old/zglsdlyj/lsdl_sdkc/ac587ab42d414143b628e57e804af335.htm>

### jda.cq.gov.cn · 1 条

- `ECONNRESET` · `burma-road-and-home-front` · <https://jda.cq.gov.cn/web/article/web/content_1463121864266047488.html>

### jiashu.ruc.edu.cn · 2 条

- `DEPTH_ZERO_SELF_SIGNED_CERT` · `dai-anlan` · <https://jiashu.ruc.edu.cn/mtwz/ce63c92c25bb4670bb18dc60c28ab31e.htm>
- `DEPTH_ZERO_SELF_SIGNED_CERT` · `dai-anlan` · <https://jiashu.ruc.edu.cn/zxxx/24f9d108f8f74d40b679f894b1b15e10.htm>

### law.moj.gov.tw · 1 条

- `ECONNRESET` · `great-wall-tanggu-1933` · <https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=Y0010075>

### m.ccdi.gov.cn · 1 条

- `TimeoutError` · `zhang-zizhong` · <https://m.ccdi.gov.cn/content/43/06/4362.html>

### mzj.gz.gov.cn · 1 条

- `ECONNRESET` · `guangzhou-occupation-1938` · <https://mzj.gz.gov.cn/zt/2025/gzxcdmzdd/content/post_10394143.html>

### mzt.ln.gov.cn · 1 条

- `ECONNRESET` · `liaoshen-campaign-1948` · <https://mzt.ln.gov.cn/mzt/hdzl/decqgdmpczl/D98C976659C94F3FB01D54067339830D/>

### nchdb.boch.gov.tw · 1 条

- `ECONNRESET` · `mudan-ryukyu-and-paiwan, mudan-expedition-1874` · <https://nchdb.boch.gov.tw/assets/overview/historicSite/20230928000001>

### pa.hnu.edu.cn · 1 条

- `TimeoutError` · `zuo-zongtang` · <https://pa.hnu.edu.cn/info/1133/9004.htm>

### qdl.qa · 1 条

- `403` · `yaqub-beg, zuo-zongtang-yaqub-beg` · <https://qdl.qa/en/archive/81055/vdc_100057497980.0x00005b>

### sdaj.hunan.gov.cn · 2 条

- `ECONNRESET` · `changsha-hengyang-campaigns` · <https://sdaj.hunan.gov.cn/sdaj/ggfw/kfda/qzjsn/201512/t20151228_2792068.html>
- `ECONNRESET` · `changsha-hengyang-campaigns` · <https://sdaj.hunan.gov.cn/sdaj/xhyqk/dask/daskzz/zz2015/54394/54396/201502/t20150213_1977621.html>

### south.npm.gov.tw · 1 条

- `ECONNRESET` · `gurkha-tibet-border-settlement, gurkha-tibet-war` · <https://south.npm.gov.tw/ckfinder/userfiles/files/%E9%81%A0%E6%96%B9%E7%9A%84%E6%88%B0%E7%88%AD%E5%B1%95%E8%A6%BD%E6%89%8B%E5%86%8A.pdf>

### sub.gxnews.com.cn · 1 条

- `TimeoutError` · `ichigo-henan-guangxi-1944` · <https://sub.gxnews.com.cn/staticpages/20210621/newgx60d05a84-20318682.shtml>

### szjggw.hangzhou.gov.cn · 1 条

- `ECONNRESET` · `yu-qian` · <https://szjggw.hangzhou.gov.cn/art/2016/5/4/art_811798_693329.html>

### szw.yancheng.gov.cn · 2 条

- `ECONNRESET` · `city-and-countryside-handover, resistance-handover/yancheng-old-county` · <https://szw.yancheng.gov.cn/art/2015/4/27/art_529_551394.html>
- `ECONNRESET` · `resistance-handover/yancheng-old-county` · <https://szw.yancheng.gov.cn/art/2017/12/28/art_542_330069.html>

### taicool.ith.sinica.edu.tw · 1 条

- `TimeoutError` · `sino-french-taiwan` · <https://taicool.ith.sinica.edu.tw/search-art-TS0000042703.html>

### taiwanoverseas.nmth.gov.tw · 1 条

- `ECONNRESET` · `keelung-penghu-french-withdrawal` · <https://taiwanoverseas.nmth.gov.tw/sino-french-war/>

### theme.npm.edu.tw · 2 条

- `UND_ERR_SOCKET` · `an-lushan` · <https://theme.npm.edu.tw/Academic/BookDownload.ashx?bid=712>
- `UND_ERR_SOCKET` · `zheng-yangtze-nanjing` · <https://theme.npm.edu.tw/Academic/ChineseArtDownload.ashx?bid=9752&eid=0>

### treaties.fcdo.gov.uk · 3 条

- `TimeoutError` · `treaty-ports-and-northeast, zhoushan-opium-war, late-qing-ports/archives, late-qing-ports/dinghai` · <https://treaties.fcdo.gov.uk/awweb/pdfopener?did=64138&md=1>
- `TimeoutError` · `weihai-yellow-sea, late-qing-ports/archives, late-qing-ports/weihaiwei` · <https://treaties.fcdo.gov.uk/data/Library2/pdf/1898-TS0014.pdf>
- `TimeoutError` · `jiangzi-and-lhasa-tibet, british-tibet-expedition-1904` · <https://treaties.fcdo.gov.uk/data/Library2/pdf/1906-TS0009.pdf>

### tzsz.zjtz.gov.cn · 1 条

- `ECONNRESET` · `ming-coastal-wokou` · <https://tzsz.zjtz.gov.cn/art/2013/6/25/art_1229142720_54040644.html>

### us.china-embassy.gov.cn · 1 条

- `ECONNRESET` · `paracel-naval-clash-1974` · <https://us.china-embassy.gov.cn/eng/sgxw/201406/t20140611_4409467.htm>

### whhlyt.hunan.gov.cn · 1 条

- `ECONNRESET` · `peng-dehuai` · <https://whhlyt.hunan.gov.cn/whhlyt/news/wlyw/201909/t20190910_5477912.html>

### whly.hebei.gov.cn · 1 条

- `ECONNRESET` · `resistance-handover/fuping-county-seat` · <https://whly.hebei.gov.cn/c/2023-08-03/573272.html>

### whsczfzd.beijing.gov.cn · 1 条

- `ECONNRESET` · `wen-tianxiang` · <https://whsczfzd.beijing.gov.cn/zwxx/gqgz/dcwhzf/201706/t20170615_3321392.html>

### wlt.hubei.gov.cn · 1 条

- `ECONNRESET` · `wu-yue-choices` · <https://wlt.hubei.gov.cn/bmdt/xydt/202309/t20230928_4872972.shtml>

### wlt.xizang.gov.cn · 1 条

- `ECONNRESET` · `tang-songzhou-638, songtsen-gampo, taizong-and-songtsen` · <https://wlt.xizang.gov.cn/ztzl_69/tuanjie/202206/t20220610_302323.html>

### wsb.xizang.gov.cn · 1 条

- `ECONNRESET` · `jiangzi-and-lhasa-tibet, british-tibet-expedition-1904` · <https://wsb.xizang.gov.cn/xzjx/xgzl/201711/t20171122_100912.html>

### wwj.baoji.gov.cn · 2 条

- `TimeoutError` · `zhou-settles-east` · <https://wwj.baoji.gov.cn/zzzb/wbwy/202505/t20250512_1147496.html>
- `ECONNRESET` · `huo-qubing` · <https://wwj.baoji.gov.cn/zzzb/wbwy/202505/t20250513_1148036.html>

### wwj.beijing.gov.cn · 4 条

- `ECONNRESET` · `yu-qian, ming-yingzong, yu-qian-yingzong` · <https://wwj.beijing.gov.cn/bjww/362749/362751/cs88/743937134/index.html>
- `ECONNRESET` · `fu-zuoyi` · <https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10864881/2020091610102620578.pdf>
- `ECONNRESET` · `wen-tianxiang` · <https://wwj.beijing.gov.cn/bjww/wwjzzcslm/1737418/1738081/gzdt53/10867421/2020092117004121523.pdf>
- `ECONNRESET` · `chongzhen` · <https://wwj.beijing.gov.cn/bjww/wwjzzcslm/1737418/1738081/gzdt53/744110013/index.html>

### www.baoding.gov.cn · 1 条

- `ECONNRESET` · `city-and-countryside-handover, resistance-handover/baoding-rail-city` · <https://www.baoding.gov.cn/bdgklist-70-37.html>

### www.beijing.gov.cn · 2 条

- `ECONNRESET` · `later-zhou-northern-campaign` · <https://www.beijing.gov.cn/renwen/pjsx/201901/t20190117_1874836.html>
- `ECONNRESET` · `sun-quan, xiao-chuo, liu-bei-sun-quan-yiling` · <https://www.beijing.gov.cn/renwen/sy/whkb/201912/t20191219_1867589.html>

### www.bjrd.gov.cn · 2 条

- `ECONNRESET` · `north-china-1931-1937/tongzhou-1933, north-china-1931-1937/beiping-1937` · <https://www.bjrd.gov.cn/fwhd/bjrdzz/2025n/d4q/202504/P020250430617612170883.pdf>
- `ECONNRESET` · `resistance-handover/beiping-city` · <https://www.bjrd.gov.cn/fwhd/bjrdzz/2025n/d4q/bjsq04/202504/t20250430_4079476.html>

### www.chnmuseum.cn · 1 条

- `TimeoutError` · `zhou-settles-east` · <https://www.chnmuseum.cn/Portals/0/web/zt/100n/guobao_content-5.html?id=27>

### www.dajs.gov.cn · 2 条

- `ECONNRESET` · `nanjing-defense-1937` · <https://www.dajs.gov.cn/art/2022/2/17/art_123_9670.html>
- `ECONNRESET` · `civil-war-turning-points, huaihai-campaign-1948` · <https://www.dajs.gov.cn/attach/0/73df62aec5664c068b590caf9873176f.pdf>

### www.dpm.org.cn · 1 条

- `TimeoutError` · `western-zhou-xianyun-in-bronze, western-zhou-xianyun` · <https://www.dpm.org.cn/Uploads/pdf/1566/T00077_00.pdf>

### www.drnh.gov.tw · 1 条

- `ECONNRESET` · `chiang-kai-shek` · <https://www.drnh.gov.tw/p/405-1003-16087,c182.php?Lang=zh-tw>

### www.fmprc.gov.cn · 3 条

- `ECONNRESET` · `sino-vietnam-land-boundary` · <https://www.fmprc.gov.cn/web/wjb_673085/zzjg_673183/xws_674681/xgxw_674683/200812/t20081231_7674258.shtml>
- `ECONNRESET` · `korea-armistice-line` · <https://www.fmprc.gov.cn/web/ziliao_674904/wjs_674919/2159_674923/200011/t20001107_7950018.shtml>
- `ECONNRESET` · `tang-jiaxuan` · <https://www.fmprc.gov.cn/wjb_673085/zzjg_673183/bjhysws_674671/bhgjty/ldbjty/202303/P020230320394630739842.pdf>

### www.forestry.gov.cn · 1 条

- `ECONNRESET` · `paracel-naval-clash-1974` · <https://www.forestry.gov.cn/c/www/dszl/657298.jhtml>

### www.fujian.gov.cn · 1 条

- `TimeoutError` · `ming-coastal-wokou` · <https://www.fujian.gov.cn/zwgk/ztzl/sxzygwzxsgzx/sdjj/wvjj/202401/t20240112_6378100.htm>

### www.funing.gov.cn · 1 条

- `ECONNRESET` · `resistance-handover/yancheng-old-county, resistance-handover/tingchigang-hq` · <https://www.funing.gov.cn/art/2024/5/30/art_44447_4197986.html>

### www.gutenberg.org · 1 条

- `503` · `jiangzi-and-lhasa-tibet, british-tibet-expedition-1904` · <https://www.gutenberg.org/files/48996/48996-h/48996-h.htm>

### www.gxdx.gov.cn · 1 条

- `ECONNRESET` · `kunlun-guinan-1939` · <https://www.gxdx.gov.cn/UploadFiles/Other/201509291014539162%E6%A1%82%E6%B5%B7%E8%AE%BA%E4%B8%9B2015-4-2.pdf>

### www.gxjjw.gov.cn · 2 条

- `ECONNRESET` · `feng-zicai` · <https://www.gxjjw.gov.cn/staticpages/20210311/gxjjw60498008-156034.shtml>
- `ECONNRESET` · `zhao-yiman` · <https://www.gxjjw.gov.cn/staticpages/20250710/gxjjw686eff3a-198031.shtml>

### www.gzsqw.org.cn · 1 条

- `TimeoutError` · `qishan, lin-qishan-opium` · <https://www.gzsqw.org.cn/c/sdfzpc/gmfy/4049.jhtml>

### www.hbda.gov.cn · 1 条

- `ECONNRESET` · `zhou-yu` · <https://www.hbda.gov.cn/info/535>

### www.hbzx.gov.cn · 1 条

- `ECONNRESET` · `southern-ming-southwest/maolu` · <https://www.hbzx.gov.cn/49/2017-04-24/52321.html>

### www.hljzx.gov.cn · 1 条

- `ECONNRESET` · `resistance-handover/mukden-urban` · <https://www.hljzx.gov.cn/contents/68/7114.html>

### www.hzzx.gov.cn · 1 条

- `ECONNRESET` · `qin-hui, yue-fei-qin-hui` · <https://www.hzzx.gov.cn/cshz/content/2023-01/18/content_8451455_0.htm>

### www.ihchina.cn · 2 条

- `TimeoutError` · `guan-yu, jingzhou-alliance-break` · <https://www.ihchina.cn/Article/Index/detail?id=15151>
- `TimeoutError` · `qu-yuan` · <https://www.ihchina.cn/project_details/14914>

### www.ith.sinica.edu.tw · 1 条

- `TimeoutError` · `taiwan-after-cession-local-government` · <https://www.ith.sinica.edu.tw/publish-data_classification_look.php?ckAD=2&ckY=1&fC=139&fS=590&fY=49&id=23238&l=c&page=1&ps=20&sn=1>

### www.jacar.archives.go.jp · 1 条

- `TimeoutError` · `north-china-1931-1937/tongzhou-1933` · <https://www.jacar.archives.go.jp/das/meta/C11110691000>

### www.jsdsw.org.cn · 1 条

- `TimeoutError` · `huaihai-campaign-1948` · <https://www.jsdsw.org.cn/web/detail/detail.html?id=1779>

### www.jsstb.gov.cn · 1 条

- `ECONNRESET` · `liu-bang` · <https://www.jsstb.gov.cn/xuzhou/202008/t20200820_12291201.htm>

### www.loc.gov · 2 条

- `403` · `russo-japanese-war-manchuria` · <https://www.loc.gov/item/07028558/>
- `403` · `reform-to-boxer-settlement, boxer-intervention` · <https://www.loc.gov/item/24027344/>

### www.maoling.com · 1 条

- `ERR_TLS_CERT_ALTNAME_INVALID` · `han-wudi` · <https://www.maoling.com/>

### www.mct.gov.cn · 3 条

- `ECONNRESET` · `yang-ye, yang-ye-pan-mei` · <https://www.mct.gov.cn/ggfw/zyjzzt/yanchu/yanchuwqhg/201909/t20190903_846050.html>
- `ECONNRESET` · `lian-po` · <https://www.mct.gov.cn/ggfw/zyjzzt/yanchu/yanchuwqhg/201909/t20190923_846997.html>
- `ECONNRESET` · `xiang-yu, chu-han-allies-rivals` · <https://www.mct.gov.cn/whzx/bnsj/yss/201111/t20111128_752363.html>

### www.metmuseum.org · 1 条

- `429` · `guo-ziyi` · <https://www.metmuseum.org/art/collection/search/64086>

### www.mfa.gov.cn · 8 条

- `ECONNRESET` · `tang-jiaxuan` · <https://www.mfa.gov.cn/web/gjhdq_676201/gj_676203/yz_676205/1206_677292/fyrygth_677300/200011/t20001107_9308613.shtml>
- `ECONNRESET` · `india-and-soviet-border-disputes, sino-soviet-border-1969` · <https://www.mfa.gov.cn/web/wjb_673085/zzjg_673183/bjhysws_674671/bhgjty/ldbjty/202303/P020230320538669617544.pdf>
- `ECONNRESET` · `vietnam-border-to-demarcation` · <https://www.mfa.gov.cn/web/wjb_673085/zzjg_673183/bjhysws_674671/xgxw_674673/200911/t20091119_7671224.shtml>
- `ECONNRESET` · `sino-vietnam-land-boundary` · <https://www.mfa.gov.cn/web/ziliao_674904/tytj_674911/tyfg_674913/201704/t20170414_9867734.shtml>
- `ECONNRESET` · `tang-jiaxuan` · <https://www.mfa.gov.cn/wjb_673085/zzjg_673183/bjhysws_674671/bhgjty/ldbjglty/202303/P020230320541767924354.pdf>
- `ECONNRESET` · `vietnam-border-to-demarcation, sino-vietnamese-war-1979, laoshan-vi-xuyen, sino-vietnam-land-boundary` · <https://www.mfa.gov.cn/wjb_673085/zzjg_673183/bjhysws_674671/bhgjty/ldbjty/202303/P020230320394630739842.pdf>
- `ECONNRESET` · `vietnam-border-to-demarcation` · <https://www.mfa.gov.cn/wjb_673085/zzjg_673183/bjhysws_674671/xgxw_674673/200904/t20090402_7671206.shtml>
- `ECONNRESET` · `sino-vietnam-land-boundary` · <https://www.mfa.gov.cn/wjb_673085/zzjg_673183/bjhysws_674671/xgxw_674673/200911/t20091119_7671224.shtml>

### www.mh.sinica.edu.tw · 2 条

- `ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED` · `taiwan-after-cession-local-government` · <https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_846.pdf>
- `ERR_SSL_UNSAFE_LEGACY_RENEGOTIATION_DISABLED` · `great-wall-tanggu-1933` · <https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_998.pdf>

### www.mnd.gov.tw · 2 条

- `ECONNRESET` · `keelung-penghu-french-withdrawal` · <https://www.mnd.gov.tw/File/22117>
- `ECONNRESET` · `dai-anlan` · <https://www.mnd.gov.tw/File/30769>

### www.mod.gov.cn · 2 条

- `ECONNRESET` · `li-zongren` · <https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/16398840.html>
- `ECONNRESET` · `north-china-1931-1937/tongzhou-1933` · <https://www.mod.gov.cn/gfbw/tp_214132/tsjs/4914973.html>

### www.mof.gov.cn · 1 条

- `ECONNRESET` · `zhang-qian` · <https://www.mof.gov.cn/zhengwuxinxi/xinwenlianbo/shan3xicaizhengxinxilianbo/201407/t20140711_1111664.htm>

### www.moshuyuan.com · 1 条

- `403` · `boju-wu-chu` · <https://www.moshuyuan.com/zh-tw/chapter/jingbu/zuo-zhuan/ding-gong/ding-gong-si-nian.html>

### www.museumschina.cn · 1 条

- `CERT_HAS_EXPIRED` · `zhuge-liang` · <https://www.museumschina.cn/museums/details?id=202208251615109408>

### www.mva.gov.cn · 2 条

- `ECONNRESET` · `zhao-yiman` · <https://www.mva.gov.cn/sy/zt/jnkzsl80zn/mhxl/202509/t20250902_510595.html>
- `ECONNRESET` · `zhang-zizhong` · <https://www.mva.gov.cn/sy/zt/jnkzsl80zn/mhxl/202509/t20250903_510788.html>

### www.nature.com · 1 条

- `TimeoutError` · `README.md` · <https://www.nature.com/articles/s41597-025-04516-9>

### www.nopss.gov.cn · 1 条

- `TimeoutError` · `western-zhou-xianyun-in-bronze, western-zhou-xianyun` · <https://www.nopss.gov.cn/n1/2024/0509/c373410-40232168.html>

### www.npm.gov.tw · 2 条

- `ECONNRESET` · `zhennanguan-sino-french` · <https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=3327>
- `ECONNRESET` · `penghu-qing-zheng` · <https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=4338>

### www.pdsbwg.net · 1 条

- `TimeoutError` · `tian-dan` · <https://www.pdsbwg.net/html/quanguozhongdianwenwubaohudanwei/>

### www.penghu.gov.tw · 1 条

- `ECONNRESET` · `taiwan-cession-and-resistance, taiwan-yiwei-handover-1895, late-qing-ports/penghu-magong` · <https://www.penghu.gov.tw/ch/home.jsp?id=10174>

### www.pep.com.cn · 1 条

- `TimeoutError` · `lu-meng` · <https://www.pep.com.cn/kcs/yjcg/lw/lw2017/201809/t20180926_1931683.html>

### www.qb.gd.gov.cn · 1 条

- `ECONNRESET` · `deng-shichang` · <https://www.qb.gd.gov.cn/jrqx/content/post_1249200.html>

### www.saac.gov.cn · 46 条

- `ECONNRESET` · `yang-jingyu` · <https://www.saac.gov.cn/daj/c100187/202509/e96b643463a94511b3b2dcbfef5d007f.shtml>
- `ECONNRESET` · `chinese-civil-war-1946` · <https://www.saac.gov.cn/daj/c100202/201904/feefc563e2c048e1846f51157f4c9b93.shtml>
- `ECONNRESET` · `burma-and-ichigo-fronts, ichigo-henan-guangxi-1944` · <https://www.saac.gov.cn/daj/c100242/201407/06f9191da8a54368a59550a5c7fa39b2.shtml>
- `ECONNRESET` · `burma-road-and-home-front` · <https://www.saac.gov.cn/daj/c100259/202510/842fee5bf8ee46909b945dcfcdae9e8f.shtml>
- `ECONNRESET` · `nanjing-postwar-claims, resistance-handover/nanjing-urban` · <https://www.saac.gov.cn/daj/c100322/201512/e5e25930f35943cea47c27a6eda30dbb.shtml>
- `ECONNRESET` · `resistance-multiple-fronts, nanjing-defense-1937` · <https://www.saac.gov.cn/daj/njdts/zt_njdtx.shtml>
- `ECONNRESET` · `resistance-handover/nanjing-urban` · <https://www.saac.gov.cn/daj/njdtxdlj1/zt_njdtx_lmtt.shtml>
- `ECONNRESET` · `nanjing-postwar-claims` · <https://www.saac.gov.cn/daj/njdtxdlj4/zt_njdtx_lmtt.shtml>
- `ECONNRESET` · `resistance-multiple-fronts` · <https://www.saac.gov.cn/daj/njdtxdsj3/zt_njdtx_lmtt.shtml>
- `ECONNRESET` · `north-china-enemy-lines` · <https://www.saac.gov.cn/daj/yaow/202508/c7c04529318f4bc896ad6ba1da6e6251.shtml>
- `ECONNRESET` · `first-kuomintang-communist-war` · <https://www.saac.gov.cn/daj/yaow/202610/47471a679e6f4019ab4a0c7d2a1e02c8.shtml>
- `ECONNRESET` · `north-china-enemy-lines, hundred-regiments-1940` · <https://www.saac.gov.cn/mowcn/cn/6sbs/202512/60232b63bd124606ad3933b079ef7aa2.shtml>
- `ECONNRESET` · `republic-and-northern-expedition, national-protection-war, yuan-shikai, sun-yuan-republic` · <https://www.saac.gov.cn/mowcn/cn/c100508/202103/0a3cd08e1c1d402ebd5d56fa274eeae3.shtml>
- `ECONNRESET` · `sino-japanese-war-1937` · <https://www.saac.gov.cn/mowcn/cn/c100512/202104/198ce6c260bf446f92c349288af86c7a/files/90aa5819fb7049e59240fb8060b973c8.pdf>
- `ECONNRESET` · `burma-road-and-home-front, burma-and-ichigo-fronts` · <https://www.saac.gov.cn/mowcn/cn/c100513/202104/77d37779d7534cdd8e7f2ff73bf05ed9/files/882996d668c84e30a8c56bf79e1849ee.pdf>
- `ECONNRESET` · `nanjing-postwar-claims` · <https://www.saac.gov.cn/waf/2015-08/19/content_112486.htm>
- `ECONNRESET` · `nanjing-postwar-claims` · <https://www.saac.gov.cn/waf/2015-08/19/content_112487.htm>
- `ECONNRESET` · `lugou-beiping-tianjin-1937, north-china-1931-1937/beiping-1937, north-china-1931-1937/lugou-wanping-1937, resistance-handover/baoding-rail-city` · <https://www.saac.gov.cn/zt/2014-08/22/content_63610.htm>
- `ECONNRESET` · `lugou-beiping-tianjin-1937, china-theater-surrender-1945` · <https://www.saac.gov.cn/zt/2014-08/25/content_63686.htm>
- `ECONNRESET` · `surrender-and-handover, china-theater-surrender-1945` · <https://www.saac.gov.cn/zt/2014-08/25/content_63820_14.htm>
- `ECONNRESET` · `resistance-multiple-fronts` · <https://www.saac.gov.cn/zt/2014-08/25/content_63840.htm>
- `ECONNRESET` · `battle-of-shanghai-1937` · <https://www.saac.gov.cn/zt/2014-08/25/content_63860.htm>
- `ECONNRESET` · `xinkou-taiyuan-1937` · <https://www.saac.gov.cn/zt/2014-08/25/content_63872.htm>
- `ECONNRESET` · `he-yingqin, okamura-yasuji, he-and-okamura-surrender` · <https://www.saac.gov.cn/zt/2014-08/26/content_63967_2.htm>
- `ECONNRESET` · `surrender-and-handover, china-theater-surrender-1945, resistance-handover/nanjing-urban` · <https://www.saac.gov.cn/zt/2014-08/26/content_63967.htm>
- `ECONNRESET` · `guangzhou-occupation-1938, china-theater-surrender-1945` · <https://www.saac.gov.cn/zt/2014-08/28/content_64463.htm>
- `ECONNRESET` · `xinkou-taiyuan-1937` · <https://www.saac.gov.cn/zt/2014-08/29/content_64745.htm>
- `ECONNRESET` · `nanjing-defense-1937` · <https://www.saac.gov.cn/zt/2014-08/29/content_64765.htm>
- `ECONNRESET` · `xinkou-taiyuan-1937` · <https://www.saac.gov.cn/zt/2014-09/01/content_64982_10.htm>
- `ECONNRESET` · `resistance-handover/baoding-rail-city, resistance-handover/beiping-city` · <https://www.saac.gov.cn/zt/2014-09/01/content_64991_4.htm>
- `ECONNRESET` · `taierzhuang-to-wuhan, taierzhuang-xuzhou-1938, li-zongren-dai-anlan-fronts` · <https://www.saac.gov.cn/zt/2014-09/03/content_65286_2.htm>
- `ECONNRESET` · `taierzhuang-to-wuhan` · <https://www.saac.gov.cn/zt/2014-09/03/content_65304_2.htm>
- `ECONNRESET` · `city-and-countryside-handover, resistance-handover/tsinan-city` · <https://www.saac.gov.cn/zt/2014-09/03/content_65312.htm>
- `ECONNRESET` · `kunlun-guinan-1939` · <https://www.saac.gov.cn/zt/2014-09/09/content_65801_2.htm>
- `ECONNRESET` · `kunlun-guinan-1939` · <https://www.saac.gov.cn/zt/2014-09/09/content_65804.htm>
- `ECONNRESET` · `burma-expedition-1942, li-zongren-dai-anlan-fronts` · <https://www.saac.gov.cn/zt/2014-09/15/content_66944_4.htm>
- `ECONNRESET` · `yunnan-burma-counteroffensive-1944` · <https://www.saac.gov.cn/zt/2014-09/15/content_67022.htm>
- `ECONNRESET` · `burma-road-and-home-front, yunnan-burma-counteroffensive-1944` · <https://www.saac.gov.cn/zt/2014-09/15/content_67040.htm>
- `ECONNRESET` · `burma-and-ichigo-fronts, yunnan-burma-counteroffensive-1944` · <https://www.saac.gov.cn/zt/2014-09/15/content_67042.htm>
- `ECONNRESET` · `burma-and-ichigo-fronts` · <https://www.saac.gov.cn/zt/2014-09/15/content_67064_16.htm>
- `ECONNRESET` · `ichigo-henan-guangxi-1944` · <https://www.saac.gov.cn/zt/2014-09/15/content_67064_3.htm>
- `ECONNRESET` · `nanjing-postwar-claims` · <https://www.saac.gov.cn/zt/2014-12/11/content_77580.htm>
- `ECONNRESET` · `resistance-handover/fuping-county-seat, resistance-handover/baoding-rail-city` · <https://www.saac.gov.cn/zt/2015-01/16/content_80385.htm>
- `ECONNRESET` · `li-zongren` · <https://www.saac.gov.cn/zt/2015-03/27/content_90122.htm>
- `ECONNRESET` · `north-china-enemy-lines` · <https://www.saac.gov.cn/zt/2015-05/18/content_96925_3.htm>
- `ECONNRESET` · `north-china-1931-1937/shenyang-1931` · <https://www.saac.gov.cn/zt/zslhda70/list.html>

### www.scdfz.org.cn · 1 条

- `TimeoutError` · `daxi-sichuan` · <https://www.scdfz.org.cn/upload/main/contentmanage/article/file/201701202147580264.pdf>

### www.scsqw.cn · 1 条

- `TimeoutError` · `southern-ming-southwest/chengdu` · <https://www.scsqw.cn/upload/main/contentmanage/article/file/201701112039001223.pdf>

### www.suzhou.gov.cn · 1 条

- `ECONNRESET` · `fu-chai` · <https://www.suzhou.gov.cn/szsrmzf/wtly/202408/b7200fe35c6a4222b47a7877f78c8f8f.shtml>

### www.sxhm.com · 1 条

- `TimeoutError` · `western-zhou-xianyun-in-bronze, western-zhou-xianyun` · <https://www.sxhm.com/collections/detail/446.html>

### www.tanghe.gov.cn · 1 条

- `ECONNRESET` · `song-jin-west/tangzhou` · <https://www.tanghe.gov.cn/data/upload/ueditor/20220518/6284a373ad206.pdf>

### www.unesco.org · 1 条

- `UND_ERR_SOCKET` · `yi-sun-sin, hideyoshi-and-yi-sun-sin` · <https://www.unesco.org/en/memory-world/nanjung-ilgi-war-diary-admiral-yi-sun-sin>

### www.wuchang.gov.cn · 1 条

- `ECONNRESET` · `fu-chai` · <https://www.wuchang.gov.cn/zjwc/wcly/you/zmjd/202005/t20200507_1241530.html>

### www.wuhouci.net.cn · 1 条

- `TimeoutError` · `liu-bei` · <https://www.wuhouci.net.cn/about>

### www.xlys.org.cn · 1 条

- `TimeoutError` · `song-jin-west/tianshui-county` · <https://www.xlys.org.cn/wenku/www/202101/061029501cdn.pdf>

### www.yindu.gov.cn · 1 条

- `403` · `cao-cao` · <https://www.yindu.gov.cn/2024/12-17/3251266.html>

### www.yngn.gov.cn · 1 条

- `ECONNRESET` · `qing-burma-frontier-truce` · <https://www.yngn.gov.cn/gnxrmzf/gnls/pc/content/content_1856249297064243200.html>

### www.ynmalipo.jcy.gov.cn · 1 条

- `ECONNRESET` · `laoshan-vi-xuyen` · <https://www.ynmalipo.jcy.gov.cn/lswz/201904/t20190425_2551567.shtml>

### www.zhp.gov.cn · 1 条

- `ECONNRESET` · `white-lotus-rebellion` · <https://www.zhp.gov.cn/UploadFiles/akjyhfj63/file/20250430/20250430120345_5203.pdf>

### www.zjda.gov.cn · 1 条

- `ECONNRESET` · `zhegan-campaign-1942` · <https://www.zjda.gov.cn/art/2014/8/14/art_1378529_12510707.html>

### xian.qinfeng.gov.cn · 1 条

- `ECONNRESET` · `gou-jian` · <https://xian.qinfeng.gov.cn/info/1048/45914.htm>

### yangtze.silkroadinfo.org.cn · 1 条

- `TimeoutError` · `jinchuan-after-war-garrisons` · <https://yangtze.silkroadinfo.org.cn/2018/7/31/20180731134038.pdf>

### yllhj.beijing.gov.cn · 1 条

- `ECONNRESET` · `chongzhen` · <https://yllhj.beijing.gov.cn/ztxx/lhysh/sh/202205/t20220531_2725223.shtml>

### yskyz.tsinghua.edu.cn · 1 条

- `TimeoutError` · `zhou-gong` · <https://yskyz.tsinghua.edu.cn/info/1021/1132.htm>

### zh.wikisource.org · 6 条

- `TimeoutError` · `zhao-and-qin-northern-frontier, zhao-northern-frontier, jinyang-jin-clans` · <https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7043>
- `TimeoutError` · `zhao-and-qin-northern-frontier, zhao-northern-frontier, lian-po` · <https://zh.wikisource.org/wiki/%E5%8F%B2%E8%A8%98/%E5%8D%B7081>
- `TimeoutError` · `fan-zhongyan, fan-zhongyan-li-yuanhao` · <https://zh.wikisource.org/wiki/%E5%AE%8B%E5%8F%B2/%E5%8D%B7314>
- `TimeoutError` · `xing-wei-crossing-and-rebuild, chengpu, di-xing-wei-and-relief` · <https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E5%B7%A6%E6%B0%8F%E5%82%B3/%E5%83%96%E5%85%AC>
- `TimeoutError` · `xing-wei-crossing-and-rebuild, di-xing-wei-and-relief` · <https://zh.wikisource.org/wiki/%E6%98%A5%E7%A7%8B%E5%B7%A6%E6%B0%8F%E5%82%B3/%E9%96%94%E5%85%AC>
- `TimeoutError` · `zhou-settles-east` · <https://zh.wikisource.org/zh-hans/%E5%8F%B2%E8%A8%98/%E5%8D%B7033>

### zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn · 1 条

- `TimeoutError` · `zhoushan-opium-war, late-qing-ports/dinghai` · <https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2785/site/attach/0/cb01e2b07d574bd7968d99024e031045.pdf>

### zschina.nanjing.gov.cn · 1 条

- `ECONNRESET` · `zhu-yuanzhang` · <https://zschina.nanjing.gov.cn/fjms/jqjd/mxljq/>

### zx.huaian.gov.cn · 1 条

- `ECONNRESET` · `resistance-handover/yancheng-old-county, resistance-handover/tingchigang-hq` · <https://zx.huaian.gov.cn/col/13970_116131/art/17251200/17261281140844Hpg6n88.html>
