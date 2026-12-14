const assets = "assets/tour/sources/";

const sichuanArmySource="https://www.xinhuanet.com/20250606/02b2aceadd6346afa06dc1ae7a19e7a3/";
const sichuanArmyPhotos="2025060602b2aceadd6346afa06dc1ae7a19e7a3_XxjpsgC007270_20250606_CBMFN0A";
const wartimeWarehouse="https://commons.wikimedia.org/wiki/File:Sihang_1937.jpg";

const linLetter = {
  file:assets+"lin-letter-manuscript.webp",
  title:"林觉民《与妻书》手迹书影",buttonText:"查看手迹",kind:"1911年家书 · 手迹书影",
  summary:"写在白手帕上的《与妻书》，纵行自右向左读。这张书影与福建博物院收藏的文物对应。",
  credit:"林觉民 · 公共领域书影",
  source:"https://commons.wikimedia.org/wiki/File:林覺民與妻書.pdf",
  evidence:"https://tyjrswt.fj.gov.cn/xwzx/sxdt/202503/t20250331_6789521.htm",
};

const quehua = {
  beat:"zhao-quehua",file:assets+"zhao-quehua-painting.webp",
  title:"赵孟頫《鹊华秋色》",buttonText:"展开《鹊华秋色》",kind:"1295年纪年 · 台北故宫博物院藏",
  summary:"这是手卷本幅。左边低缓的是鹊山，右边尖耸的是华不注山，题识与后人的题跋见馆藏全卷。",
  credit:"赵孟頫绘 · 台北故宫博物院藏 · 公共领域图像",
  source:"https://commons.wikimedia.org/wiki/File:Autumn_Colors_on_the_Qiao_and_Hua_Mountains_(cropped).jpg",
  evidence:"https://digitalarchive.npm.gov.tw/Collection/Detail/909?dep=P",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
};

const dengRubbing = {
  buttonText:"看家书刻本",kind:"致庆长夫妇 · 清代《三希堂法帖》",
  credit:"清三希堂法帖（二十五）冊。國立故宮博物院，台北，CC BY 4.0 @ www.npm.gov.tw。图像裁去外框并缩小。",
  evidence:"https://www.dpm.org.cn/collection/handwriting/228960.html",
  license:"https://creativecommons.org/licenses/by/4.0/",
};
const dengScan="https://upload.wikimedia.org/wikipedia/commons/7/7d/NPM-%E8%B4%88%E5%B8%96000102_%E6%B8%85%E4%B8%89%E5%B8%8C%E5%A0%82%E6%B3%95%E5%B8%96_%E4%BA%8C%E5%8D%81%E4%BA%94_%E5%86%8A.pdf";

const sichuanArmyFlag={
  beat:"sichuan-army-flag",file:assets+"sichuan-army-flag.webp",
  title:"王者成赠旗的复原件",buttonText:"放大复原旗",kind:"复原品照片 · 原旗战时遗失",
  summary:"中间是「死」字，右列嘱咐儿子，左列写赠旗缘由和用处。按刊出的照片读作「民族分上」，其他复原或录文有异。这里展示的是后人复原的旗面。",
  credit:"新华社刊载复原旗照片 · 保留原有署标 · 转为 WebP",
  source:sichuanArmySource+sichuanArmyPhotos+"003.jpg",evidence:sichuanArmySource+"c.html",
};

