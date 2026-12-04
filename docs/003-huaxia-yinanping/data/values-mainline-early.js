window.HISTORY_VALUE.push({
  sources: {
    vmlNyayanga: ["Plummer等，《科学》 · 尼亚扬加的石器磨痕与动物骨", "https://researchonline.ljmu.ac.uk/18616/1/Plummer%20et%20al.%20article%20Final%20combined.pdf"],
    vmlNyayangaStone: ["Finestone等，《科学进展》 · 尼亚扬加石料来源研究", "https://researchonline.ljmu.ac.uk/id/eprint/26985/1/sciadv.adu5838.pdf"],
    vmlXianPottery: ["吴小红等，《科学》 · 仙人洞早期陶片及测年", "https://www.academia.edu/1812663/Xiaohong_Wu_et_al_Early_Pottery_at_20_000_Years_Ago_in_Xianrendong_Cave_China"],
    vmlLiangzhu: ["刘斌等，《美国科学院院刊》 · 良渚水坝发掘与测年", "https://discovery.ucl.ac.uk/id/eprint/10040887/1/Revised%20manuscript.pdf"],
    vmlShangLaw: ["《史记·商君列传》秦孝公与商鞅改制", "https://zh.wikisource.org/wiki/史記/卷068"],
    vmlShangMeasure: ["上海博物馆 · 商鞅方升的铭文和用途", "https://www.shanghaimuseum.net/mu/show/202411/4335e32d-3cce-4602-955b-17ed7e0b9e59/"]
  },
  threads: [
    {
      id: "human-origins",
      question: "早期人族怎样把石料带到觅食的地方？",
      steps: [
        { label: "环境与约束", brief: "淡水泉边留下骨骼", text: "肯尼亚尼亚扬加的地层距今约290万年。附近曾有淡水泉，林地和开阔地相接。河马等动物遗骸与石制品同时留在沉积中，呈现了工具使用者活动的一处地点。", sources: ["vmlNyayanga"] },
        { label: "观察到的活动", brief: "一部分石料从远处带来", text: "研究人员把石器原料与周边露头、砾石分布对照，推断相当一部分取自十公里以外。石料到达有食物加工痕迹的地点，说明取材活动范围超过了发掘区，具体路线仍难还原。", sources: ["vmlNyayangaStone"] },
        { label: "具体做法", brief: "切割和捶打各有痕迹", text: "遗址里有敲下来的锋利石片，也有反复敲打留下磨损的石件。河马骨上的切痕和工具的使用痕迹相互补充，支持古人族切割动物、敲打植物等不同用途。", sources: ["vmlNyayanga"] },
        { label: "生活与影响", brief: "工具可处理多种食物", text: "锋利边缘可切开组织，敲击能打碎较硬的材料，湖畔的不同食物因此有了更多处理办法。当地还发现傍人的牙齿，石器的制作者身份仍需其他证据。", sources: ["vmlNyayanga", "vmlNyayangaStone"] }
      ],
      angles: [
        { label: "从石片看工具", text: "把石片边缘的磨痕与动物骨切痕对读，能检验工具实际做了什么。", href: "#culture/culture-nyayanga-toolkit" },
        { label: "从足迹看移动", text: "莱托利足迹记录了行走动作，可与骨骼推断的活动能力互补。", href: "#chapter/origins-bipedalism" }
      ],
      links: [{ label: "读非洲与欧亚的早期石器对照", href: "#chapter/early-human-expansion" }],
      bridge: { label: "从石片读到陶片", text: "转到今天中国境内，看比尼亚扬加晚得多的仙人洞怎样留下容器和用火的线索。", href: "#thread/paleolithic" }
    },
    {
      id: "paleolithic",
      question: "仙人洞的采集者怎样用上烧制的陶器？",
      steps: [
        { label: "环境与约束", brief: "冰期洞口保存陶片", text: "江西万年仙人洞洞口的堆积保存了早期陶片。研究者测定与它们同层的骨样、炭样，把最早陶片放到约两万至一万九千年前，当时仍处末次冰期。", sources: ["vmlXianPottery", "ceXianrendong"] },
        { label: "观察到的活动", brief: "使用洞穴的采集者", text: "发掘团队把留下陶片的人群解释为依靠狩猎、采集的流动人群。洞穴及其堆积提供的是若干次活动的线索，缺少证据绘出他们在不同季节间的完整路线。", sources: ["vmlXianPottery", "ceXianrendong"] },
        { label: "具体做法", brief: "掺矿物再成形烧制", text: "一些陶片的陶胎可见碎石英或长石颗粒。研究者辨认出泥片叠合、泥条盘筑等成形痕迹。部分器片外壁留有烧灼痕，提示烧成后的容器可能又接触过火。", sources: ["vmlXianPottery"] },
        { label: "生活与影响", brief: "容器增加处理办法", text: "盛装食物与用火加热可以借容器结合起来，部分烧痕支持烹煮的解释。碎片还不足以确定煮了什么，但已能把陶器使用放到本地成熟农业和长期定居之前。", sources: ["vmlXianPottery", "ceXianrendong"] }
      ],
      angles: [
        { label: "从陶胎看技艺", text: "陶胎、断口和烧痕共同留下制作与使用线索，单件碎片能回答的问题有限。", href: "#culture/culture-xianrendong-containers" },
        { label: "从残留物辨食物", text: "按不同遗址分别检验器表和沉积物，才能把烹煮推测同食物种类相连。", href: "#perspective/evidence-early-pottery-food-traces" }
      ],
      links: [{ label: "看仙人洞早期陶片", href: "#story/xianrendong-pottery" }],
      bridge: { label: "往后读稻作聚落", text: "转到几千年后的长江下游，同样问食物怎样处理，再看良渚居民怎样蓄水和集中存粮。", href: "#thread/neolithic" }
    },
    {
      id: "neolithic",
      question: "良渚的稻作都邑怎样依靠蓄水和存粮？",
      steps: [
        { label: "环境与约束", brief: "低地稻田受水位影响", text: "约五千年前，长江下游的良渚古城坐落在山地与平原相接的低地。发掘发现稻田等遗存。季节降雨能滋养田地，水位涨落也给在低地耕种、居住带来约束。", sources: ["vmlLiangzhu", "ceLiangzhu"] },
        { label: "观察到的安排", brief: "不同地形布设水坝", text: "良渚人在山间谷口和平原湿地布设坝体，城内外也有可对照的水道与地形。不同位置的工程需要协调人力和材料。哪些村落承担工程、谁负责调度，尚无文字记录。", sources: ["vmlLiangzhu", "ceLiangzhu"] },
        { label: "具体做法", brief: "用草裹泥层层垒筑", text: "考古队在部分低坝发掘出用草叶包裹的灰泥土包，上面再垒筑主体坝土。草包扎结和土层位置留下了具体工序，还可用草叶等样本测年，查看不同坝体兴建的先后。", sources: ["vmlLiangzhu"] },
        { label: "生活与影响", brief: "水坝与储粮都需维护", text: "莫角山东部发现集中储藏的稻谷，反映都邑能够汇集粮食。水坝可能帮助调蓄水量和组织水运。各村如何从工程受益、把多少收成交给城内，仍缺少可逐户核对的材料。", sources: ["vmlLiangzhu", "ceLiangzhu"] }
      ],
      angles: [
        { label: "筑坝与用水", text: "有坝的地方不一定用途相同，可按地形、结构和遗存比较可能的功能。", href: "#perspective/perspective-liangzhu-water-decisions" },
        { label: "粮食与礼仪", text: "在同一都邑对读水利遗迹与墓中礼玉，能看到动员物资和分配差异。", href: "#culture/culture-liangzhu-dam-jade" }
      ],
      links: [
        { label: "读良渚古城与外围水坝", href: "#story/liangzhu-water-city" },
        { label: "回看上山文化的早期稻作", href: "#story/shangshan-rice" }
      ],
      bridge: { label: "对读治水的神话文本", text: "良渚靠坝体和稻田来复原。换读鲧禹故事时，沿着古籍的写法追问谁来治水、怎样安顿人群。", href: "#thread/legends" }
    },
    {
      id: "legends",
      question: "鲧禹故事怎样把水患讲成治理难题？",
      steps: [
        { label: "故事中的局势", brief: "洪水破坏居住秩序", text: "《史记·夏本纪》描述水漫过高地、百姓为水害所困，君主需要寻找能处理水患的人。这是后世文本给故事安排的开端，持续多久、发生何处仍无法据此断定。", sources: ["vfxShiji"] },
        { label: "角色怎样选择", brief: "从鲧治水写到禹继任", text: "《山海经·海内经》写鲧取神土堵水，禹后来奉命平治水土。《夏本纪》也安排禹接续鲧的工作，把接任归给舜的安排。两篇分别借神话和史家的叙述说明谁能治水。", sources: ["vfxShanYu", "vfxShiji"] },
        { label: "文本怎样写做法", brief: "从疏水写到调粮", text: "《夏本纪》写禹考察山川、疏通水路，同益、稷安排可种植的作物和可取得的食物，缺粮时由有余处调运。文本将治水写成重建生计的任务，需要多地协作。", sources: ["vfxShiji"] },
        { label: "流传与后续影响", brief: "故事进入德政讨论", text: "西周遂公盨的铭文已称说禹平治水土，并借此谈用德。《禹贡》又把山川、物产和贡赋组织成九州叙事。两种材料能查到不同古人怎样使用禹故事，禹本人仍无法确切纪年。", sources: ["vfxVessel", "vfxProvenance", "vfxYuGong"] }
      ],
      angles: [
        { label: "把版本放在一起", text: "对读鲧取息壤与禹疏导水道，能看见两个文本交代灾后治理的不同方式。", href: "#culture/culture-gun-yu-flood" },
        { label: "洪水怎样验证", text: "积石峡地层能用来讨论古洪水年代，人物生平需要另外的证据。", href: "#environment/environment-yu-flood-evidence" }
      ],
      links: [
        { label: "读禹的传说、古籍与证据", href: "#founder/yu" },
        { label: "看神话怎样被写下来", href: "#chapter/myth-transmission-and-writing" }
      ],
      bridge: { label: "再读能对照年代的铭文", text: "下一站单读西周大盂鼎，器内记录一次周王册命。它与禹传说涉及不同的人物和证据。", href: "#thread/xia-shang-zhou" }
    },
    {
      id: "xia-shang-zhou",
      question: "周王一次册命怎样分派职务和人口？",
      steps: [
        { label: "所处局势", brief: "周初需要维系新秩序", text: "西周初年，周王要维持灭商后形成的统治。大盂鼎铭文记周康王追述文王、武王建立周邦，并以商臣纵酒作警戒。这是周王在授职仪式中讲述的亡国教训。", sources: ["reYuDing"] },
        { label: "人物的选择", brief: "康王册命贵族盂", text: "康王二十三年，周王向贵族盂宣布职事，勉励他效法祖先南公，勤于王事。铭文把家族先前的服务与当代任官联系起来，也记下周王要求受命者继续尽责。", sources: ["reYuDing"] },
        { label: "具体做法", brief: "赏赐兼及器物与人", text: "铭文列出授给盂的礼服、车马和礼酒，也列了邦司以及车御、庶人等人群。仪式一并交付名位、资源和人员。铭文中的人群称谓和各自身份仍要分项考释。", sources: ["reYuDing"] },
        { label: "生活与影响", brief: "赏赐改变人员归属", text: "盂为祖先铸鼎，铭记周王的授命。鼎铭留下部分人员被交给盂的记录，叙述侧重受命者得到的赏赐与荣誉。被移交者怎样劳动、家人去向如何，仍难从中查清。", sources: ["reYuDing", "peYuDing"] }
      ],
      angles: [
        { label: "王命与贵族", text: "王、受命贵族、写铭与制器者在这件铜鼎上留下的痕迹各有不同。", href: "#perspective/perspective-western-zhou-bronze-grants" },
        { label: "史料怎样互相校对", text: "把族名、官职和铭文叙述逐项对照，更容易看见周初统治如何落地。", href: "#chapter/western-zhou-grants-and-rituals" }
      ],
      links: [
        { label: "看利簋的克商记载", href: "#story/muye-li-gui" },
        { label: "查二里头能说明什么", href: "#chapter/xia-erlitou-evidence" }
      ],
      bridge: { label: "从王命、册书到战国县制", text: "周初册命可见王怎样安排贵族和人员，战国秦的例子再看县官、户籍和量器怎样进入地方事务。", href: "#thread/spring-warring" }
    },
    {
      id: "spring-warring",
      question: "战国秦怎样把改制落实到户和量器？",
      steps: [
        { label: "所处局势", brief: "秦与列国竞争资源", text: "战国诸侯竞争激烈，秦孝公要增强秦国的力量。《商君列传》记他任用卫鞅，朝中有人反对变更旧法。秦要调动耕作、兵员和物资，法令需要在地方有执行办法。", sources: ["vmlShangLaw"] },
        { label: "人物的选择", brief: "孝公准商鞅推新令", text: "孝公支持商鞅推行新令。按《史记》的记载，耕织得多者可以免除个人的部分负担，战场有功者按等级受爵。同一套治理调整把家户生产、从军与赏罚相连。", sources: ["vmlShangLaw"] },
        { label: "具体做法", brief: "按户编组并校准量具", text: "《史记》记秦把居民编为什伍，设相互监督和连坐，并把若干乡邑并入县。约前344年的方升铭文另载统一的容量标准，给征收和交接粮食时的核量提供了器物尺度。", sources: ["vmlShangLaw", "vmlShangMeasure"] },
        { label: "生活与影响", brief: "分户负担与量制沿用", text: "《史记》记有两名以上男子的家庭不分户要加倍纳赋。秦统一后又在商鞅方升上加刻统一量制的诏文。两组铭文可核对制度承接，各地怎样征收还需读秦县留下的实际文书。", sources: ["vmlShangLaw", "vmlShangMeasure"] }
      ],
      angles: [
        { label: "看商鞅怎样改制", text: "把军功奖赏与家户连坐一起读，可以分辨新令给哪些人机会和负担。", href: "#figure/shang-yang" },
        { label: "一只方升怎样作标准", text: "器物先后两组刻铭留下战国秦与统一以后量制沿用的具体线索。", href: "#culture/culture-shangyang-capacity" }
      ],
      links: [
        { label: "看战国秦改制的背景", href: "#story/shang-yang-reforms" },
        { label: "看晋文公的会盟与战事", href: "#figure/jin-wen" }
      ],
      bridge: { label: "接着读秦县怎样办事", text: "下一站看里耶秦简。官吏量粮、登记和上报的日常工作，说明统一规则还需要哪些步骤。", href: "#thread/qin-han" }
    }
  ]
});
