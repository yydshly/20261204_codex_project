"use strict";

function eventLink(id, label) {
  const row = rowsById.get(id);
  if (!row) return "";
  return '<a class="research-link" href="#event-' + id + '">' + escapeHtml(label || row.event.title) + '</a>';
}

const institutions = [
  {
    name: "钱庄",
    body: "市面同时流通银两和铜钱，钱庄可以做兑换。部分钱庄还吸收存款、提供放款，商号也会持庄票办理收付款。业务因地方和时期而异。",
    examples: [["shanghai-qianzhuang", "上海的钱庄"], ["shanghai-zhuangpiao", "庄票怎么用"]]
  },
  {
    name: "票号",
    body: "异地经商时，可在一家分号交款，凭汇票到另一地支取。密押用来确认汇票的真伪和金额，减少携带大量白银出行的需要。",
    examples: [["rishengchang", "平遥日昇昌"], ["bruges-bill", "布鲁日汇票"]]
  },
  {
    name: "商业银行",
    body: "银行为个人和企业开设账户，吸收存款、发放贷款并办理结算。对存款人而言，账户余额对应商业银行应当偿付的债务。",
    examples: [["imperial-bank-china", "中国通商银行"], ["bank-of-amsterdam", "阿姆斯特丹的银行账簿"]]
  },
  {
    name: "中央银行",
    body: "现代中央银行负责货币政策和基础货币，并为金融机构提供结算服务。中国人民银行从 1984 年起专门行使中央银行职能。",
    examples: [["pboc-central-bank", "中国人民银行的职能变化"], ["bank-of-england", "英格兰银行的起点"]]
  },
  {
    name: "存款保险",
    body: "存款保险在参与制度的银行出险时，按规则对合格存款提供保障。美国 1934 年和中国 2015 年实行的制度各有自己的范围和赔付限额。",
    examples: [["us-deposit-insurance", "美国早期存款保险"], ["deposit-insurance", "中国存款保险制度"]]
  }
];

function researchCard({ name, body, examples }, className = "") {
  const heading = className === "project" ? "h6" : "h5";
  return '<article class="research-card ' + className + '"><' + heading + '>' + escapeHtml(name) + '</' + heading + '><p>' +
    escapeHtml(body) + '</p><div class="research-links">' +
    examples.map(([id, label]) => eventLink(id, label)).join("") + '</div></article>';
}
document.querySelector("#banking-cards").innerHTML = institutions.map(card => researchCard(card)).join("");

const bankingCases = [
  {
    date: "1895—1897 年", title: "本地人怎样开银行？",
    china: ["imperial-bank-china", "1897 年，上海的中国通商银行获准发行银两票、银元票，按票面承担兑付。"],
    world: ["punjab-national-bank", "1895 年，拉合尔的旁遮普国家银行由印度人集资并管理，第一处营业点开在市集。"]
  },
  {
    date: "1916 年", title: "商户拿到纸票后怎么办？",
    china: ["shanghai-zhuangpiao", "上海商户用庄票结进货款。收票人到钱庄取款，期票则要等到约定的日子。"],
    world: ["us-check-clearing", "美国商户把外地银行支票交给自己的银行，符合条件的支票再通过联储银行跨区托收。"]
  },
  {
    date: "1911—1931 年", title: "手里只有零钱，能不能存？",
    china: ["postal-savings-jinan", "1919 年济南邮局存簿储金一元起存。1931 年起，零钱可先买储金邮票，凑满一元再记入存簿。"],
    world: ["us-postal-savings", "1911 年美国邮政储蓄一美元起存。手头更紧的人可以先买十美分的储蓄票，凑足一美元再入账。"]
  }
];
const bankingPairs = bankingCases.map(({ date, title, china, world }) =>
  '<article class="banking-case"><h5><span>' + date + '</span> ' + title + '</h5><div class="banking-case-pair">' +
  [china, world].map(([id, body]) => {
    const { event, region } = rowsById.get(id);
    return '<div><span class="region-label ' + region.key + '">' + region.title + '</span><p>' +
      escapeHtml(body) + '</p>' + eventLink(id, "查" + event.place + "的记录") + '</div>';
  }).join("") + '</div></article>'
).join("");
const postalStats = {
  title: "两地邮政储蓄记录",
  scope: "中国列的是山东邮区的年终统计，美国列的是全国邮储截至当年 6 月 30 日的统计。山东原表记「储金户」，美国原表记「存款人」。这些是各自统计范围内的规模，两地普及率还需要相应的人口分母。",
  headers: ["范围与时点", "开办网点", "储金户或存款人"],
  rows: [
    ["山东邮区 · 1919 年末", "11 个", "92 户"],
    ["美国全国 · 1919 年 6 月末", "5,715 个", "555,509 人"],
    ["山东邮区 · 1935 年末", "41 个", "18,533 户"],
    ["美国全国 · 1935 年 6 月末", "7,301 个", "2,598,391 人"]
  ],
  sources: [
    ["《山东省志·邮电志》邮储表 2-28", "https://shandong-chorography.org/database/a/section/42/article/73/"],
    ["美国人口普查局《1936 年统计摘要》表 273", "https://www2.census.gov/library/publications/1936/compendia/statab/58ed/1936-05.pdf#page=52"]
  ]
};
document.querySelector("#banking-comparisons").innerHTML =
  bankingPairs + dataCardMarkup(postalStats, "postal-stats");

