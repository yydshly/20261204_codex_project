window.HISTORY_GUIDED.push({
  sources: {
    gaEnvSong: ["《宋史》卷九十一《河渠志》｜商胡埽决口与河道踏勘","https://zh.wikisource.org/wiki/宋史/卷091"],
  },
  cards: [
    {
      id: "guided-environment-costs",
      eras: ["song-liao-jin","qing","modern"],
      gapId: "gap-environment-benefits-and-costs",
      topic: "水利与家庭",
      layout: "flow",
      title: "环境变了以后，收益和成本落到谁身上",
      period: "宋代黄河、清代河道改流和洞庭湖退垸",
      lead: "把水流、地块与家庭放在一起，看看一处防线或河道变化保护了谁。",
      summary: "改河、筑堤和退垸都改变土地用途。用同范围的水文和住户资料才容易看清收益与代价。",
      steps: [
        {
          label: "找变化的河段",
          title: "宋代河决后要判断保哪里",
          brief: "1048年黄河在商胡埽决口，随后出现疏导与修防争论。",
          role: "沿河州县、管堤官员、受淹或被征调的人",
          evidenceLabel: "看《宋史》河渠志的决口和工程记录",
          detail: "河渠志把决口、踏勘、征调与修防相继记下。先标前后水路和需要保护的城邑，再找哪些田地遭淹、哪些居民迁走等具体记录。",
          sources: ["gaEnvSong"]
        },
        {
          label: "找受淹与少水地带",
          title: "铜瓦厢决口后新旧河道两侧变化不一",
          brief: "1855年之后的黄河北徙影响新河道两侧，也改变原河道沿线条件。",
          role: "山东等地居民、靠旧河道经营或防守堤段的人",
          evidenceLabel: "看地形与地方环境变化调查",
          detail: "新河沿线形成新的水患和淤积风险，旧河附近失去原来的黄河来水。地貌研究可以指示水道到哪里，农户每年损失多少还要对当地赋册、赈济和土地资料。",
          sources: ["hlYellowRegister","hlYellowRiverLakes"]
        },
        {
          label: "查迁户的生计",
          title: "洞庭湖退垸让出行洪空间，也改变耕地和通勤",
          brief: "1998年以后存在迁人后仍可部分耕种和同时退田的安排。",
          role: "被迁居民、留下耕种者、接收社区",
          evidenceLabel: "看汨罗档案与安置调查",
          detail: "政策与汨罗档案能看移民建镇怎样推进。以汉寿县为例的调查记录安置后的耕地、就业问题。具体家庭领取多少补偿、就业有何变化须按地区与安置方式比较。",
          sources: ["hlDongtingArchives","hlDongtingPolicy","rcDongtingFamilies"]
        },
      ],
      limits: "按同一时期、同一地理范围比较受保护人口、受淹地与搬迁成本。三案可以对照问题，数字各有统计口径。",
      links: [
        { label: "读铜瓦厢改道", href: "#environment/environment-tongwaxiang-yellow-river" },
        { label: "看1998年洪水与退垸", href: "#environment/environment-1998-dongting-flood" },
        { label: "比较水利和土地风险", href: "#reading/read-water-land-and-risk" },
      ]
    }
  ]
});
