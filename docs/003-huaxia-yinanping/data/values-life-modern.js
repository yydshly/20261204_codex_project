window.HISTORY_VALUE.push({
  sources: {
    vmdLand: ["1950年《中华人民共和国土地改革法》原文","https://www.hnsjw.gov.cn/sitesources/hnsjct/page_pc/ztjj/gqbnhdgclswy/dswx/article3008587e20c94309a2da10dc80e38d9b.html"],
    vmdHousehold: ["1958年《中华人民共和国户口登记条例》原文","https://www.dhlh.gov.cn/hxx/Web/_F0_0_5YOGUFMY0A00E7D3836943F2BF.htm"],
    vmdFood: ["粮食部1955年《市镇粮食定量供应凭证印制使用暂行办法》","https://policy.mofcom.gov.cn/claw/clawContent.shtml?id=37591"],
    vmdLearners: ["苏州工业园区档案管理中心｜当地夜校和业余扫盲","https://www.sipac.gov.cn/szdaglzx/yqfzktzz/202102/98c1d92238b9439b9afbae7352b52ca8.shtml"],
    vmdMobility: ["国家统计局｜2024年农民工监测调查报告","https://www.stats.gov.cn/xxgk/sjfb/zxfb2020/202504/t20250430_1959523.html"],
    vmdTickets: ["国务院办公厅2020年文件｜电子客票与线下服务","https://www.miit.gov.cn/xwdt/szyw/art/2020/art_4bacc01b812e49c7b89d88373638bbf6.html"],
  },
  lives: [
    {
      id: "modern",
      summary: "土地、粮食供应、上学与看病先后有了新的组织办法。读制度时，也看乡村和城市的家庭怎样实际使用这些服务。",
      ordered: true,
      sections: [
        { label: "分地、入社与承包", text: "1950年的土地改革法规定分配没收和征收所得土地，随后农业合作化和人民公社改变了耕作与分配的组织方式。1970年代末小岗等地的包干试验扩大为家庭承包安排，家庭可把经营决定和交纳义务另算。", sources: ["vmdLand","lateResolution","lateRural"] },
        { label: "户口、粮票与迁居", text: "1958年户口登记条例规定农村迁往城市须持所列证明。1955年市镇粮食规则将居民供应证、地方粮票和全国通用粮票分开。城市买粮和外出用粮各有手续，地方定量还与年龄和工种有关。", sources: ["vmdHousehold","vmdFood"] },
        { label: "夜校识字，村里有人看诊", text: "吴县地方志记录夜校和结合家务、农事的识字活动。湖南档案中则有赤脚医生和合作医疗的个案，乡村人员接受训练后参与常见病初诊和预防。办班数与设站数能见到供给，出勤和实际就诊要查登记或当地调查。", sources: ["vmdLearners","xlHunanHealth"] },
        { label: "进城工作，家计跨两地", text: "家庭承包以后，非农工作和外出就业逐步增多。2024年调查把本地、外出和进城居住等统计口径分列，还比较行业与居住情况。要算家庭究竟多了多少可用收入，需要接着核对房租、通勤、照护和两地支出。", sources: ["lateRural","vmdMobility"] },
        { label: "用电子票，也有人需要柜台", text: "车票、挂号与付费可以在移动设备上办。2020年的文件要求公共交通推行电子方式时保留相应纸质或人工服务。比较生活变化还可以问，现场是否有人协助，老人一个人出门能不能办妥。", sources: ["vmdTickets"] },
      ],
      links: [
        { label: "看小岗村与家庭承包", href: "#story/modern-rural-reform" },
        { label: "读乡村医疗服务怎样组织", href: "#chapter/expansion-modern-rural-health-networks" },
        { label: "接着读随迁子女入学", href: "#chapter/expansion-modern-compulsory-education" },
      ],
    },
  ],
});