const digitalForms = [
  {
    name: "扫码与即时转账",
    body: "扫码用来发起支付。Pix 让雷亚尔能在不同机构之间即时转移。资金具体从银行账户还是支付账户划出，要看该笔交易走的渠道。",
    examples: [["qr-payments", "中国的扫码支付"], ["india-upi", "印度的 UPI"], ["pix", "巴西的 Pix"]]
  },
  {
    name: "法定数字货币",
    body: "各地设计不同。巴哈马沙元由央行发行；中国自 2026 年起，把银行类运营机构客户持有的数字人民币计为商业银行负债。",
    examples: [["sand-dollar", "巴哈马沙元"], ["digital-yuan-interest", "数字人民币新框架"]]
  },
  {
    name: "稳定币",
    body: "以瞄准美元价格的 USDC 为例，发行方留存储备资产，用来应付按条款把代币换回美元的赎回。查看这类代币时，可以核对谁发行、储备是什么、谁能直接换回美元。",
    examples: [["usdc-stablecoin", "以 USDC 为例"]]
  },
  {
    name: "比特币",
    body: "比特币网络记录转账并按协议产生新币。没有一个承诺按固定价格兑换它的发行方。它在市场上的价格会变动。",
    examples: [["bitcoin", "比特币网络上线"]]
  }
];
document.querySelector("#digital-cards").innerHTML = digitalForms.map(card => researchCard(card)).join("");

const currentProjects = [
  {
    name: "中国 · 数字人民币",
    body: "2026 年 1 月起，银行类运营机构为实名钱包余额计息。商业银行用于跨机构结算的央行端数字人民币仍属央行负债。",
    examples: [["digital-yuan-pilot", "2020 年罗湖试点"], ["digital-yuan-interest", "2026 年制度调整"]]
  },
  {
    name: "巴哈马 · 沙元",
    body: "继埃克苏马和阿巴科试点后，巴哈马央行于 2020 年 10 月启动面向全国的分阶段推出。",
    examples: [["sand-dollar", "全国推出节点"]]
  },
  {
    name: "印度 · 数字卢比",
    body: "印度从 2022 年开始分批试点。印度储备银行 2026 年 10 月的说明仍把零售数字卢比列在试点阶段。",
    examples: [["indian-digital-rupee", "印度的试点安排"]]
  },
  {
    name: "欧元区 · 数字欧元",
    body: "截至 2026 年 12 月仍在筹备。欧洲央行计划 2027 年下半年开展试点，正式发行须待立法完成后再作决定。",
    examples: [["digital-euro", "欧洲央行的试点计划"]]
  }
];
document.querySelector("#digital-projects").innerHTML = currentProjects.map(card => researchCard(card, "project")).join("");