export const materials = [
  {
    beat:"henan-luoyang-engine",place:"luoyang",file:assets+"henan-luoyang-engine.webp",zoomable:true,
    title:"洛阳一带，挤上车头的逃荒灾民",buttonText:"看陇海铁路旧照",kind:"福尔曼摄影 · 约1943年",
    summary:"馆藏题名把地点标在洛阳附近。照片记录了挤在车头和车厢外的逃荒者，编目没有列出姓名、车次和个人去向。",
    credit:"哈里森·福尔曼摄，威斯康星大学密尔沃基分校图书馆美国地理学会馆藏。",
    source:"https://collections.lib.uwm.edu/digital/collection/agsphoto/id/4744/",
    evidence:"https://dp.la/item/d2a07fd06f4f05833570f8508c957be3",
  },
  {
    beat:"langya-newspaper",place:"summit",file:assets+"langya-newspaper.webp",zoomable:true,
    title:"1941年11月5日《晋察冀日报》",buttonText:"看旧报影印",kind:"抗战报刊 · 影印资料",
    summary:"这一版刊载沈重的采访通讯《棋盘陀上的五个“神兵”》。报页分辨率有限，正文可参看来源刊出的节录。",
    credit:"红网《重读抗战报刊》刊载。",
    source:"https://imgs.rednet.cn/data/24/IMAGE_TENANT_LIB/IMAGE/7027154/2025/8/1/dfae58c717f74cbc8295428d8ca94b7c.png",evidence:"https://hn.rednet.cn/content/646942/83/15172672.html",
  },
  {
    beat:"zizhong-feng-letter",place:"huaipu",file:assets+"zizhong-feng-letter.webp",zoomable:true,
    title:"张自忠致冯治安的诀别信",buttonText:"读五月六日来信",kind:"1940年5月6日 · 亲笔信影印",
    summary:"张自忠在快活铺写信给副总司令冯治安，交代东渡的缘由和自己离开后的托付。图为出版物所载影印局部。",
    credit:"《抗日战争名将档案全纪录》刊载，保留图注。",
    source:"https://www.krzzjn.com/uploadfile/2018/0928/20180928105746958.pdf#page=46",evidence:"https://dangshi.people.com.cn/n/2015/0707/c85037-27264768-2.html",
  },
  {
    beat:"zizhong-yichang-farewell",place:"yichang",file:assets+"zizhong-yichang-farewell.webp",zoomable:true,
    title:"宜昌军民护送张自忠灵柩至码头",buttonText:"看宜昌江边旧照",kind:"1940年5月 · 历史照片",
    summary:"军民到宜昌江边送行，灵柩在这里换船，沿长江送往重庆。",
    credit:"宜城市张自忠将军纪念馆供图，新华网刊载。",
    source:"https://www.xinhuanet.com/20250826/8e5e654f67d240319eb74fd5de66b864/20250826b632b1250ca04d91b8dfb797c2c8f8ce_20250826063c5c1e8af4455c8a8e8fbdf87c45c7.png",evidence:"https://www.xinhuanet.com/20250826/8e5e654f67d240319eb74fd5de66b864/c.html",
  },
  {
    beat:"jingyu-diary",place:"tonghua",file:assets+"jingyu-diary.webp",zoomable:true,
    title:"杨靖宇笔记本日文译档封面",buttonText:"看译档封面",kind:"通化市档案馆藏 · 译档",
    summary:"这份日文译档随伪柳河县警务科的材料留存。照片所见是档案封面，杨靖宇本人的笔迹不在这张照片上。",
    credit:"新华社发，原图转为 WebP。",
    source:"https://www.xinhuanet.com/20250806/9ad1733e249844579b0963732e711cd5/202508069ad1733e249844579b0963732e711cd5_7203a1bb1cf84cc7b1042c712a82eceb.jpg",evidence:"https://www.xinhuanet.com/20250806/9ad1733e249844579b0963732e711cd5/c.html",
  },
  {
    beat:"jingyu-harmonica",place:"tonghua",file:assets+"jingyu-harmonica.webp",zoomable:true,
    title:"东北抗日联军纪念馆的同款口琴",buttonText:"看同款口琴",kind:"东北抗日联军纪念馆 · 展品",
    summary:"馆方介绍，展柜里的这只口琴与杨靖宇用过的口琴同款，原件下落不明。",
    credit:"新华社记者唐铭泽摄，原图转为 WebP。",
    source:"https://www.xinhuanet.com/20250814/b7ceda41b36140c2a2f502c6fac1c240/20250814b7ceda41b36140c2a2f502c6fac1c240_2e18997f903940c78bfe2ab06afccc6a.jpg",evidence:"https://www.xinhuanet.com/20250814/b7ceda41b36140c2a2f502c6fac1c240/c.html",
  },
  {
    beat:"nanqiao-call",place:"singapore",file:assets+"nanqiao-call.webp",zoomable:true,
    title:"陈嘉庚动员华侨机工回国服务",buttonText:"看动员旧照",kind:"南侨总会 · 历史照片",
    summary:"陈嘉庚在话筒前动员机工。《福建日报》的图注没有注明这次讲话的具体日期。",
    credit:"《福建日报》刊载，原图转为 WebP。",
    source:"https://img1.fjdaily.com/app/images/2025-11/19/db53462d-a840-48a4-ae2e-6da78bf4b6e2.jpg.2",evidence:"https://www.fjdaily.com/app/content/2025-11/19/content_3706534.html",
  },
  {
    beat:"nanqiao-letter",place:"penang",file:assets+"nanqiao-letter.webp",zoomable:true,
    title:"《白雪娇的一封信》报刊印本",buttonText:"看家书刊页",kind:"家书 · 报刊排印",
    summary:"从右上方的称呼读起。她在信里解释自己为什么离家。这一页是当时刊登书信的排印页，未据此还原手迹。",
    credit:"《福建日报》刊载，原图转为 WebP。",
    source:"https://img1.fjdaily.com/app/images/2025-11/19/f03f3540-a558-4e43-ac8a-1f7af4d66b77.jpg.2",evidence:"https://www.fjdaily.com/app/content/2025-11/19/content_3706534.html",
  },
  {
    beat:"taier-bridge",place:"town",file:assets+"taier-bridge.webp",
    title:"台儿庄前的临时浮桥",buttonText:"看浮桥旧照",kind:"徐州市档案馆 · 战地旧照",
    summary:"看船身上方搭起的桥面。张玉泉回忆西门外有一座浮桥，原图说明没有指明桥址，无法认定是同一座。",
    credit:"徐州市档案馆提供，江苏省档案馆刊载。原图转为 WebP。",
    source:"https://dajs.gov.cn/picture/0/150917100608526.jpg",evidence:"https://dajs.gov.cn/art/2015/9/16/art_120_9974.html",
  },
  {
    beat:"taier-rubble",place:"town",file:assets+"taier-rubble.webp",
    title:"台儿庄的乡亲在瓦砾中寻物",buttonText:"看废墟旧照",kind:"徐州市档案馆 · 战后家园",
    summary:"图中居民在废墟里寻找物品。李敬善一家返乡的经过来自他本人的回忆，档案照片没有指认他家或那面旧墙。",
    credit:"徐州市档案馆提供，江苏省档案馆刊载。原图转为 WebP。",
    source:"https://dajs.gov.cn/picture/0/150916131135992.jpg",evidence:"https://dajs.gov.cn/art/2015/9/16/art_120_9974.html",
  },
  {
    beat:"minsheng-transfer",place:"yichang",zoomable:true,file:assets+"minsheng-transfer.webp",
    title:"川江分段转运图",buttonText:"看转运图",kind:"货物调度 · 据记述绘制",
    summary:"右起宜昌，往左是上游。重件直达，轻件可在万县换船，另有一批先卸在峡江沿岸。不同批次的货物有不同的去处。",
    credit:"本站绘制，按卢国伦记述与重庆市档案馆资料整理。仅示意调度，不复原航迹或舱单。",
    source:"https://jda.cq.gov.cn/web/article/web/content_1463121864266047488.html",
    evidence:"https://www.xinhuanet.com/mil/2015-08/20/c_128148857.htm",
  },
  {
    beat:"chen-pages",place:"wuhan",zoomable:true,file:assets+"chen-pages.webp",
    title:"一页日记，一封公开信",buttonText:"对读原句",kind:"日记与信文 · 摘句重排",
    summary:"陈怀民在日记中惦记父母，陈难在公开信中写到抵抗侵略的决心。上下两段分别摘自兄妹两人的文字，只显示引文和阅读提示。",
    credit:"本站排版。日记据《空军军官双月刊》第172期第78页，信文据《湖北日报》陈德访谈。非手迹影印。",
    source:"https://www.mnd.gov.tw/File/18674#page=13",evidence:"https://news.hubeidaily.net/pc/c_4677984.html",
  },
  {
    beat:"wusihun-names",place:"river",zoomable:true,file:assets+"wusihun-names.webp",
    title:"乌斯浑河畔的八个名字",buttonText:"看名单",kind:"讲解用人物表 · 依纪念馆名单整理",
    summary:"指导员冷云，班长胡秀芝、杨贵珍，曾任被服厂厂长的安顺福，以及战士郭桂琴、黄桂清、李凤善、王惠民。日记未列全八人，个别姓名在不同转录中有异文。",
    credit:"本站排版，按本篇出场排序。姓名据《人民日报》采访的纪念馆讲解，生平参照《北京日报》纪事与河海大学《乌斯浑河纪事》。",
    source:"https://paper.people.com.cn/rmrb/pad/content/202507/20/content_30088872.html",
    evidence:"https://xinwen.bjd.com.cn/content/s67e8e36ce4b068c68f11b221.html",
  },
  {
    beat:"teng-telegrams",place:"teng",zoomable:true,file:assets+"tengxian-telegrams.webp",
    title:"王铭章最后的三封电报",buttonText:"看电报",kind:"1938年3月17日 · 山东抗日战争纪念馆展板",
    summary:"顺着展板从上往下读。第一封报东南角城墙损坏，第二封问援军消息，第三封记从晨至午的轰炸。三封电文汇在一张展板上，原电藏于中国第二历史档案馆。",
    credit:"山东抗日战争纪念馆《滕县保卫战》所刊展板照片，整幅转为 WebP。旁白所引第二封依山东档案信息网释文。",
    source:"https://www.sdkrzzjng.com/wzdz/jdzy/201505/W020150525403935657022.jpg",
    evidence:"https://www.sdkrzzjng.com/wzdz/jdzy/201505/t20150525_12437421.htm",
  },
  {
    beat:"nanjing-petition",place:"nanjing",readFromRight:true,file:assets+"nanjing-wu-petition.webp",
    title:"吴旋呈送相册的呈文",buttonText:"放大呈文",kind:"1946年 · 致南京市临时参议会",
    summary:"从右往左看。右侧写加印和保管的缘由，中部请求转交并在审结后归还原片，左侧有附件数量和吴旋署名。呈文记「洪姓学友」，中国第二历史档案馆刊本校注为罗姓。寺内藏册的过程来自后来的回忆。",
    credit:"中国第二历史档案馆藏 · 新华社刊载的呈文影像，保留原署标，转为 WebP",
    source:"https://www3.xinhuanet.com/politics/20250727/6cd7caf525b1451396e92524c2978160/202507276cd7caf525b1451396e92524c2978160_XxjnzxC007002_20250727_CBMFN0A003.jpg",
    evidence:"https://www.shac.net.cn/sy_59/njdatu/201512/t20151210_3457.html",
  },
  {
    beat:"sihang-scout",place:"warehouse",file:assets+"sihang-yang-huimin.webp",
    title:"女童军杨惠敏旧照",buttonText:"放大杨惠敏照片",kind:"约1937年 · 旧照",
    summary:"杨惠敏持旗的旧照。她送旗入仓见于当时报刊和后来的报道；照片没有拍到她进入仓库的过程，也不能据此还原路线。",
    credit:"摄影者不详 · 公有领域旧照转为 WebP",
    source:"https://commons.wikimedia.org/wiki/File:Girl_Scout_Yang_Huimin_Battle_of_Shanghai_1937.jpg",
    evidence:"https://www.thepaper.cn/newsDetail_forward_25081541",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"sihang-warehouse",place:"warehouse",file:assets+"sihang-warehouse-1937.webp",
    title:"1937年的四行仓库",buttonText:"放大四行仓库旧照",kind:"1937年 · 抗战旧照",
    summary:"照片可看到屋顶旗帜及仓库一带的烟尘。这是旧照；修缮后的纪念馆西墙所见弹痕，可对照今天的展陈。",
    credit:"《中华民国史画》刊载 · 公有领域旧照转为 WebP",
    source:wartimeWarehouse,evidence:"https://cpc.people.com.cn/n1/2025/0404/c64387-40453545.html",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {...sichuanArmyFlag,place:"anchang"},
  {...sichuanArmyFlag,place:"museum"},
  {
    beat:"sichuan-army-portraits",place:"qushan",file:assets+"sichuan-army-portraits.webp",
    title:"王者成与王建堂",buttonText:"放大父子旧照",kind:"新华社刊载旧照 · 拍摄年代不详",
    summary:"左为父亲王者成，右为儿子王建堂。右图是王建堂晚年影像。",
    credit:"两张并列旧照由新华社刊载 · 保留原有署标 · 转为 WebP",
    source:sichuanArmySource+sichuanArmyPhotos+"004.jpg",evidence:sichuanArmySource+"c.html",
  },
  {
    beat:"she-guardian-stone",place:"tomb",file:assets+"yuan-tomb-daoguang-stele.webp",
    title:"袁崇焕墓·道光十一年碑",buttonText:"看碑面照片",kind:"1831年纪年 · 北京东花市现存碑刻",
    summary:"从照片读碑面，正中七字是「有明袁大將軍墓」，右侧是道光十一年二月，左侧署吴荣光。照片裁入碑面并缩小，依原许可发布。",
    credit:"Walter Grassroot 摄 · CC BY-SA 3.0",
    source:"https://commons.wikimedia.org/wiki/File:Yuan_chonghuan-2.jpg",
    evidence:"https://www.bjsupervision.gov.cn/gzzc/xcjy/201711/t20171128_39648.html",
    license:"https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {...dengRubbing,beat:"deng-family-first",place:"xinzhou",file:assets+"deng-family-rubbing-first.webp",
    title:"《家书帖》清刻本 · 铅山与信州",source:dengScan+"#page=24",
    summary:"从右往左看。「十六日信州收」接到左半页。书影为后世刻本，原件及馆方释文见故宫博物院。"},
  {...dengRubbing,beat:"deng-family-rubbing",place:"beijing",file:assets+"deng-family-rubbing-second.webp",
    title:"《家书帖》清刻本 · 归期与署名",source:dengScan+"#page=25",
    summary:"这一页接着写经铅山、无薄衣、归期与托信。左边收尾写给庆长夫妇。书影为清代刻本，馆藏原件见故宫博物院。"},
  {...quehua,place:"jinan"},
  {...quehua,place:"taipei"},
  {
    beat:"zheng-orchid",place:"suzhou",file:assets+"zheng-sixiao-orchid-osaka.webp",
    title:"郑思肖《墨兰图》",buttonText:"看《墨兰图》原作",kind:"1306年 · 大阪市立美术馆藏",
    summary:"图中是画心，能看到兰叶与兰花，画心之外另有后人题跋。原作现藏大阪市立美术馆。",
    credit:"郑思肖绘 · 大阪市立美术馆藏 · 公共领域书影",
    source:"https://commons.wikimedia.org/wiki/File:Zheng_Sixiao_-_Orchid_-_Google_Art_Project.jpg",
    evidence:"https://www.osaka-art-museum.jp/special_exhibition/8307",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"jinshi-museum-edition",place:"linan",file:assets+"jinshi-weifang-edition.webp",
    title:"《金石录》馆藏书影",buttonText:"看《金石录》书影",kind:"潍坊市博物馆藏本外观",
    summary:"图为潍坊市博物馆收藏的一部《金石录》的外观，照片未注明该本版刻年代。南宋龙舒郡斋刻本的存世情况见国家图书馆版本说明。照片缩小并转存为 WebP。",
    credit:"Ngguls 摄 · CC0 1.0",
    source:"https://commons.wikimedia.org/wiki/File:金石录书影.jpg",
    evidence:"https://www.nlc.cn/migrated/www.nlc.cn/newhxjy/wjsy/wjls/wjqcsy/wjd28q/d28qtzdt/201011/P020101124400116511323.pdf#page=1",
    license:"https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    beat:"huangzhou-cold-food-hand",place:"huangzhou",file:assets+"huangzhou-hanshi-handscroll.webp",
    title:"苏轼《黄州寒食诗》手迹",buttonText:"查看《寒食诗》手迹",kind:"宋代书迹 · 手卷正文",
    summary:"诗写于1082年，手卷书写日期未定。书影为苏轼正文，黄庭坚跋见馆藏全卷。图像转存为 WebP。",
    credit:"苏轼书 · 台北故宫博物院藏 · 公共领域书影",
    source:"https://commons.wikimedia.org/wiki/File:Su_Shi-_Huangzhou_hanshi_tie.jpg",
    evidence:"https://digitalarchive.npm.gov.tw/Collection/Detail?dep=P&id=14714",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"dunhuang-mulian-scroll",place:"sanjie",file:assets+"dunhuang-mulian-p2193.webp",
    title:"敦煌写本《目连缘起》P.2193",buttonText:"看《目连缘起》",kind:"敦煌写本 · 页面局部",
    summary:"这件写本卷末有道真的题记。图为正面文字的一段，完整扫描件可在出处中查看。书影缩小并转存为 WebP。",
    credit:"法国国家图书馆藏 · Pelliot chinois 2193 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Pelliot_chinois_2193_-_btv1b100994326_(02_of_13).jpg",
    evidence:"https://cave17.e-dunhuang.com/item/FRA.BNF.Pel@2193@WX.Chs.html",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"cao-wutai-mural",place:"mogao",file:assets+"mogao-cave-61-wutai.webp",
    title:"莫高窟第61窟《五台山图》",buttonText:"查看《五台山图》",kind:"五代壁画 · 西壁",
    summary:"壁画位于敦煌，描绘太原经五台山至镇州的地理与沿途生活。原图缩小并转码。",
    credit:"五代画工姓名不详 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:莫高窟五臺山圖.jpg",
    evidence:"https://www.dha.ac.cn/info/1425/3588.htm",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"dachen-beach-archive",place:"shore",file:assets+"dachen-evacuation-80-g-654920.webp",
    title:"1955年2月 · 大陈岛岸等船",buttonText:"查看撤离照片",kind:"美国海军档案照片",
    summary:"大陈撤离期间，军民在岛岸等待上船，水边可以看到登陆艇。照片的存档说明没有精确到图上示意的滩头。照片缩小并转码。",
    credit:"美国海军 · 80-G-654920 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:80-G-654920_Tachen_Islands_evacuation,_February_1955.png",
    evidence:"https://tcmb.culture.tw/zh-tw/detail?id=753711&indexCode=Culture_Media",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"baoji-identified-stone-drums",place:"baoji",file:assets+"palace-er-shi-drum.webp",
    title:"北京故宫博物院藏「而师」石鼓",buttonText:"查看石鼓",kind:"馆藏实物照片",
    summary:"照片摄于2010年，所摄为石鼓之一。这批石鼓原存国子监，抗战期间随北路迁运，后归北京。照片缩小、转码，同许可发布。",
    credit:"Mlogic（Yan Li）· CC BY-SA 3.0",
    source:"https://commons.wikimedia.org/wiki/File:Stone_Drum_Er_Shi.jpg",
    evidence:"https://www.dpm.org.cn/lemmas/244933.html",
    license:"https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    beat:"song-north-station-photo",place:"northStation",file:assets+"song-shanghai-station-1908.webp",
    title:"1908年的沪宁铁路上海站",buttonText:"查看站房旧照",kind:"车站旧照",
    summary:"照片据图档标注摄于1908年。宋教仁1913年遇刺时，这里是沪宁铁路的上海站，后来才改称上海北站。",
    credit:"摄影者不详 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Shanghai_(North)_Railway_Station,_1908.jpg",
    evidence:"https://www.shanghai.gov.cn/shanghai/newshanghai/上海通志.pdf#page=305",
  },
  {...linLetter,beat:"lin-wife-original",place:"hongkong"},
  {...linLetter,beat:"lin-letter-in-collection",place:"museum"},
  {
    beat:"translate",place:"temple",file:assets+"wild-goose-pagoda.webp",
    title:"西安大雁塔",kind:"现地照片",
    summary:"大慈恩寺的大雁塔与保存玄奘带回的佛经、经像有关。照片拍摄于2014年。",
    credit:"O.Mustafin · CC0 1.0",
    source:"https://commons.wikimedia.org/wiki/File:Big_Wild_Goose_Pagoda_1.jpg",
    evidence:"https://whc.unesco.org/en/list/1442/maps",
  },{
    beat:"write",place:"puzhou",file:assets+"yan-requiem.webp",
    title:"颜真卿《祭侄文稿》局部",kind:"馆藏文物",
    summary:"颜真卿于758年写下的祭文草稿，纪念在常山遇难的侄子颜季明。原卷现藏台北故宫博物院。",
    credit:"颜真卿 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Yan_Zhenqing_Ji_Zhi_Wen_Gao.jpg",
    evidence:"https://digitalarchive.npm.gov.tw/Collection/Detail/3?dep=P",
  },{
    beat:"zhang-mural",place:"mogao",file:assets+"zhang-mogao.webp",
    title:"《张议潮统军出行图》局部",kind:"晚唐壁画",
    summary:"敦煌莫高窟第156窟的壁画之一。画面保留了归义军出巡的仪仗与队列。",
    credit:"晚唐画工，姓名不详 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Dunhuang_Zhang_Yichao_army.jpg",
    evidence:"https://www.dha.ac.cn/info/1425/3631.htm",
  },{
    beat:"repair",place:"palace",file:assets+"luoyang-gate.webp",
    title:"洛阳应天门遗址博物馆",kind:"遗址保护展示",
    summary:"应天门是隋唐洛阳宫城的南门。照片拍摄于2025年，所见外观是原址上的现代保护展示建筑。",
    credit:"Rongcan Lu · CC0 1.0",
    source:"https://commons.wikimedia.org/wiki/File:Yingtian_Gate,Luoyang.jpg",
    evidence:"https://www.ly.gov.cn/public-jc/2024/06-13/6103.html",
  },
  {
    beat:"pan-river-book",place:"sizhou",file:assets+"pan-river-map.webp",
    title:"《河防一览·两河全图》· 泗州与明祖陵",kind:"万历年间古图局部",
    summary:"图中画了泗州州城、明祖陵和一带水道。图按旧式方位绘制，上南下北。导览地图另以史载地望定位。",
    credit:"潘季驯编 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:Ming_Zuling_1590.jpg",
    evidence:"https://www.shuge.org/view/he_fang_yi_lan/",
  },

  {
    beat:"dai-surviving-edition",place:"tongcheng",file:assets+"dai-nanshan-cover.webp",
    title:"《戴南山集》封面",buttonText:"查看书影",kind:"民国印本 · 馆藏书影",
    summary:"中国国家图书馆所藏民国印本，馆藏记录署约1933年。它展示后世怎样重印戴名世的文章。",
    credit:"中国国家图书馆藏 · 公共领域",
    source:"https://commons.wikimedia.org/wiki/File:NLC416-14jh001744-65361_戴南山集.pdf",
    evidence:"https://www.shidianguji.com/book/XXSK0000/chapter/1mm1365dvuply",
  },
];

const tiangongOriginal="https://upload.wikimedia.org/wikipedia/commons/8/89/ZHSY100082_%E5%A4%A9%E5%B7%A5%E9%96%8B%E7%89%A9_%E6%98%8E%E5%AE%8B%E6%87%89%E6%98%9F%E8%91%97_%E6%98%8E%E5%B4%87%E7%A6%8E%E5%8D%81%E5%B9%B4%E8%87%AA%E5%88%BB%E6%9C%AC.pdf";
const tiangongPlates=[
  ["preface","fenyi",3,"《天工开物·自序》末叶","宋应星在序末写下这部书与功名进取无关。左页还见作者署名和崇祯丁丑的纪年。","自序"],
  ["rice","fenyi",12,"《天工开物·乃粒》· 插秧","右图题为「插」，画两人在大田分栽秧苗。书中先讲育秧，再讲分栽；画里田址未详。","稻"],
  ["cotton","songjiang",47,"《天工开物·乃服》· 赶棉","原图题为「赶棉」。用赶车将籽和絮分开，再做弹棉、搓条等下一道工。","布衣"],
  ["porcelain","jingdezhen",100,"《天工开物·陶埏》· 陶车、修坯","右上图画用刀修坯，右下图画匠人用陶车做杯盘。左图是「瓷器浸水」。","白瓷"],
];
for(const [key,place,page,title,summary,chapter] of tiangongPlates){
  materials.push({
    beat:"tiangong-"+key,place,file:assets+"tiangong-"+key+".webp",
    title,buttonText:"查看原书",kind:"明崇祯十年刻本 · 影印局部",summary,
    credit:"宋应星著 · 《中华再造善本》影印 · 公共领域",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
    source:tiangongOriginal+"#page="+page,
    evidence:"https://zh.wikisource.org/zh-hans/天工開物/"+chapter,
  });
}

const wenyiPdf="https://upload.wikimedia.org/wikipedia/commons/4/4a/WUL-ya09_01077_%E7%98%9F%E7%96%AB%E8%AB%96%E9%A1%9E%E7%B7%A8_1.pdf";
const wenyiPreface="https://zh.wikisource.org/zh-hans/溫疫論/自序";
const wenyiCatalog="https://www.wul.waseda.ac.jp/kotenseki/html/ya09/ya09_01077/index.html";
for(const [key,place,page,title,summary,evidence] of [
  ["preface","suzhou",14,"《温疫论》自序 · 崇祯辛巳疫况","此页载山东、浙省、南北两直疫病流行及五六月渐重。书影出自1803年京都翻刻的《瘟疫论类编》所收自序。",wenyiPreface],
  ["signature","dongshan",15,"《温疫论》自序 · 壬午署年","右页左侧有崇祯壬午仲秋、姑苏洞庭及吴有性署名。书影出自1803年京都翻刻本。",wenyiPreface],
  ["kyoto","kyoto",2,"《瘟疫论类编》· 1803年京都翻刻本","扉页可见书名及吴又可原本、刘松峰评释、多纪法眼阅。原书据馆藏目录在京都刊印。",wenyiCatalog],
]){
  materials.push({
    beat:"wenyi-"+key,place,file:assets+"wenyi-"+key+".webp",title,
    buttonText:"查看书页",kind:"1803年京都翻刻本 · 馆藏书影局部",summary,
    credit:"早稻田大学图书馆藏 · 公共领域",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
    source:wenyiPdf+"#page="+page,evidence,
  });
}

const ironTearsScan="https://digicoll.lib.berkeley.edu/record/286003/files/991072428959706532_C052258132.pdf";
for(const [beat,file,page,title,summary] of [
  ["first","plate-i",13,"《铁泪图》第一图 · 卖田拆屋","图上有人登梯拆屋。左页译文叙述宰耕牛、典当农具衣物、卖田与拆屋的次序，这一图没有给出户名与村名。"],
  ["last","plate-xii",35,"《铁泪图》第十二图 · 劝人解囊","收尾画借神明赐福劝人捐钱，属于画册的劝募内容。"],
  ["london","title",3,"1878年伦敦译刊本扉页","英文书名为 The Famine in China，扉页载中国饥荒救济基金委员会发行、伦敦及刊年。"],
]){
  materials.push({
    beat:"iron-tears-"+beat,place:"taohuawu",file:assets+"iron-tears-"+file+".webp",title,
    buttonText:"放大图页",kind:"1878年伦敦译刊本 · 馆藏影印局部",summary,
    credit:"加州大学伯克利分校图书馆藏 · 1878年公版刊本，裁取书页并转为 WebP",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
    source:ironTearsScan+"#page="+page,
    evidence:"https://visualizingcultures.mit.edu/tears_from_iron/tfi_essay01.html",
  });
}

const exclusionLaw="https://www.archives.gov/milestone-documents/chinese-exclusion-act";
const exclusionFiles="https://www.fjc.gov/sites/default/files/trials/exclusion.pdf";
for(const [beat,file,title,summary,source,evidence] of [
  ["act-1882","act","1882年《排华法案》首页","可见法案关于停止华工入境的第一条。美国国家档案馆同时提供法案全文与其后的立法沿革。",exclusionLaw,exclusionLaw+"#transcript"],
  ["return-certificate","certificate","1887年旧金山海关签发的返美证","此证是判决案卷所附的文件。面上有职业、外貌、最后住处等栏，签发日为1887年6月2日。证上的姓名拼法与判决案名有差异。",exclusionFiles+"#page=49","https://supreme.justia.com/cases/federal/us/130/581/"],
  ["lee-inquiry","lee-inquiry","一位商人妻子的入境问询记录","档案称她 Mrs. Lee Poy。她说自己做针线，回来是为了和丈夫同住。联邦司法中心据卷宗说明，她经人辨认后获准登陆。",exclusionFiles+"#page=51",exclusionFiles+"#page=50"],
]){
  materials.push({
    beat:"exclusion-"+beat,place:"sanfrancisco",file:assets+"exclusion-"+file+".webp",
    title,buttonText:"放大原件",kind:"美国国家档案馆藏 · 馆藏影印",summary,
    credit:"美国国家档案馆藏 · 公共领域原件，书影裁取后转为 WebP",
    source,evidence,license:"https://creativecommons.org/publicdomain/mark/1.0/",
  });
}

const zhennanMap="https://commons.wikimedia.org/wiki/File:Guangxi_bian_guan_xing_shi_l%C3%BCe_tu_LOC_gm71005015.jpg";
materials.push({
  beat:"zhennan-1887-map",place:"zhennan",file:assets+"zhennan-map-1887.webp",
  title:"1887年《广西边关形势略图》",buttonText:"放大舆图",kind:"晚清广西边关古舆图 · 馆藏影印",
  summary:"图用山水画法绘出镇南关及附近关隘。可以看关名与山谷的关系，1885年各处的战时控制范围以史料和导览标识为准。",
  credit:"美国国会图书馆地理与地图部藏 · 公共领域影印，转为 WebP",
  source:zhennanMap,evidence:"https://www.chnmuseum.cn/zp/zpml/gmww/202104/t20210402_249505.shtml",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

const pyongyangPrint="https://jacar.go.jp/exhibition/jacarbl-fsjwar-j/main/18940915/index.html";
materials.push({
  beat:"zuo-pyongyang-print",place:"pyongyang",file:assets+"pyongyang-night-print.webp",
  title:"清末版画《平壤夜战》",buttonText:"放大版画",kind:"清末战事版画 · 大英图书馆藏",
  summary:"版画画了火光、城墙与两军，并在城北画出左军旗。它反映当时如何传播平壤战事。导览用档案交代北门失守、当夜撤军和次晨入城的时序。",
  credit:"大英图书馆藏 16126.d.4(30) · 公共领域，转为 WebP",
  source:pyongyangPrint,evidence:"https://jacar.go.jp/exhibition/jacarbl-fsjwar-j/main/18940915/pdf/18940915_01.pdf",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push({
  beat:"deng-zhiyuan-photo",place:"dadong",file:assets+"zhiyuan-newcastle.webp",
  title:"致远舰旧影",buttonText:"放大舰影",kind:"纽卡斯尔图书馆藏 · Ships Collection",
  summary:"馆藏编号 062637，题为 Chih Yuan Chinese cruiser。藏目记它由阿姆斯特朗船厂于1887年完工，拍摄日期未详。",
  credit:"纽卡斯尔图书馆藏 · 公共领域，转为 WebP",
  source:"https://co-curate.ncl.ac.uk/resources/view/27456/",evidence:"https://www.xinhuanet.com/english/2018-12/11/c_137666394.htm",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push({
  beat:"taiwan-baguashan-museum",place:"bagua",file:assets+"baguashan-museum-2014.webp",
  title:"八卦山抗日保台史迹馆",buttonText:"查看纪念地",kind:"现代照片 · 彰化八卦山",
  summary:"照片摄于2014年。2018年，吴汤兴的曾孙吴振雄在八卦山参加乙未战事公祭。",
  credit:"SSR2000 · 2014年拍摄 · 缩小并转为WebP，CC BY-SA 3.0",
  source:"https://commons.wikimedia.org/wiki/File:1895%E5%85%AB%E5%8D%A6%E5%B1%B1%E6%8A%97%E6%97%A5%E4%BF%9D%E5%8F%B0%E5%8F%B2%E8%B9%9F%E9%A4%A8.JPG",
  evidence:"https://www.chcg.gov.tw/ch2/print_all.aspx?bull_id=279150",
  license:"https://creativecommons.org/licenses/by-sa/3.0/",
});

materials.push({
  beat:"dasheng-coal-pass",place:"shanghai",file:assets+"dasheng-coal-pass-1898.webp",
  title:"1898年江海关运煤护照",buttonText:"放大运煤护照",kind:"大生档案 · 运煤文书",
  summary:"光绪二十四年十一月十一日，江海关向为大生纱厂运输煤炭的船主颁发护照。它是运煤的凭照。运机器的航段另据《申报》与厂史资料绘制。",
  credit:"江海关 · 公共领域，缩小并转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:Passport_of_coal_transportation_for_Dasheng_Cotton_Mill_in_1898.jpg",
  evidence:"https://www.dajs.gov.cn/art/2021/10/8/art_123_9651.html",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
},{
  beat:"dasheng-mill-photo",place:"tangzha",file:assets+"dasheng-mill-1915.webp",
  title:"1915年唐闸大生纱厂旧影",buttonText:"放大厂房旧影",kind:"唐闸 · 历史照片",
  summary:"拍摄于1915年，见唐闸大生厂的厂门和厂房。大生纱厂于1899年正式开工。",
  credit:"作者未详 · 1915年 · 公共领域，转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:Facade_of_Dasheng_Cotton_Mill_in_1915.jpg",
  evidence:"https://museum.cmes.org/machinery/mechanism/detail/76639a4310314829b5b2bd158ad0dbf1",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push({
  beat:"weihai-harbor-chart",place:"bay",file:assets+"weihai-bnf-harbor.webp",
  title:"甲午战争时期的威海卫港图",buttonText:"放大威海港旧图",kind:"1894—1895年 · 法国国家图书馆藏",
  summary:"Fauvel、Molteni 所涉的威海卫港图，藏目编号 SG XCA-23。旧图上可辨威海卫城、刘公岛、日岛、不同名称的水口及炮台。方位以导览的地理底图复核。",
  credit:"Fauvel / Molteni · 法国国家图书馆藏 · 公共领域，缩小并转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:Guerre_sino-japonaise._8%2C_Plan_de_We%C3%AF-ha%C3%AF-we%C3%AF%2C_arsenal_chinois_de_la_c%C3%B4te_nord_du_Chan-Tong%2C_Chine_-_%28mission%29_Fauvel_%3B_%28carte_reprod._par%29_Molteni_%28pour_la_conf%C3%A9rence_donn%C3%A9e_par%29_Fauvel_-_btv1b532590118.jpg",
  evidence:"https://shandong-chorography.org/database/g0/section/61/article/26/",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
},{
  beat:"weihai-fleet-photo",place:"bay",file:assets+"weihai-bay-fleet-1895.webp",
  title:"1895年2月9日威海湾内的清军舰船",buttonText:"放大舰船旧照",kind:"荷兰国立博物馆藏 · 战时影像",
  summary:"荷兰国立博物馆藏印刷影像，编号 RP-F-2001-7-1637B-16。原题将拍摄处指向黄岛西南的湾内，画面远处可见刘公岛一带。",
  credit:"陆地测量部摄 · 小川一真制版 · Rijksmuseum / CC0，缩小并转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:Chinese_oorlogsschepen_in_de_baai_bij_Liudong-eiland_The_men-of-war_gathered_on_the_water_S.W._of_Hwang_island_after_the_sinking_of_the_Ching-Yuen_%28titel_op_object%29%2C_RP-F-2001-7-1637B-16.jpg",
  evidence:"https://www.weihai.gov.cn/art/2019/12/25/art_58903_3535603.html",
  license:"https://creativecommons.org/publicdomain/zero/1.0/",
});

materials.push({
  beat:"tan-sitong-photo",place:"nanjing",file:assets+"tan-sitong-portrait.webp",
  title:"谭嗣同旧照",buttonText:"放大谭嗣同旧照",kind:"旧照 · 公共领域",
  summary:"图档将这张照片注为1896年摄于南京，当时谭嗣同在此候补知府。写作《仁学》的起讫另参北大《儒藏》版本说明。",
  credit:"摄影者未详 · 公共领域 · 转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:Tansitong.jpg",
  evidence:"https://ruzang.pku.edu.cn/rzen/info/1017/1083.htm",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push({
  beat:"guangxu-university-site",place:"school",file:assets+"guangxu-university-site.webp",
  title:"京师大学堂建筑遗存",buttonText:"放大大学堂遗址照片",kind:"今日寻迹 · 沙滩后街",
  summary:"2020年拍摄的现存建筑。1898年大学堂以景山东侧的和嘉公主旧府为校舍，现存建筑亦包括大学堂时期以后的增建。",
  credit:"葉又嘉 · 缩小并转为 WebP · 图片及此衍生版本采用 CC BY-SA 4.0",
  source:"https://commons.wikimedia.org/wiki/File:京師大學堂建築遺存1.jpg",
  evidence:"https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/743728617/2025081116370297647.pdf#page=120",
  license:"https://creativecommons.org/licenses/by-sa/4.0/",
});

materials.push({
  beat:"jingzhang-qinglong-photo",place:"qinglong",file:assets+"jingzhang-qinglong-1909.webp",
  title:"1909年京张铁路青龙桥车站",buttonText:"放大青龙桥站旧照",kind:"清末旧照 · 《京张路工撮影》",
  summary:"同生照相号所摄青龙桥车站正立面，可辨认车站题名。站房题款为光绪戊申秋季。",
  credit:"同生照相号 · 1909年 · 公共领域，缩小并转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:Qinglongqiao_Railway_Station_in_1909.jpg",
  evidence:"https://old.shuge.org/ebook/jing-zhang-lu-gong-cuo-ying/",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

const qiuJinMaterial={
  file:assets+"qiu-jin-first-issue.webp",
  title:"《中国女报》第一期 · 《敬告姐妹们》",buttonText:"放大创刊号原页",kind:"原刊影像 · 1907年",
  summary:"上海博物馆藏《中国女报》第一期。此页为演坛栏，可辨认秋瑾所作《敬告姐妹们》的栏题。",
  credit:"秋瑾 · 上海博物馆藏 · 公共领域，缩小并转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:中国女报第一期之敬告姐妹们.jpg",
  evidence:"https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/CI00005022",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
};
materials.push(
  {...qiuJinMaterial,beat:"qiu-jin-first-issue",place:"office"},
  {...qiuJinMaterial,beat:"qiu-jin-museum-copy",place:"shanghai"},
);

materials.push({
  beat:"qiaopi-xie",place:"quanzhou",file:assets+"qiaopi-xie-1908.webp",
  title:"1908年谢微生寄母侨批",buttonText:"放大谢家寄母信",kind:"信件原页 · 广东省档案馆",
  summary:"馆号 G2013-侨批-0191。馆目写作谢微生，同一影像的展图说明题谢徽生。原纸以旧历纪日，本导览保留年份。",
  credit:"广东省档案馆公开影像 · 裁出信纸，转为 WebP",
  source:"https://www.da.gd.gov.cn/portal_home/archives/viewImg/5284",
  evidence:"https://www.da.gd.gov.cn/portal_home/archives/viewImg/5284",
});
materials.push({
  beat:"qiaopi-li",place:"taishan",file:assets+"qiaopi-li-1937.webp",
  title:"1937年李心礽从哈瓦那寄给黄氏的回信",buttonText:"放大李心礽回信原页",kind:"信件原页 · 1937年2月20日",
  summary:"现存的是李心礽复黄氏。开头答复妻子来信，随后交代尧时公经手银钱及代买物品。",
  credit:"广东省档案馆藏 · 影像据江门市文广旅体局公开报道，转为 WebP",
  source:"https://www.jiangmen.gov.cn/jmwgj/gkmlpt/content/3/3491/post_3491331.html",
  evidence:"https://www.qb.gd.gov.cn/qwdt/content/post_1328000.html",
});

materials.push({
  beat:"wu-liande-station",place:"fuchiatien",file:assets+"wu-liande-defense-station.webp",
  title:"《哈尔滨傅家甸防疫撮影》所载防疫局",buttonText:"放大哈尔滨防疫局旧照",kind:"防疫旧影 · 1910年冬至1911年春",
  summary:"图册记录哈尔滨防疫期间的街巷与工作现场。这里展示哈尔滨防疫局旧影。",
  credit:"原摄影者未详 · 公共领域 · 缩小并转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:哈尔滨傅家甸防疫撮影.哈尔滨防疫局.jpg",
  evidence:"https://wwj.beijing.gov.cn/bjww/362760/362767/bwgxh/spzl/11127868/index.html",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});
materials.push({
  beat:"wu-liande-conference",place:"fengtian",file:assets+"wu-liande-mukden-1911.webp",
  title:"1911年奉天万国鼠疫研究会与会者合影",buttonText:"放大奉天会议合影",kind:"会议旧影 · 1911年",
  summary:"奉天万国鼠疫研究会与会者合影。伍连德主持会议，会议报告于1912年出版。",
  credit:"原摄影者未详 · 剑桥大学馆藏来源 · 公共领域 · 转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:Delegates_to_the_International_Plague_Conference_Mukden_1911.jpg",
  evidence:"https://wellcomecollection.org/works/f5rfkfp4",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push({
  beat:"angel-island-lee-letter",place:"angel",file:assets+"angel-island-lee-letter.webp",
  title:"天使岛个案证物 · 李女士写给申报父亲的信",buttonText:"放大移民案卷信页",kind:"档案原页 · 1939年",
  summary:"证物 M 的第一页，美国国家档案馆档号 6587596。案卷使用她入境时申报的姓名 Ngim Ah Oy。此信属于她的个案记录。",
  credit:"美国国家档案馆 · RG 85 · 档案图像标记为公共领域 · 转为 WebP",
  source:"https://docsteach.org/document/exhibit-m-letter-from-ngim-ah-oy-to-her-father-ngim-lin/",
  evidence:"https://docsteach.org/document/affidavit-of-ngim-ah-oy-filed-with-the-united-states-consulate-in-hong-kong/",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});
materials.push({
  beat:"angel-island-wall",place:"angel",file:assets+"angel-island-poetry-wall.webp",
  title:"天使岛旧移民站营房的中文诗壁",buttonText:"放大诗壁实拍",kind:"诗壁原迹 · 2017年实拍",
  summary:"天使岛旧营房木板上留存的中文刻字。照片用来观察木板上的刻痕，本篇不指定照片中的诗为旁白提到的那一首。",
  credit:"Rhododendrites · 缩小并转为 WebP · 原图与此版均采用 CC BY-SA 4.0",
  source:"https://commons.wikimedia.org/wiki/File:Poetry_on_the_wall_at_the_Angel_Island_Immigration_Station_(2)_(40205).jpg",
  evidence:"https://parks.ca.gov/?page_id=31877",
  license:"https://creativecommons.org/licenses/by-sa/4.0/",
});

export function materialFor(shot) {
  for (const card of materials) {
    const timing = shot.actions?.find(action=>(action.material ?? action.beat)===card.beat && action.place===card.place);
    if (timing) return {...card,timing};
  }
  return null;
}

materials.push({
  beat:"shen-shou-portrait",place:"suzhou",file:assets+"shen-shou-portrait.webp",
  title:"沈寿肖像 · 1919年《治家全书》",buttonText:"放大沈寿旧照",kind:"刊本旧照 · 肖像与佩饰",
  summary:"旧版称她为余沈寿，刊出肖像和两件佩饰。这张照片用于辨认长大后的沈寿，童年情节据生平记录讲述。",
  credit:"1919年上海交通图书馆刊本 · 公版影像转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:針神余沈壽女士肖像.jpg",
  evidence:"https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00005019",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});
materials.push({
  beat:"shen-shou-flower-bird",place:"nantong",file:assets+"shen-shou-flower-bird.webp",
  title:"沈寿《刺绣花鸟图》之一 · 上海博物馆藏",buttonText:"放大馆藏绣品",kind:"清光绪年间 · 原件影像",
  summary:"可放大看树干与鸟羽的明暗。馆藏著录记多种针法分批累加，绣面的色彩和光泽随针脚变化。",
  credit:"上海博物馆藏品图 · 公版平面原作影像缩小并转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:沈寿_刺绣花鸟图_1.jpg",
  evidence:"https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00005019",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});
materials.push({
  beat:"shen-shou-manual",place:"press",file:assets+"shen-shou-manual.webp",
  title:"《妇女杂志》所载《雪宧绣谱》",buttonText:"放大1919年绣谱原页",kind:"1919年7月 · 第五卷第七号",
  summary:"“雪宧”是沈寿的晚号。首篇刊页分别署沈寿口述、张謇执笔。旁白说到的绣架与针线，在同一期的后续刊页还有图与文。",
  credit:"商务印书馆1919年刊本 · Internet Archive 公版扫描转为 WebP",
  source:"https://archive.org/details/funu-zazhi-shanghai-sinica-v5-n7/page/n86/mode/1up",
  evidence:"https://archive.org/details/funu-zazhi-shanghai-sinica-v5-n7",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push({
  beat:"wang-guowei-letter",place:"westCourt",file:assets+"wang-guowei-letter.webp",
  title:"王国维留给家人的信",buttonText:"放大家书影像",kind:"1927年 · 清华校史馆刊载书影",
  summary:"从右往左读。信里写了家人暂住、书籍托陈吴二先生处理等事。左侧落款为农历五月初二，次日即公历6月2日王国维去世。机构公开页面展示此书影，手稿版本归属另考。",
  credit:"王国维书 · 清华大学校史馆刊载 · 公版手稿书影转为 WebP",
  source:"https://xsg.tsinghua.edu.cn/info/1004/2264.htm",
  evidence:"https://www.tsinghua.edu.cn/info/1661/56182.htm",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});
materials.push({
  beat:"wang-guowei-stele",place:"stele",file:assets+"wang-guowei-stele.webp",
  title:"清华园王国维纪念碑碑面",buttonText:"放大纪念碑照片",kind:"1929年立碑 · 2020年实拍",
  summary:"碑在清华园第一教室楼北。陈寅恪撰碑文，梁思成设计，林志钧书丹，马衡篆额，李桂藻刻石。",
  credit:"CHih-See Hsie · 采用原图公开缩略版，转为 WebP · 同属 CC BY-SA 4.0",
  source:"https://commons.wikimedia.org/wiki/File:WangGuoweiStele_Stele.jpg",
  evidence:"https://www.tsinghua.edu.cn/info/1366/81416.htm",
  license:"https://creativecommons.org/licenses/by-sa/4.0/",
});

materials.push({
  beat:"ji-hongchang-letter",place:"jail",file:assets+"ji-hongchang-letter.webp",
  title:"吉鸿昌致胡红霞的绝笔家书",buttonText:"放大家书书影",kind:"1934年11月24日 · 档案书影",
  summary:"在北平狱中写给胡红霞。信中交代用家中余产教养子女，托喻先生照料在天津的小儿上学，并把照应继母托给弟弟们。旁白引文采用同页刊出的释文。",
  credit:"1934年手书 · 《人民日报》海外版与中央档案馆国家档案局联合刊出 · 公版手稿书影转为 WebP",
  source:"https://paper.people.com.cn/rmrbhwb/pc/attachement/202512/26/b412b553-96bf-405f-81f0-074680ce66ef.pdf#page=1",
  evidence:"https://www.1937china.com/kzgdata/html/20260114/176838874383958990285.html",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push({
  beat:"fang-qingpin",place:"nanchang",file:assets+"fang-qingpin.webp",
  title:"《清贫》馆藏手稿书影",buttonText:"放大《清贫》手稿",kind:"1935年 · 档案书影",
  summary:"画面是以竖行写在稿纸上的开头部分，从右往左读。方志敏从自己经手的钱写到被俘时的搜身。旁白原声采用长沙理工大学所载释文。",
  credit:"1935年公版手稿 · 中国国家博物馆藏 · 共产党员网刊载的书影转为 WebP",
  source:"https://www.12371.cn/2021/12/13/ARTI1639397042575564.shtml",
  evidence:"https://www.chnmuseum.cn/zp/zpml/gmww/202112/t20211207_252708.shtml",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});
materials.push({
  beat:"fang-lovely-china",place:"nanchang",file:assets+"fang-lovely-china.webp",
  title:"《可爱的中国》馆藏手稿书影",buttonText:"放大《可爱的中国》手稿",kind:"1935年 · 档案书影",
  summary:"开头以狱室里的写作起笔。这一页能看到标题和写给朋友的话。两篇文章后来一同收入上海刊本。",
  credit:"1935年公版手稿 · 中国国家博物馆藏 · 共产党员网刊载的书影转为 WebP",
  source:"https://www.12371.cn/2021/12/13/ARTI1639397042575564.shtml",
  evidence:"https://www.chnmuseum.cn/zp/zpml/gmww/202112/t20211207_252708.shtml",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push({
  beat:"zhao-yiman-ning-er",place:"police",file:assets+"zhao-yiman-ning-er.webp",
  title:"赵一曼和儿子陈掖贤的合影",buttonText:"放大母子合影",kind:"约1930年 · 公版旧照",
  summary:"照片中赵一曼抱着年幼的陈掖贤，小名宁儿。今日可查的抄本则是他长大后读信时留下的笔迹。",
  credit:"摄影者不详 · 东北烈士纪念馆提供旧照 · 共产党员网刊载图片转为 WebP",
  source:"https://commons.wikimedia.org/wiki/File:Zhao_Yiman_and_her_son.jpg",
  evidence:"https://www.12371.cn/2021/04/20/VIDE1618874520618438.shtml",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push({
  beat:"burma-road-petition",place:"tengchong",file:assets+"burma-road-petition.webp",
  title:"腾冲民工请求落实伙食费的代电",buttonText:"放大伙食代电",kind:"1938年6月7日 · 云南省档案馆公开档案影像",
  summary:"按右至左读。腾冲民工代表写给云南省建设厅，陈述出工后家里少了收入、工地缺粮及病亡情况，并请求落实伙食费。",
  credit:"1938年行政档案书影 · 云南省档案馆藏 · 云南网刊出影像转为 WebP",
  source:"https://society.yunnan.cn/pic/003/072/842/00307284224_e1493afc.png",
  evidence:"https://www.ynxc.gov.cn/html/2025/ztxc_0819/3029128.html",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});
materials.push({
  beat:"burma-road-casualties",place:"tengchong",file:assets+"burma-road-casualties.webp",
  title:"腾冲县伤亡民工一览表",buttonText:"放大腾冲伤亡表",kind:"1939年7月 · 云南省档案馆公开档案影像",
  summary:"第六工程段呈报的附件一页。按右至左看栏目和各人记录，包括姓名、年龄、住处、死亡地点、死亡日期和原因。李龙生的名字见这一页。",
  credit:"1939年行政档案书影 · 云南省档案馆藏 · 云南网刊出影像转为 WebP",
  source:"https://society.yunnan.cn/pic/003/072/842/00307284259_c381da4e.png",
  evidence:"https://www.ynxc.gov.cn/html/2025/ztxc_0819/3029128.html",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

materials.push(
  {
    beat:"chang-mogao-1908",place:"mogao",file:assets+"chang-mogao-1908.webp",zoomable:true,
    title:"1908年，伯希和考察队在莫高窟",buttonText:"查看1908年考察旧照",kind:"考察档案 · 公版旧照",
    summary:"这张诺埃特拍摄的莫高窟档案照片，与常书鸿所见图录属于同一考察背景。画面里是伯希和，资料中没有确认常书鸿见到的是图录中的哪一页。",
    source:"https://commons.wikimedia.org/wiki/File:Pelliot_cave163.jpg",
    credit:"Charles Nouette 摄，吉美博物馆档案 AP8186。公共领域，预览转为 WebP。",
    evidence:"https://www.tsinghua.edu.cn/info/1182/40486.htm",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"chang-mogao-cliff",place:"mogao",file:assets+"chang-mogao-cliff.webp",zoomable:true,
    title:"莫高窟窟门与栈道",buttonText:"放大莫高窟外景",kind:"2015年 · 窟区照片",
    summary:"看一层层开在崖壁上的洞口和连接洞口的栈道。常书鸿初到时的积沙、栈道损坏等状况见院史访谈。",
    source:"https://commons.wikimedia.org/wiki/File:2015-09-20-083138_-_Mogao-Grotten.jpg",
    credit:"Zossolino 摄，CC BY-SA 4.0。照片缩小并转为 WebP。",
    evidence:"https://www.dha.ac.cn/info/1021/5335.htm",
    license:"https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    beat:"chang-mogao-285",place:"mogao",file:assets+"chang-mogao-285.webp",zoomable:true,
    title:"莫高窟第285窟《五百强盗成佛》局部",buttonText:"放大第285窟壁画",kind:"西魏 · 原壁画的图版",
    summary:"第285窟南壁的故事画局部。观察人物线条、衣服的色块和留白，这里以古壁画举例说明临摹时需要保留的细节。",
    source:"https://commons.wikimedia.org/wiki/File:Story_of_the_Five_Hundred_Robbers_(535%E2%80%93557_CE),_Mogao_Cave_285,_Dunhuang,_China.jpg",
    credit:"维基共享资源公版壁画扫描，所载底本 Fan Jinshi, The Caves of Dunhuang, 2008, p. 242。缩小并转为 WebP。",
    evidence:"https://www.dha.ac.cn/info/1425/3698.htm",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"chang-mogao-45",place:"mogao",file:assets+"chang-mogao-45.webp",zoomable:true,
    title:"敦煌博物馆展出的第45窟彩塑复原件",buttonText:"放大彩塑复原件",kind:"博物馆展品照片 · 第45窟复原",
    summary:"可辨窟中央的立体彩塑和它身后的壁画。展品用于观察洞窟的空间关系，原窟及彩塑资料见敦煌研究院。",
    source:"https://commons.wikimedia.org/wiki/File:Dunhuang_Museum_(23344645323).jpg",
    credit:"Laika ac 摄，CC BY-SA 2.0。照片缩小并转为 WebP。",
    evidence:"https://www.dha.ac.cn/info/1425/3691.htm",
    license:"https://creativecommons.org/licenses/by-sa/2.0/",
  },
);

materials.push(
  {
    beat:"wen-yiduo-hall",place:"gongtang",file:assets+"wen-yiduo-hall.webp",zoomable:true,
    title:"云南大学至公堂 · 今景",buttonText:"放大至公堂照片",kind:"现代会址照片",
    summary:"至公堂位于今日云南大学东陆校区。照片呈现现存建筑。1946年7月15日报告会的经过见云南大学校史资料。",
    source:"https://commons.wikimedia.org/wiki/File:Zhigong_Hall_-_Yunnan_University_-_DSC01846.JPG",
    evidence:"https://www.ynu.edu.cn/info/1101/32704.htm",
    credit:"Daderot 摄，作者献入公共领域。照片缩小并转为 WebP。",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
  {
    beat:"wen-yiduo-portrait",place:"gongtang",file:assets+"wen-yiduo-portrait.webp",zoomable:true,
    title:"闻一多生前照片",buttonText:"放大闻一多照片",kind:"人物旧照 · 摄影者不详",
    summary:"闻一多是诗人，也是西南联大的教授。照片未标明拍摄日期，用于介绍人物。",
    source:"https://commons.wikimedia.org/wiki/File:Wen_Yiduo.jpg",
    evidence:"https://xsg.tsinghua.edu.cn/info/1004/3064.htm",
    credit:"摄影者不详，维基共享资源标注为公共领域。照片缩小并转为 WebP。",
    license:"https://creativecommons.org/publicdomain/mark/1.0/",
  },
);

materials.push({
  beat:"jiang-zhuyun-letter",place:"prison",file:assets+"jiang-zhuyun-letter.webp",zoomable:true,
  title:"江竹筠狱中写给谭竹安的家书",buttonText:"放大家书书影",kind:"1949年8月 · 家书图版",
  summary:"一页纸从右往左直行书写。图版与馆藏及新华社公布的书影对读，据释文落款为8月26日。三峡博物馆原件页面可查看更清楚的书影。",
  source:"https://commons.wikimedia.org/wiki/File:Jiang_Zhuyuns_letter.jpg",
  evidence:"https://www.3gmuseum.cn/web/article/1430011797078773760/web/content_1430011797078773760.html",
  credit:"维基共享资源所收公版图版，源自 Women of China，制作为 WebP。",
  license:"https://creativecommons.org/publicdomain/mark/1.0/",
});

// Material cards enter the guide alongside their corresponding scenes.
{
  const forthcoming = new Set(["henan-luoyang-engine", "langya-newspaper", "zizhong-feng-letter", "zizhong-yichang-farewell", "jingyu-diary", "jingyu-harmonica", "nanqiao-call", "nanqiao-letter", "taier-bridge", "taier-rubble", "minsheng-transfer", "chen-pages", "wusihun-names", "teng-telegrams", "nanjing-petition", "sihang-scout", "sihang-warehouse", "sichuan-army-flag", "sichuan-army-flag", "sichuan-army-portraits", "she-guardian-stone", "deng-family-first", "deng-family-rubbing", "zhao-quehua", "zhao-quehua", "zheng-orchid", "tiangong-preface", "tiangong-rice", "tiangong-cotton", "tiangong-porcelain", "wenyi-preface", "wenyi-signature", "wenyi-kyoto", "iron-tears-first", "iron-tears-last", "iron-tears-london", "exclusion-act-1882", "exclusion-return-certificate", "exclusion-lee-inquiry", "zhennan-1887-map", "zuo-pyongyang-print", "deng-zhiyuan-photo", "taiwan-baguashan-museum", "dasheng-coal-pass", "dasheng-mill-photo", "weihai-harbor-chart", "weihai-fleet-photo", "tan-sitong-photo", "guangxu-university-site", "jingzhang-qinglong-photo", "qiu-jin-first-issue", "qiu-jin-museum-copy", "qiaopi-xie", "qiaopi-li", "wu-liande-station", "wu-liande-conference", "angel-island-lee-letter", "angel-island-wall", "shen-shou-portrait", "shen-shou-flower-bird", "shen-shou-manual", "wang-guowei-letter", "wang-guowei-stele", "ji-hongchang-letter", "fang-qingpin", "fang-lovely-china", "zhao-yiman-ning-er", "burma-road-petition", "burma-road-casualties", "chang-mogao-1908", "chang-mogao-cliff", "chang-mogao-285", "chang-mogao-45", "wen-yiduo-hall", "wen-yiduo-portrait", "jiang-zhuyun-letter"]);
  for (let i = materials.length - 1; i >= 0; i--) {
    if (forthcoming.has(materials[i].beat)) materials.splice(i, 1);
  }
}
