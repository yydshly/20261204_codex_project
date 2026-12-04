window.disasterChains = [
  {
    id: "quake-cascade",
    title: "强震与次生灾害",
    summary: "同一次地震在山地、海岸和城市会触发不同危险。汶川的震后堰塞湖、东日本的海啸与核事故、关东的城市大火，分别说明风险如何传到居民生活。",
    nodes: [
      {
        stageLabel: "断层错动与强震",
        mechanism: "断层突然错动，地面强烈摇晃。近海地震如果使大片海底升降，还可能启动海啸。",
        cases: ["wenchuan-earthquake", "tohoku-earthquake", "xingtai-earthquake-1966", "mexico-city-earthquake-1985"],
      },
      {
        stageLabel: "滑坡、海啸与火灾",
        mechanism: "山坡失稳可能堵江成湖，溃决再向下游传递。海啸会淹没低地。城里多处起火时，管线破坏和街巷堵塞会妨碍供水与灭火。",
        cases: ["wenchuan-earthquake", "tohoku-earthquake", "great-kanto-earthquake"],
      },
      {
        stageLabel: "生命线相继中断",
        mechanism: "道路中断拖慢救援和补给，失电会影响供水与医疗。福岛第一核电站在海啸后失去多重电源，冷却功能随之受损。",
        cases: ["tohoku-earthquake", "lushan-hospital-earthquake-recovery-2013"],
      },
      {
        stageLabel: "原址修复或迁建",
        mechanism: "避开滑坡、海啸等危险区选址，分期恢复道路、医院和学校，再跟踪居民的就业、复耕与返乡。",
        cases: ["beichuan-school-reopening-2008", "wenchuan-livelihood-recovery", "christchurch-red-zone-recovery", "bam-earthquake-2003", "yushu-earthquake-2010"],
      },
    ],
  },
  {
    id: "volcano-climate-famine",
    title: "火山、歉收与停航",
    summary: "平流层形成的硫酸盐气溶胶可使地表降温，随风扩散的火山灰可能迫使航班停飞。近海喷发还可能引发海啸，陆上喷发留下的灰和碎屑也会沿水系向下游移动。",
    nodes: [
      {
        stageLabel: "爆炸式喷发",
        mechanism: "气体和岩浆碎屑被送入大气。喷发规模、二氧化硫排放量和喷发柱高度，都会影响后续波及范围。",
        cases: ["tambora-year-without-summer-1815", "krakatau-volcanic-tsunami-1883", "mount-st-helens-eruption-1980"],
      },
      {
        stageLabel: "灰云远传与地表降温",
        mechanism: "细灰随风进入远处航路。足量二氧化硫进入平流层后可形成硫酸盐气溶胶，反射部分阳光，使地表短期降温。",
        cases: ["pinatubo-volcano", "tambora-year-without-summer-1815", "eyjafjallajokull-aviation-ash-2010"],
      },
      {
        stageLabel: "歉收、停航或通信受阻",
        mechanism: "冷夏和霜冻可能使作物减产，粮价和运输条件可加重粮荒。灰云会迫使航空避让，海底喷发带来的海啸与海底扰动还可能使海缆中断。",
        cases: ["tambora-year-without-summer-1815", "eyjafjallajokull-aviation-ash-2010", "hunga-tonga-volcano-cable-2022"],
      },
      {
        stageLabel: "赈济、复航与次生风险治理",
        mechanism: "粮食赈济接续基本供应，灰云监测帮助航空分区复航。山地喷发后仍需治理泥沙与泥流，岛国则可在海缆修复前用替代链路维持部分通信。",
        cases: ["tambora-year-without-summer-1815", "mount-st-helens-eruption-1980", "eyjafjallajokull-aviation-ash-2010", "hunga-tonga-volcano-cable-2022"],
      },
    ],
  },
  {
    id: "rainstorm-flood-lifeline",
    title: "暴雨洪灾与生命线",
    summary: "洪水会沿河道、街道和地下空间扩散。交通、电力、供水与通信互相依赖，抢通道路和退水之后，还要看学校、医院和农田何时恢复。",
    nodes: [
      {
        stageLabel: "极端暴雨或台风",
        mechanism: "强降雨迅速汇入河网，短历时暴雨也会压过城市排水能力。沿海遇上风暴潮时，外水还可能顶托河口。",
        cases: ["katrina-flood", "zhengzhou-rainstorm", "hurricane-mitch-1998", "cyclone-nargis-2008"],
      },
      {
        stageLabel: "漫溢、内涝与坡体失稳",
        mechanism: "洪水漫堤或冲破堤防可迅速淹没低地，城市积水也会流入地铁和变电设施。山地强降雨还会使坡体失稳，泥沙沿沟谷迁移。",
        cases: ["banqiao-failure", "dongting-tuanzhou", "zhengzhou-rainstorm", "rio-serrana-landslides-2011", "yuan-baima-levee-breach-1344"],
      },
      {
        stageLabel: "停运、断电与断水",
        mechanism: "轨道和道路停运制约转运，变电设施受淹可使泵站停机和通信站点掉线，进一步影响供水、求救与就医。",
        cases: ["maria-puerto-rico-lifelines", "zhengzhou-rainstorm-lifelines", "dulongjiang-flood-power-recovery-2025"],
      },
      {
        stageLabel: "复通、返乡与复耕",
        mechanism: "先恢复要害公共服务，再逐户核查住房与生产损失。农田要等排水、土壤与灌排条件具备后，才能分批恢复种植。",
        cases: ["baoding-health-school-recovery-2024", "dongting-tuanzhou", "poyang-polder-household-compensation-2024"],
      },
    ],
  },
  {
    id: "drought-heat-wildfire",
    title: "旱热、山火与水电",
    summary: "旱与热可同时减少来水、提高用电需求、让植被更易燃。电力、野火和饮水是可以同时出现的三条支路。",
    nodes: [
      {
        stageLabel: "雨少叠加持续高温",
        mechanism: "降雨偏少抬高缺水风险，高温又加快蒸发，使河湖来水和土壤水分进一步减少。",
        cases: ["yangtze-drought", "india-pakistan-pre-monsoon-heat-2022"],
      },
      {
        stageLabel: "来水减少，植被干燥",
        mechanism: "库水下降限制水电出力，热浪抬高制冷用电。可燃植被干燥后，一旦遇火源和强风，火势可迅速扩大。",
        cases: ["sichuan-heat-power-shortage-2022", "maui-lahaina-wildfire-2023", "los-angeles-winter-wildfires-2025"],
      },
      {
        stageLabel: "电网、山火与饮水承压",
        mechanism: "电力供需缺口可引发限电，野火可毁坏住区并让烟霾远传。枯水使河口咸潮易上溯，高温则可在营养盐过剩的湖泊放大藻华。",
        cases: ["sichuan-heat-power-shortage-2022", "canada-wildfire-smoke-2023", "pearl-river-salinity-2004", "taihu-wuxi-water-crisis-2007"],
      },
      {
        stageLabel: "削峰、分区返入与复供",
        mechanism: "错峰用电缓解电网尖峰，火场经安全排查后分区开放。饮水可通过调水、改善处理工艺或启用备用水源恢复。",
        cases: ["sichuan-summer-power-response-2024", "maui-lahaina-wildfire-2023", "wuxi-xicheng-second-water-source-2008"],
      },
    ],
  },
  {
    id: "cold-ice-infrastructure",
    title: "寒潮、冻雨与保供",
    summary: "冻雨能让导线和路面同时结冰，严寒也可使发电、燃气和取暖同时承压。蒙古的冰雪严寒提供了牧区对照，深雪和硬冰会阻断牲畜采食。",
    nodes: [
      {
        stageLabel: "强降温与冻雨",
        mechanism: "冷空气使地面和设施降温，液态雨滴接触冰冷表面时可能冻结，持续降水让积冰加厚。牧区也可能在干旱后遭遇雪灾和冷冻。",
        cases: ["quebec-ontario-ice-storm-1998", "china-spring-transport-ice-storm-2024", "mongolia-dzud"],
      },
      {
        stageLabel: "输电覆冰与设备停机",
        mechanism: "积冰加重导线和树枝负荷，可能拉断线路。严寒也会使发电设备或天然气设施冻结，发电量随之下降。",
        cases: ["quebec-ontario-ice-storm-1998", "china-ice-storm", "texas-winter-lifelines"],
      },
      {
        stageLabel: "交通受阻，供暖供水中断",
        mechanism: "路面结冰阻断通勤、疏运和抢修。停电又可能使电暖设备和水泵停止，水管冻裂与水压下降进一步威胁饮水。",
        cases: ["quebec-ontario-ice-storm-1998", "china-spring-transport-ice-storm-2024", "texas-winter-lifelines"],
      },
      {
        stageLabel: "应急保供与设施防冻",
        mechanism: "先除冰保通、用临时电源保障要害设施。事后把防冻改造、燃气与电网应急协调纳入运行要求。",
        cases: ["china-ice-storm", "china-spring-transport-ice-storm-2024", "texas-winter-lifelines"],
      },
    ],
  },
  {
    id: "eco-pest-epidemic",
    title: "虫害、粮食与疫病",
    summary: "异常降雨和洪涝可同时改变虫害、饮水和疾病传播条件。蝗群损害的是作物与牧草，媒介和污染饮水走的是另两条影响健康的路径。",
    nodes: [
      {
        stageLabel: "旱涝异常或持续积水",
        mechanism: "干旱区降雨偏多时，湿土和新生植被可支持沙漠蝗繁殖。洪水退去后，低洼处还可能长期积水，供水和卫生设施也可能受损。",
        cases: ["east-africa-desert-locust-2020", "pakistan-floods"],
      },
      {
        stageLabel: "蝗群扩张、蚊媒滋生与水污染",
        mechanism: "蝗群可迁飞到农牧区。退水后留下的积水可为蚊虫提供孳生地，受损的供排水系统会增加饮水污染风险。",
        cases: ["east-africa-desert-locust-2020", "pakistan-flood-malaria-recovery", "london-cholera-water"],
      },
      {
        stageLabel: "粮食受损与疾病增多",
        mechanism: "蝗群取食作物和牧草，威胁粮食与收入。携带疟原虫的蚊虫可传播疟疾，受污染的饮水可传播霍乱等疾病。",
        cases: ["east-africa-desert-locust-2020", "pakistan-flood-malaria-recovery", "london-cholera-water"],
      },
      {
        stageLabel: "虫情监测、救济与复诊",
        mechanism: "跨境监测和田间处置减少作物进一步受损。安全供水、病例监测和流动诊疗则分别减少暴露、帮助早治并恢复服务。",
        cases: ["east-africa-desert-locust-2020", "pakistan-flood-malaria-recovery", "han-qingzhou-drought-epidemic-2"],
      },
    ],
  },
];