const benchmarks = [
  {
    label: "日常消费",
    title: "过去一年，有多少人向商家数字付款？",
    scope: "世界银行 Global Findex 2025 版。分母为各经济体 15 岁及以上人口。「向商家数字付款」包括到实体门店用手机或卡付款，或网购并在线付款。数字是人口占比。",
    reading: "2024 轮若只看实体门店，中国为 75.7%，巴西 57.7%，肯尼亚 53.9%。两个调查轮次是各自的总体估计。",
    headers: ["经济体", "2021 轮", "2024 轮"],
    rows: [["中国", "81.5%", "79.6%"], ["巴西", "52.4%", "60.1%"], ["肯尼亚", "36.8%", "55.8%"]],
    bars: true,
    sources: [
      ["世界银行 · 向商家数字付款原值", "https://api.worldbank.org/v2/country/CHN;BRA;KEN/indicator/merchant.pay?date=2021:2024&format=json"],
      ["世界银行 · 实体门店付款原值", "https://api.worldbank.org/v2/country/CHN;BRA;KEN/indicator/fin25e2?date=2021:2024&format=json"],
      ["调查指标词典", "https://thedocs.worldbank.org/en/doc/be6615202d1f08a25855c8ac2d615122-0050012025/related/GlobalFindex2025-glossary.xlsx"]
    ]
  },
  {
    label: "数字支付使用",
    title: "过去 12 个月用数字方式收付款的人有多少？",
    scope: "世界银行 Global Findex 2025 版，分母是各经济体 15 岁及以上人口。通过账户收工资等也计入。下表选取三个有同一指标的经济体，百分比保留一位小数。",
    reading: "中国从 2014 年的 49.1% 升至 2024 年的 88.7%。2024 年肯尼亚为 89.3%，巴西为 77.4%。这一指标比较用过数字支付的人口比例。",
    headers: ["经济体", "2014 年", "2021 年", "2024 年"],
    rows: [["中国", "49.1%", "86.2%", "88.7%"], ["巴西", "59.0%", "76.5%", "77.4%"], ["肯尼亚", "69.2%", "77.6%", "89.3%"]],
    bars: true,
    sources: [
      ["世界银行 · Global Findex 2025 数据下载", "https://www.worldbank.org/en/publication/globalfindex/download-data"],
      ["原始 CSV（g20_any）", "https://thedocs.worldbank.org/en/doc/be6615202d1f08a25855c8ac2d615122-0050012025/related/GlobalFindexDatabase2025.csv"],
      ["世界银行 · 指标定义", "https://databank.worldbank.org/metadataglossary/global-findex-database/series/g20.any"],
      ["世界银行 · 直接查看三国 2024 年数值", "https://api.worldbank.org/v2/country/CHN;BRA;KEN/indicator/g20.any?date=2024&format=json"]
    ]
  },
  {
    label: "账户普及",
    title: "15 岁及以上人口拥有账户的比例",
    scope: "世界银行 Global Findex 2025 版。这里的账户涵盖金融机构账户和移动货币账户，数据按受访者所在经济体统计。",
    headers: ["经济体", "2021 年", "2024 年"],
    rows: [["中国", "88.7%", "89.4%"], ["美国", "95.0%", "97.0%"], ["巴西", "84.0%", "86.4%"], ["肯尼亚", "79.2%", "90.1%"], ["世界", "73.8%", "78.7%"]],
    bars: true,
    sources: [
      ["世界银行 · Global Findex 2025 数据下载", "https://www.worldbank.org/en/publication/globalfindex/download-data"],
      ["原始 CSV（account_t_d）", "https://thedocs.worldbank.org/en/doc/be6615202d1f08a25855c8ac2d615122-0050012025/related/GlobalFindexDatabase2025.csv"]
    ]
  },
  {
    label: "官方外汇储备",
    title: "全球官方外汇储备的货币构成",
    scope: "分母是全球官方外汇储备的价值。此处列出四种货币，两季度均使用 IMF 2026 年 9 月同一批发布的数据。份额变化可能来自买卖和资产估值变化。",
    headers: ["币种", "2026 年一季度", "2026 年二季度"],
    rows: [["美元", "57.18%", "56.70%"], ["欧元", "20.04%", "20.60%"], ["日元", "5.43%", "4.96%"], ["人民币", "1.98%", "2.11%"]],
    bars: true,
    reading: "2026 年二季度，美元占 56.70%，人民币占 2.11%。这组数字衡量官方储备由哪些货币构成。",
    sources: [["IMF · COFER 2026 年二季度数据简报（9 月 30 日发布）", "https://data.imf.org/en/news/imf%20data%20brief%20september%2030"]]
  },
  {
    label: "数字人民币交易",
    title: "数字人民币累计交易规模",
    scope: "前两行统计各时点的试点地区，第三行统计已开展数字人民币业务的地区。累计值包含不同场景和报告覆盖范围，能用来观察公开披露的规模，不能直接算作同口径消费增速。",
    headers: ["统计截至", "累计交易笔数", "累计金额（人民币）"],
    rows: [["2024 年 12 月", "25.6 亿笔", "9.4 万亿元"], ["2025 年 12 月", "35.7 亿笔", "19.5 万亿元"], ["2026 年 9 月", "43 亿笔", "约 31 万亿元"]],
    sources: [
      ["中国人民银行 · 普惠金融指标分析报告", "https://www.pbc.gov.cn/xindaishichangsi/5443861/5443865/5443892/5957f8d15a824e9e88d01710873482d3/2025110711361912922.pdf#page=8"],
      ["中国人民银行 · 中国金融稳定报告（2026）", "https://image.cls.cn/admin/20261127/pdf/fpFtoUeNRSbp/%E4%B8%AD%E5%9B%BD%E4%BA%BA%E6%B0%91%E9%93%B6%E8%A1%8C%E5%8F%91%E5%B8%83%E3%80%8A%E4%B8%AD%E5%9B%BD%E9%87%91%E8%9E%8D%E7%A8%B3%E5%AE%9A%E6%8A%A5%E5%91%8A%EF%BC%882026%EF%BC%89%E3%80%8B.pdf#page=90"],
      ["2026 金融街论坛披露 · 北京市人民政府", "https://www.beijing.gov.cn/fuwu/lqfw/gggs/202610/t20261023_4916711.html"]
    ]
  },
  {
    label: "快速支付笔数",
    title: "纳入 BIS 统计的快速支付笔数",
    scope: "单位为笔／人／年，分母为全体居民。各国报送的系统范围各异。中国这一序列对应网上支付跨行清算系统（IBPS）的处理量。支付宝、微信等钱包的全部扫码次数需另查相应统计。",
    headers: ["国家", "2020 年", "2024 年"],
    rows: [["中国", "11.1", "11.8"], ["巴西", "0.8", "298.4"], ["印度", "16.1", "126.5"], ["澳大利亚", "22.2", "60.8"], ["瑞典", "60.2", "95.2"]],
    reading: "这一指标把报送的交易笔数除以全体居民人数。前面的居民数字支付调查则以 15 岁及以上人口为分母，反映用过数字支付的人口比例。",
    sources: [
      ["BIS · 快速支付人均笔数", "https://data.bis.org/topics/CPMI_CT/tables-and-dashboards/BIS%2CCPMI_CT6E_M7%2C1.0"],
      ["BIS · 中国系统清单与业务量", "https://data.bis.org/topics/CPMI_FMI/tables-and-dashboards/BIS%2CCPMI_T8%2C1.0?dimensions=REP_CTY%3ACN"],
      ["中国人民银行 · 2024 年支付体系运行情况", "https://www.pbc.gov.cn/en/3688247/3688978/3709143/2025080817520765198/2025040114593718714.pdf#page=5"]
    ]
  }
];

