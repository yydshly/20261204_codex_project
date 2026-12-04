window.HISTORY_VALUE.push({
  sources: {
    vrpChildLabor: ["美国劳工统计局《Monthly Labor Review》1926年11月号｜录1924年上海童工调查","https://fraser.stlouisfed.org/files/docs/publications/bls_mlr/bls_mlr_192611.pdf#page=35"],
    vrpTraining: ["陈独秀1920年实地访问｜上海厚生纱厂湖南女工","https://marxistsarchive.mirrors.informatics.coop/chinese/chenduxiu/mia-chinese-chenduxiu-1920051.htm"],
    vrpStudent: ["清华大学校史馆｜西南联大亲历者回忆兼课、物价与食宿","https://xsg.tsinghua.edu.cn/info/1003/3035.htm"],
    vrpWireless: ["上海市民政局｜上海近代广播与战时播音","https://mzj.sh.gov.cn/lnb-wsws/20200518/MZ_LNB12_14221.html"],
  },
  lives: [
    {
      id: "republic",
      summary: "从田契、工厂和战时账目看，租地农户、女工、童工和内迁学生遇到的困难各不相同。",
      ordered: true,
      sections: [
        { label: "种田、交租、再查税册", text: "兰溪的清查材料能把一块田的地号、过户和粮户名连在一起。佃户凭租契耕种和交租，实际承担田赋的是谁，还要查地方税票和契约写法。", sources: ["rltTransferRules","rltLanxi","rltHuizhou"] },
        { label: "纱厂怎样用工", text: "1920年有人到上海厚生纱厂看分工，记录女工在纺、织等车间工作，也看到少量儿童。1924年上海童工调查显示，各厂儿童用工比例差别很大，需要按工厂、工序和年龄读，才能比较处境。", sources: ["vrpTraining","vrpChildLabor"] },
        { label: "迁到后方还要交伙食费", text: "抗战期间大学和师生内迁。西南联大亲历者回忆在昆明兼课、当家教、投稿来维持生活，物价上涨后所得更难买到日用品。回忆能追一个人的选择，其他居民与更贫困家庭要看救济和物价档案。", sources: ["lateSouthwest","vrpStudent"] },
        { label: "收消息的办法不一样", text: "印刷刊物可以购买或传阅，上海商营电台还会用声音播报战事和募捐。谁接触得到，要看报摊和发行、电力、收音机或是否有人代读。现存报刊和节目单可以说明播出内容，城乡实际听众须另找记录。", sources: ["xlPressArchive","vrpWireless"] },
      ],
      links: [
        { label: "查民国田租与田赋", href: "#reading/guided-republic-land-rent-tax" },
        { label: "查棉纺厂车间与劳动", href: "#chapter/expansion-republic-cotton-workers" },
        { label: "读西南联大的迁徙", href: "#story/republic-southwest-university" },
      ],
    },
  ],
});