const dataControls = document.querySelector("#data-controls");
const dataPanel = document.querySelector("#data-panel");
dataControls.innerHTML = benchmarks.map((datum, index) =>
  '<button type="button" data-index="' + index + '" aria-pressed="false">' + escapeHtml(datum.label) + '</button>'
).join("");

function dataCardMarkup(datum, id) {
  const rows = datum.rows.map(([label, ...values]) => '<tr><th scope="row">' + escapeHtml(label) + '</th>' +
    values.map((value, column) => '<td>' + (datum.bars && column === values.length - 1
      ? '<span class="data-bar" style="--bar:' + Number.parseFloat(value) + '%" aria-hidden="true"></span>'
      : "") + '<span>' + escapeHtml(value) + '</span></td>').join("") + '</tr>').join("");
  return '<div class="data-card"><h5 id="' + id + '-title">' + escapeHtml(datum.title) +
    '</h5><p id="' + id + '-scope">' + escapeHtml(datum.scope) + '</p><table aria-labelledby="' + id +
    '-title" aria-describedby="' + id + '-scope">' +
    '<thead><tr>' + datum.headers.map(header => '<th scope="col">' + escapeHtml(header) + '</th>').join("") +
    '</tr></thead><tbody>' + rows + '</tbody></table>' +
    (datum.reading ? '<p class="data-reading">' + escapeHtml(datum.reading) + '</p>' : '') +
    '<ul class="data-sources">' +
    datum.sources.map(([label, url]) => '<li>' + sourceLink({ source: label, url }, "index-source") + '</li>').join("") +
    '</ul></div>';
}

function selectBenchmark(index) {
  dataControls.querySelectorAll("button").forEach((button, position) =>
    button.setAttribute("aria-pressed", String(index === position))
  );
  dataPanel.innerHTML = dataCardMarkup(benchmarks[index], "measure");
}

dataControls.addEventListener("click", event => {
  const button = event.target.closest("[data-index]");
  if (button) selectBenchmark(Number(button.dataset.index));
});
selectBenchmark(0);
