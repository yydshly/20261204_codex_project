"use strict";

const originStage = {
  id: "origins", name: "铸币以前", span: "约公元前 7500 年起",
  lead: "铸币出现以前，人们已经用泥板记口粮、用大麦给土地计价、用借约写下欠多少白银。",
  bridge: "一手交谷物、一手交东西容易想象，所以「以物易物」常被当作钱的起点。直接换物确实存在，口头交易却很少留下记录。早期泥板能证实人们已在记配给、价款和借款，各地最早怎样交易还得分别看证据。",
  lenses: ["物品数量、铭文与见证", "谷物、海贝、称量金银", "当面交付，也能把债写下来"],
  pressure: "口粮要分给不同的人，借款可能要等下次收获才还。交割过去以后，还需要有办法核对谁领了多少、谁欠了多少。",
  response: "乌鲁克用泥板记下口粮配给，卡内什的借贷双方把白银债务和还款日期写进借约。西周一些交易铭文则用「朋」记录价款。",
  daily: "口粮、债务和价款有了可回查的记录。卡内什一份借约允许债务人等到下次收获再还一部分。早期实物和文书只留下个别场景，钱的起点难以据此定在某一个地方。",
  trust: "西周裘卫盉写的是用玉璋换地，却用「朋」给玉璋计价。钱已有一种可以从交付实物里分出来的用途：让不同东西的价值有共同的说法。",
  evidence: ["uruk-ration-tablet", "kanesh-silver-loan", "cowrie-land"],
  sources: [{ source: "卡罗琳·汉弗莱 · 易货的人类学研究", url: "https://www.jstor.org/stable/2802221" }],
  heading: "商周与古埃及，人们怎样交付实物？",
  pair: ["cowrie-land", "egypt-grain-wages"],
  insight: "商周铭文记载赏赐海贝，也有以「朋」给物品计价的记录。埃及纸草卷则记下了工匠追讨拖欠的谷物配给。两组材料分别展示了怎样记价和怎样给付。",
  topics: [{ id: "origins-evidence", name: "怎样判断古物是不是钱" }]
};

const eras = [
  {
    id: "era-1", name: "铸币出现", span: "约公元前 8 世纪至公元前 1 年",
    lead: "钱币有了形制、重量和面额。不同地区先各自铸造，秦、汉等政权进一步统一铸钱规则。",
    bridge: "记账可以约定价款。遇到不熟悉的买家和卖家，重量、形制和印记能让双方更快认出交到手里的是什么。",
    lenses: ["币式、重量与铸造者", "金版、银币、铜钱", "不同币制的市场之间仍须换算"],
    pressure: "不同地区原有各自的币式、重量和用钱习惯。跨地区收付时，人们要识别手里的钱，知道它在当地该怎么算。",
    response: "秦统一六国后把秦国原有的半两钱推广到全国。约同一时期，罗马发行银质第纳里乌斯，用币面符号标明它与铜币的换算关系。",
    daily: "秦人跨地区买卖有了共同的币式。罗马收款人见到早期第纳里乌斯上的 X，就能按十枚阿斯铜币计价。",
    trust: "罗马银币上的 X 把换算规则刻在了币面。秦半两也写着规定的重量，但国博藏品说明指出，流通中有些钱达不到这个重量。钱币的文字与实物都是判断它能否收下的线索。",
    evidence: ["guanzhuang-mint", "qin-banliang", "roman-denarius", "han-wuzhu"],
    sources: [{ source: "国家博物馆 · 半两铜钱与实际重量", url: "https://www.chnmuseum.cn/zp/zpml/hb/202209/t20220906_257267.shtml" }],
    heading: "公元前 3 世纪末，一枚钱怎样让人认得？", pair: ["qin-banliang", "roman-denarius"],
    insight: "秦在公元前 221 年推广半两钱，罗马约在十年后发行早期第纳里乌斯银币。秦例关注通行币式，罗马例显示银币和铜币怎样换算。"
  },
  {
    id: "era-2", name: "铸币与流通", span: "1—999 年",
    lead: "铜钱可以带去别处花，样式也传到了日本。路远时，唐代商人还可以在一地交钱，到另一地凭据取款。",
    bridge: "统一币式让铜钱更容易认。路途一长，搬运和验收仍费工，于是有人把交钱和取钱分在两地办。",
    lenses: ["样钱、成色与兑付凭据", "铜钱、银饼、金币", "铜钱样式跨海，凭据跨城"],
    pressure: "铜钱有了规格，长途经商仍嫌笨重。同一大时期，日本朝廷在建设律令国家时，也需要自己的铸币制度。",
    response: "唐中后期商人在京交钱，借助各地驻京办事机构等开具的凭据异地支取，这种做法称为飞钱。日本朝廷借鉴唐币形制，铸行和同开珎。",
    daily: "唐商人走远路可以少带铜钱。日本朝廷曾用钱支付平城宫工程费用，米和布仍继续承担计价或支付的用途。",
    trust: "隋朝关卡用样钱验币，唐代飞钱则要在另一地核对凭据。一处是认币式，一处是认开凭据的机构能否按约给钱。",
    evidence: ["sui-sample", "kaiyuan", "flying-money", "wado-kaichin"],
    heading: "一枚钱能走多远？", pair: ["kaiyuan", "wado-kaichin"],
    insight: "621 年唐朝发行开元通宝。87 年后，日本仿照它铸造和同开珎。跨海传播的是方孔圆钱的形制，发行权掌握在当地政府手中。"
  },
  {
    id: "era-3", name: "纸币与汇兑", span: "1000—1499 年",
    lead: "有的纸钞可以直接拿去买东西，有的汇票写明到哪家商号取款。同一时期，金属钱仍在使用。",
    bridge: "飞钱让商人少搬铜钱。纸上写了面额或付款约定以后，人们又要判断哪张纸能直接付账，哪张只能找指定的人兑付。",
    lenses: ["发行量、能否兑付与缴税", "纸钞、汇票与金属币", "按发行区域或商号网络流通"],
    pressure: "北宋四川用笨重的铁钱付大额货款，搬运不便。欧洲远程贸易中的商人也要解决钱在一地、货款在另一地到期的问题。",
    response: "四川商人先开具可兑换的交子。部分发行者无力兑付后，益州知州薛田等人建议由官府接管，朝廷设交子务。欧洲商号则把付款约定写进汇票，让异地商号按约付款。",
    daily: "大额付款有了便于携带的纸凭据，小额买卖仍可用铁钱。到明代，宝钞的贬值则让人们面对票面写着一千文、市场购买力却已下降的情况。",
    trust: "南宋部分地方只收现钱缴税，朱熹因此质疑民间为何肯收会子。战争支出扩大，发出的钞票超过人们愿意持有的数量时，商家就可能折价收钞。南宋后期与元末都有军费压力。明宝钞贬值也涉及兑付安排和银钱并行，研究者对各因素的分量有不同判断。",
    evidence: ["jiaozi", "jin-jiaochao", "song-huizi", "ming-note", "bruges-bill"],
    sources: [
      { source: "高聪明 · 官府为何接手交子", url: "https://www.nopss.gov.cn/n1/2024/0122/c219544-40163918.html" },
      { source: "《群书会元截江网》所录朱熹论会子", url: "https://www.shidianguji.com/book/JDLS0044/chapter/1lqkwkvayfu3q" },
      { source: "关汉晖等 · 元代纸币、军费与发行", url: "https://ir.pku.edu.cn/handle/20.500.11897/694374" },
      { source: "Von Glahn · 南宋军费与纸钞贬值", url: "https://www.cambridge.org/core/books/abs/rise-and-demise-of-paper-money-in-imperial-china/emergence-of-a-paper-currency-monetary-standard/6B3434E215A2C7BB1813016D62890044" },
      { source: "《宋明纸币》· 金属货币竞争的解释", url: "https://doi.org/10.1016/0164-0704(95)80101-4" }
    ],
    heading: "14 世纪末，一张纸怎样付账？", pair: ["ming-note", "bruges-bill"],
    insight: "1375 年开印的明代宝钞是有面额的纸币。1399 年布鲁日的汇票是一笔由指定商号在巴塞罗那兑付的款项。要看一张纸怎样被接受，可以先问谁印的、谁付款。"
  },
  {
    id: "era-4", name: "白银与远洋贸易", span: "1500—1799 年",
    lead: "在中国，付大额款常用称过重量的白银，日常小额买卖多用铜钱。手里只有一种钱时，可以找钱庄兑换。",
    bridge: "纸钞虽轻，没人肯按票面收时，人们会改拿银钱。货走得更远以后，称银验币、跨城付款和银行对账都变得更重要。",
    lenses: ["银的成色、银行兑付与政府偿债", "银锭、银币、铜钱和银行票据", "白银跨洋，商人也能划账"],
    pressure: "明代各地分头征收的赋税和差役项目繁多。17 世纪初的阿姆斯特丹则要面对来自多地、成色各异的钱币，商人大额结账时很难按一致的价值折算。",
    response: "明朝在各地试行的基础上逐步推行一条鞭法，合并多项赋役，其中许多折银征收。阿姆斯特丹市设汇兑银行，接受不同铸币存入，让大额汇票可以通过划账结算。",
    daily: "农户有时要先卖货换银才能交税，清代日常小额交易仍常用铜钱。在阿姆斯特丹，商人能通过银行账户结清货款。",
    trust: "瑞典曾有人主动拿重铜币换便携纸钞。兑付吃紧时，银行又面临大额取现要求。伦敦金匠银行家则一面留金银应付提款，一面给借款人开出新票。平时能结净额，集中兑现就考验手里的金银。",
    evidence: ["single-whip", "qing-silver-cash", "bank-of-amsterdam", "bank-of-england"],
    sources: [
      { source: "瑞典央行 · 斯德哥尔摩银行档案史", url: "https://www.riksbank.se/globalassets/media/riksbanken-350-ar/tidslinjen/stockholm-banco/24-45-stockholms-banco_eng.pdf#page=8" },
      { source: "英格兰银行 · 伦敦金匠怎样开票、放贷与对账", url: "https://www.bankofengland.co.uk/speech/2024/may/andrew-bailey-lecture-london-school-of-economics-charles-goodhart" },
      { source: "英格兰银行档案 · 建行贷款的偿债保障", url: "https://www.bankofengland.co.uk/freedom-of-information/2015/28-august-2015-2" }
    ],
    heading: "中国的银子从哪里来？", pair: ["single-whip", "manila-silver"],
    insight: "明代赋役折银后，更多农户需要用银缴税。同一时期，美洲开采的白银经马尼拉换取中国丝瓷。国内税制与跨洋贸易让白银扮演了两种角色。"
  },
  {
    id: "era-5", name: "钱庄、银行与法币", span: "1800—1949 年",
    lead: "银锭和银元曾在同一市面收付，商人还能拿汇票去异地领银。纸钞进入更多日常交易，战时有些地方又另发了只在本地使用的纸票。",
    bridge: "金银可以寄存，账簿可以划账。银行和票号继续扩展收付范围，到了挤兑或白银外流时，人们又要问纸钞和存款靠什么兑现。",
    lenses: ["银行兑付、法定收付与存款保险", "银两、银元、汇票和纸钞", "跨城通汇、跨行托收"],
    pressure: "清代商人远行付货款，搬运白银不便，纸票又可能被伪造。美国支票跨地区托收时，常要经过多家代理银行，还可能被扣费。",
    response: "晋商票号用分号兑付，通过密押验明金额和日期。美国联储把会员银行的跨区支票纳入集中托收。1929 年后，银行倒闭和通缩冲击多国。英国暂停兑金，美国先改变黄金收兑规则，再实行存款保险。中国当时用银本位，国际银价上涨及白银外流是 1935 年改用法币的背景之一。",
    daily: "客商可在异地分号凭票领银，上海商户也可用钱庄庄票按约定日期收付货款。银行和邮局的储蓄业务给居民多了一种存放零钱的途径。",
    trust: "金圆券的票面仍有法定金额，但米价继续飞涨，拿到钱的人要看它还能买什么。美国银行危机后，存款保险则给合格存款增加了一层制度保障。",
    evidence: ["rishengchang", "us-check-clearing", "shanghai-zhuangpiao", "postal-savings-jinan", "great-depression", "sterling-leaves-gold", "us-gold-exchange", "us-deposit-insurance", "fabi", "gold-yuan"],
    sources: [{ source: "美联储 · 支票托收的历史", url: "https://www.federalreservehistory.org/essays/check-payments" },
      { source: "Lai 与 Gau · 大萧条与中国银本位", url: "https://doi.org/10.1111/1467-8446.t01-1-00048" }],
    heading: "同在 1916 年，收到纸票后去哪儿收钱？", pair: ["shanghai-zhuangpiao", "us-check-clearing"],
    insight: "上海史料记载商户持钱庄签发的庄票兑款。美国同期文件记载，合格银行支票可由联储银行集中托收。这两个例子分别让我们看到柜台前的收款和银行后台的清算。",
    showComparison: true,
    topics: [
      { id: "paper-small-change", name: "银钱不够时，纸票能补上吗", after: "us-fractional-currency" },
      { id: "silver-by-count", name: "白银怎样从过秤到按枚收付", after: "guangdong-silver-dollar" },
      { id: "banking", name: "钱庄、票号与银行", after: "shanghai-zhuangpiao" },
      { id: "wartime-currency", name: "战时，手里的钱在哪里还能用", after: "philippine-guerrilla-notes" }
    ]
  },
  {
    id: "era-6", name: "从纸钞到数字货币", span: "1950 年至今",
    lead: "当代的钱要分两层看。先看纸钞和银行存款凭什么收付，再看银行卡、扫码和钱包怎样发出付款指令。",
    bridge: "英美早已陆续改变公众的兑金规则，中国也在 1935 年改用法币。战后到 1970 年代，又轮到以美元联系黄金的国际汇率安排退出。",
    lenses: ["法定收付、银行偿付与清算", "现钞、存款与数字钱包", "跨行即时到账，也能跨境收付"],
    pressure: "战后多国用美元联系汇率，美国承诺向外国官方持有者按官价兑金。海外美元债权累积，这项承诺越来越难维持。与此同时，货款和工资早已可记入银行账户，跨行时还需要可靠地结账。",
    response: "1971 年美国暂停官方兑金，1973 年主要货币陆续转向浮动汇率。现代法定货币凭法律和发行、结算规则通行。银行发放贷款能增加存款，跨行付款由机构结算，后来才有银联、扫码和印度 UPI 等新入口。",
    daily: "工资进账户、刷卡或扫码后，很多时候变动的是银行存款。纸钞仍能当面交付，数字人民币钱包则有自己的规则。用手机时，先看扣的和收到的各是什么。",
    trust: "美国已开户家庭的调查中，介意用机器办业务、不能和人说话的受访者，从 1999 年的 53% 降到 2006 年的 42%。2006 年仍有 52% 担忧电子银行保护不了个人财务信息。",
    evidence: ["gold-window", "pboc-central-bank", "us-electronic-banking", "unionpay", "m-pesa", "qr-payments", "india-upi", "digital-yuan-pilot"],
    essentials: [["event-gold-window", "1971 年，美元停止官方兑金"], ["bank-money", "100 元贷款怎样变成存款"], ["digital-money", "同用手机，付的是什么钱"]],
    sources: [
      { source: "人民银行 · 条码支付规范解读", url: "https://xian.pbc.gov.cn/xian/129483/132892/3567292/2018062714332521243.pdf#page=1" },
      { source: "美国国务院历史办公室 · 1971—1973 年汇率制度变化", url: "https://history.state.gov/milestones/1969-1976/nixon-shock" },
      { source: "英格兰银行 · 存款怎样产生", url: "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy" },
      { source: "印度央行 · 支付体系报告", url: "https://rbi.org.in/Scripts/PublicationsView.aspx?id=22459" }
    ],
    heading: "2016—2018 年，手机怎样接上银行账户？", pair: ["qr-payments", "india-upi"],
    insight: "印度 2016 年上线的 UPI 提供即时跨行支付。中国 2018 年生效的规范说明如何用条码发起付款。对店主来说，扫什么码和钱怎样转到账户是两个环节。",
    showComparison: true,
    periods: [
      { id: "postwar-money", from: 1950, span: "1950—1970 年", name: "纸钞换版与购粮票证", lead: "东北改用人民币。一万旧元换一新元，之后第三套按同面额接续发行。买定量粮食时还要带上供应凭证。" },
      { id: "post-gold-convertibility", from: 1971, span: "1971—1983 年", name: "美元停兑黄金，电子现金开始探索", lead: "失去的是外国官方按官价用美元换黄金的安排。到 1973 年，主要货币转向浮动汇率。银行账户早已存在，如何让账户或凭证在电子系统里付款，是另一条变化。" },
      { id: "bank-accounts", from: 1984, span: "1984—2002 年", name: "纸钞换版与账户联网", lead: "第四套、第五套陆续发行。工资能直接进账户，既可以用机器取现，也可以在受理的商户直接刷卡。" },
      { id: "mobile-networks", from: 2003, span: "2003—2019 年", name: "平台与手机支付", lead: "网购时可以先把钱交给支付平台。后来只用手机，也能付款或汇款。" },
      { id: "digital-present", from: 2020, span: "2020 年至今", name: "即时支付、现金与数字货币", lead: "手机可以转账、收付数字货币。数字付款遇到障碍时，有些场所仍可收现金。" }
    ],
    topics: [
      { id: "purchasing-power", name: "同一份钱能买多少米", after: "renminbi-redenomination" },
      { id: "bank-money", name: "100 元贷款演示", after: "pboc-central-bank" },
      { id: "card-payments", name: "银行卡怎样走到商店柜台", after: "great-wall-card" },
      { id: "banking-life", name: "工资怎样走进银行账户", after: "unionpay" },
      { id: "renminbi-series", name: "五套人民币怎样接续发行", after: "third-rmb-withdrawal" },
      { id: "platform-payment", name: "一笔网购款怎样到商家", after: "alipay-escrow" },
      { id: "crypto-origins", name: "加密货币是怎么来的", after: "bitcoin" },
      { id: "payment-flow", name: "一笔异地款怎样到手", after: "pix" },
      { id: "cross-border-flow", name: "跨境汇 200 美元", after: "usdc-depeg" },
      { id: "cash-and-digital", name: "数字支付普及后，现金怎么继续用", after: "china-cash-services" },
      { id: "digital-money", name: "数字货币的四种形式" },
      { id: "money-data", name: "数字支付与真实数据" }
    ]
  }
];

const iconPaths = {
  route: '<circle cx="5" cy="17" r="2"/><circle cx="19" cy="7" r="2"/><path d="M7 17h7a3 3 0 0 0 0-6h-4a2 2 0 0 1 0-4h7"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
  external: '<path d="M14 4h6v6m0-6-9 9m-1-8H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>'
};

function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + iconPaths[name] + '</svg>';
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
document.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });

const regions = [
  { key: "china", title: "中国", events: window.MONEY_CHINA },
  { key: "world", title: "海外", events: window.MONEY_WORLD }
];
const stages = [originStage, ...eras];
const sourceRows = regions.flatMap(region => region.events.map(event => ({
  event, region, stage: event.origin ? originStage : eras[event.era]
}))).sort((a, b) => a.event.sortYear - b.event.sortYear);
const rowsById = new Map(sourceRows.map(row => [row.event.id, row]));
const exhibits = window.MONEY_EXHIBITS;
const exhibitsByEvent = Map.groupBy(
  Object.entries(exhibits).filter(([, exhibit]) => exhibit.kind === "real"),
  ([id, exhibit]) => exhibit.event || id
);
const exchanges = window.MONEY_EXCHANGES;
const exchangesByEvent = new Map(exchanges.map(exchange => [exchange.after, exchange]));
const moneyLandscapes = {
  ...window.MONEY_LANDSCAPE_EARLY,
  ...window.MONEY_LANDSCAPE_MEDIEVAL,
  ...window.MONEY_LANDSCAPE_LATE,
  ...window.MONEY_LANDSCAPE_MODERN
};
const moneyDiagrams = {
  ...window.MONEY_DIAGRAM_EARLY,
  ...window.MONEY_DIAGRAM_MIDDLE,
  ...window.MONEY_DIAGRAM_RECENT
};
const moneyScenes = window.MONEY_SCENES;
const landscapeTopics = new Map(stages.flatMap(stage => stage.topics || [])
  .concat(exchanges).map(topic => ["#" + topic.id, topic.name]));
const nav = document.querySelector("#era-nav");
const chapters = document.querySelector("#chapters");
const stageJump = document.querySelector("#stage-jump");

function eventHref(row) {
  return "#event-" + row.event.id;
}

function sourceLink(event, className) {
  return '<a class="' + className + '" href="' + escapeHtml(event.url) +
    '" target="_blank" rel="noopener noreferrer">' + escapeHtml(event.source.trimEnd()) +
    '<span class="source-link-tail" aria-hidden="true">&#8288;' + icon("external") + '</span></a>';
}

function exhibitCredit(exhibit) {
  const license = exhibit.license
    ? ' · <a href="' + escapeHtml(exhibit.license) + '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(exhibit.licenseLabel) + '</a>'
    : "";
  return escapeHtml(exhibit.credit) + license +
    ' · <a href="' + escapeHtml(exhibit.url) + '" target="_blank" rel="noopener noreferrer">图像来源</a>';
}

function exhibitImage(exhibit, alt = exhibit.alt) {
  return '<img src="assets/exhibits/' + escapeHtml(exhibit.file) + '" alt="' + escapeHtml(alt) +
    '" loading="lazy" decoding="async">';
}

function exhibitMarkup(exhibit) {
  return '<details class="exhibit" open><summary>看实物 · ' + escapeHtml(exhibit.caption) + '</summary>' +
    '<figure><a href="' + escapeHtml(exhibit.url) + '" target="_blank" rel="noopener noreferrer">' +
    exhibitImage(exhibit) + '</a><figcaption>' + exhibitCredit(exhibit) + '</figcaption></figure></details>';
}

function eventMarkup({ event, region }) {
  const sentenceEnd = event.body.indexOf("。");
  const summary = sentenceEnd < 0 ? event.body : event.body.slice(0, sentenceEnd + 1);
  const remainder = event.body.slice(summary.length).trim();
  const gallery = exhibitsByEvent.get(event.id) || [];
  const cover = gallery[0]?.[1];
  const preview = cover
    ? '<button type="button" class="event-exhibit-preview" aria-label="查看实物 · ' + escapeHtml(cover.caption) +
      '" aria-controls="event-details-' + event.id + '">' + exhibitImage(cover, "") +
      '<span aria-hidden="true">实物</span></button>'
    : "";
  return '<li class="timeline-entry event" id="event-' + escapeHtml(event.id) + '" tabindex="-1">' +
    '<div class="timeline-entry-date">' + escapeHtml(event.date) + '</div><div class="timeline-entry-main">' +
    '<div class="timeline-entry-intro' + (cover ? ' has-exhibit' : '') + '"><div class="timeline-entry-text">' +
    '<div class="timeline-entry-meta"><span class="region-label ' + region.key + '">' + region.title +
    '</span><span>' + escapeHtml(event.place) + '</span></div><h4>' + escapeHtml(event.title) +
    '</h4><p class="timeline-entry-summary">' + escapeHtml(summary) + '</p></div>' + preview + '</div>' +
    '<details class="event-details" id="event-details-' + event.id + '"><summary>展开正文与出处</summary>' +
    (remainder ? '<p>' + escapeHtml(remainder) + '</p>' : '') + gallery.map(([, exhibit]) => exhibitMarkup(exhibit)).join("") +
    sourceLink(event, "source-link") + '</details></div></li>';
}

function comparisonMarkup(stage) {
  const pair = stage.pair.map(id => rowsById.get(id));
  return '<details class="comparison"' + (stage.showComparison ? " open" : "") +
    '><summary>中外对读 <strong>' + stage.heading +
    '</strong></summary><div class="comparison-pair">' +
    pair.map(row => '<a href="' + eventHref(row) + '" class="comparison-case ' + row.region.key + '">' +
      '<span class="case-meta"><b>' + row.region.title + '</b><span>' + escapeHtml(row.event.date) +
      '</span></span><strong>' + escapeHtml(row.event.title) + '</strong></a>').join("") +
    '</div><p class="insight">' + stage.insight + '</p></details>';
}

function stageContext(stage) {
  const links = stage.evidence.map(id => {
    const row = rowsById.get(id);
    return '<a href="' + eventHref(row) + '">' + escapeHtml(row.event.title) + '</a>';
  });
  for (const source of stage.sources || []) links.push(sourceLink(source, "stage-source"));
  return '<section class="stage-context" id="why-' + stage.id + '" tabindex="-1" aria-labelledby="why-title-' +
    stage.id + '"><h4 id="why-title-' + stage.id + '">钱为什么这样变？</h4><dl><div><dt>遇到了什么问题</dt><dd>' +
    escapeHtml(stage.pressure) + '</dd></div><div><dt>谁想出了什么办法</dt><dd>' + escapeHtml(stage.response) +
    '</dd></div><div><dt>普通人怎么用钱</dt><dd>' + escapeHtml(stage.daily) +
    '</dd></div></dl><div class="stage-trust"><h5>当时的人怎么看钱</h5><p>' + escapeHtml(stage.trust) +
    '</p></div><div class="stage-evidence"><span>查证</span>' + links.join("") + '</div></section>';
}

function stageVisualPhoto(visual) {
  if (!visual.exhibit) return "";
  const exhibit = window.MONEY_EXHIBITS[visual.exhibit];
  const markers = visual.steps.flatMap((step, index) =>
    (step.marks || []).map(([x, y, size]) =>
      '<span class="stage-visual-spot" aria-hidden="true" data-visual-spot="' + index +
      '" style="--spot-x:' + Number(x) + '%;--spot-y:' + Number(y) + '%;--spot-size:' + Number(size) + '%"' +
      (index === 0 ? "" : " hidden") + '></span>'
    )
  ).join("");
  return '<figure class="stage-visual-figure"><div class="stage-visual-photo"><div class="stage-visual-plate" style="--photo-zoom:' +
    Number(visual.zoom || 1) + '"><img src="assets/exhibits/' + escapeHtml(exhibit.file) + '" alt="' +
    escapeHtml(exhibit.alt) + '" loading="lazy" decoding="async">' + markers + '</div></div><figcaption><strong>' +
    escapeHtml(exhibit.caption) + '</strong><span>' + exhibitCredit(exhibit) + '</span></figcaption></figure>';
}

function stageCirculation(stage) {
  const visual = window.MONEY_STAGE_VISUALS[stage.id];
  const baseId = "circulation-" + stage.id;
  const labels = stage === originStage
    ? ["谁来记录", "怎样约定", "怎样核验", "怎样交付"]
    : ["谁来发行", "怎样管理", "怎样辨真伪", "怎样流通"];
  const tabs = visual.steps.map((step, index) =>
    '<button type="button" role="tab" id="' + baseId + '-tab-' + index + '" aria-controls="' +
    baseId + '-panel-' + index + '" aria-selected="' + (index === 0) + '" tabindex="' +
    (index === 0 ? 0 : -1) + '" data-visual-tab="' + index + '"><span>' + labels[index] +
    '</span><strong>' + escapeHtml(step.label) + '</strong></button>'
  ).join("");
  const entries = window.MONEY_CIRCULATION[stage.id].map((item, index) => {
    const step = visual.steps[index];
    const events = (item.events || []).map(id => {
      const row = rowsById.get(id);
      return '<a href="' + eventHref(row) + '">' + escapeHtml(row.event.title) + '</a>';
    });
    const sources = (item.sources || []).map(source => sourceLink(source, "stage-source"));
    if (step.link) {
      const [url, label] = step.link;
      sources.push(url.startsWith("#")
        ? '<a href="' + escapeHtml(url) + '">' + escapeHtml(label) + '</a>'
        : sourceLink({ url, source: label }, "stage-source"));
    }
    const cues = step.cues.map(([label, value]) => '<li><span>' + escapeHtml(label) + '</span><strong>' +
      escapeHtml(value) + '</strong></li>').join("");
    return '<div class="stage-visual-panel" role="tabpanel" id="' + baseId + '-panel-' + index +
      '" aria-labelledby="' + baseId + '-tab-' + index + '"' + (index === 0 ? "" : " hidden") +
      '><ul class="stage-visual-cues' + (step.flow ? " is-flow" : "") + '">' + cues + '</ul><p>' + escapeHtml(item.text) +
      '</p><div class="circulation-sources">' + events.concat(sources).join("") + '</div></div>';
  });
  const summary = stage === originStage ? "记数、约定、核验与交付" : "发行、管理、防伪与流通";
  return '<div class="stage-circulation" id="' + baseId +
    '" tabindex="-1"><details class="topic-disclosure"><summary>' + summary + ' · 看图解</summary>' +
    '<section class="stage-visual" aria-labelledby="' + baseId + '-title"><h4 id="' + baseId + '-title">' +
    escapeHtml(visual.title) + '</h4><p class="stage-visual-intro">' + escapeHtml(visual.note) +
    '</p><div class="stage-visual-tabs" role="tablist" aria-labelledby="' + baseId + '-title">' +
    tabs + '</div><div class="stage-visual-content' + (visual.exhibit ? " has-exhibit" : "") +
    '">' + stageVisualPhoto(visual) + entries.join("") + '</div></section></details></div>';
}

function landscapeReferenceList(refs) {
  const links = refs.map(reference => {
    if (Array.isArray(reference)) {
      const [url, source] = reference;
      return url.startsWith("#")
        ? '<a href="' + escapeHtml(url) + '">' + escapeHtml(source) + '</a>'
        : sourceLink({ url, source }, "stage-source");
    }
    if (reference.startsWith("#")) {
      return '<a href="' + escapeHtml(reference) + '">' + escapeHtml(landscapeTopics.get(reference)) + '</a>';
    }
    const row = rowsById.get(reference);
    return '<a href="' + eventHref(row) + '">' + escapeHtml(row.event.title) + '</a>';
  });
  return '<ul class="circulation-sources">' + links.map(link => '<li>' + link + '</li>').join("") + '</ul>';
}

function landscapeReferences(refs, caption) {
  return '<details class="landscape-sources"><summary aria-label="看依据 · ' + escapeHtml(caption) +
    '">看依据<span>（' + refs.length + '）</span></summary>' + landscapeReferenceList(refs) + '</details>';
}

function diagramPhotos(token) {
  const photos = (token.exhibits || [token.exhibit]).map(id => exhibits[id]);
  return photos.every(exhibit => exhibit?.kind === "real") ? photos : [];
}

function diagramToken(token) {
  const photos = diagramPhotos(token);
  const catalog = token.catalog && rowsById.get(token.exhibit)?.event;
  const photoLinks = photos.map(exhibit =>
    '<a class="diagram-token-visual" href="' + escapeHtml(exhibit.url) + '" title="' +
      escapeHtml(exhibit.caption) + ' · 打开实物出处" target="_blank" rel="noopener noreferrer">' +
      '<span class="diagram-photo-placeholder" aria-hidden="true">看实物</span>' + exhibitImage(exhibit) + '</a>'
  ).join("");
  const drawing = '<span class="diagram-token-visual" aria-hidden="true"><svg class="money-form" viewBox="0 0 96 64" focusable="false">' +
    window.MONEY_SHAPES[token.shape] + '</svg></span>';
  const visual = photos.length > 1 ? '<div class="diagram-photo-pair">' + photoLinks + '</div>' : photoLinks || drawing;
  return '<li class="diagram-token' + (photos.length ? ' has-photo' : '') + '" data-kind="' + escapeHtml(token.kind) +
    '"' + (token.shape ? ' data-shape="' + escapeHtml(token.shape) + '"' : '') + '>' + visual +
    '<span class="diagram-token-label">' + escapeHtml(token.label) + '</span><small>' + (photos.length ? '实物' : '示意') +
    (!photos.length && catalog ? ' · <a href="' + escapeHtml(catalog.url) +
      '" target="_blank" rel="noopener noreferrer">看藏品</a>' : '') + '</small></li>';
}

function diagramLane(lane, stageId) {
  const id = 'diagram-' + stageId + '-' + lane.id;
  const credits = lane.tokens.flatMap(diagramPhotos)
    .map(exhibit => '<li>' + escapeHtml(exhibit.caption) + ' · ' + exhibitCredit(exhibit) + '</li>').join("");
  return '<section class="diagram-lane" aria-labelledby="' + id + '"><h5 id="' + id + '">' +
    escapeHtml(lane.title) + '</h5><div class="diagram-path"><div class="diagram-objects">' +
    '<ul class="diagram-tokens" aria-label="所用货币和工具">' + lane.tokens.map(diagramToken).join("") + '</ul></div>' +
    '<div class="diagram-step"><span>怎么用</span><p>' + escapeHtml(lane.use) + '</p></div>' +
    '<div class="diagram-step diagram-turn"><span>为什么变</span><p>' + escapeHtml(lane.cause) + '</p>' +
    '<span>改了什么</span><p>' + escapeHtml(lane.change) + '</p></div>' +
    '<div class="diagram-step diagram-result"><span>普通人怎样用</span><p>' + escapeHtml(lane.result) + '</p></div></div>' +
    '<details class="diagram-evidence"><summary>中外对照与出处</summary><dl class="diagram-comparison">' +
    '<div><dt>中国</dt><dd>' + escapeHtml(lane.comparison.china) + '</dd></div>' +
    '<div><dt>其他地区</dt><dd>' + escapeHtml(lane.comparison.world) + '</dd></div></dl>' +
    '<div class="diagram-citations"><strong>查阅出处</strong>' + landscapeReferenceList(lane.refs) +
    (credits ? '<strong>实物图注与授权</strong><ul class="circulation-sources">' + credits + '</ul>' : '') +
    '</div></details></section>';
}

function landscapeMarkup(stage) {
  const landscape = moneyLandscapes[stage.id];
  if (!landscape) return "";
  const diagram = moneyDiagrams[stage.id];
  const id = "landscape-" + stage.id;
  const sceneLink = moneyScenes[stage.id] ? '<a href="#scene-' + stage.id + '">看用钱场景</a>' : "";
  const forms = landscape.rows.map(row =>
    '<li class="landscape-form"><div class="landscape-form-name"><h5>' + escapeHtml(row.form) +
    '</h5><p>' + escapeHtml(row.examples) + '</p></div><div class="landscape-use"><span>怎样用</span><p>' +
    escapeHtml(row.use) + '</p></div><div class="landscape-effect"><span>效果与限制</span><p>' +
    escapeHtml(row.tradeoff) + '</p></div>' + landscapeReferences(row.refs, row.form) + '</li>'
  ).join("");
  const changes = landscape.changes.map(item =>
    '<li class="landscape-change"><p class="landscape-date">' + escapeHtml(item.date) +
    '</p><h5>' + escapeHtml(item.change) + '</h5><div class="landscape-result"><p>' +
    escapeHtml(item.effect) + '</p></div>' + landscapeReferences(item.refs, item.change) + '</li>'
  ).join("");
  return '<section class="money-landscape" id="' + id + '" tabindex="-1" aria-labelledby="' + id +
    '-title"><figure class="money-infographic" aria-labelledby="' + id + '-title"><header><h4 id="' + id +
    '-title">' + escapeHtml(diagram.title) + '</h4><p>' + escapeHtml(diagram.lead) + '</p></header>' +
    '<div class="diagram-column-head" aria-hidden="true"><span>当时用什么</span><span>怎么用</span>' +
    '<span>为什么变 · 怎么变</span><span>普通人怎样用</span></div>' +
    diagram.lanes.map(lane => diagramLane(lane, stage.id)).join("") +
    '<figcaption class="landscape-shortcuts">' + sceneLink + '<a href="#' + id + '-forms">看全部形态</a><a href="#' + id +
    '-changes">看变革与结果</a><a href="#circulation-' + stage.id + '">看发行、防伪与流通图解</a></figcaption></figure>' +
    '<div class="landscape-full" id="' + id + '-forms" tabindex="-1"><details class="topic-disclosure">' +
    '<summary>完整资料 · 货币形态、变革与结果</summary><p class="landscape-insight">' + escapeHtml(landscape.insight) + '</p>' +
    '<div class="landscape-form-head" aria-hidden="true"><span>形态与例子</span><span>怎样用</span><span>效果与限制</span></div>' +
    '<ul class="landscape-forms" aria-label="本期的货币形态和工具">' + forms + '</ul>' +
    '<h5 class="landscape-change-title" id="' + id + '-changes" tabindex="-1">哪些变化改变了用钱方式？</h5><ol class="landscape-changes">' +
    changes + '</ol></details></div></section>';
}

function sceneLink([target, label]) {
  if (target.startsWith("https://")) return sourceLink({ url: target, source: label }, "history-scene-source");
  return '<a href="#' + escapeHtml(target) + '">' + escapeHtml(label) + '</a>';
}

function sceneComparisonMarkup(comparison) {
  if (!comparison) return "";
  const cases = comparison.map(({ place, text, links }) =>
    '<div><dt>' + escapeHtml(place) + '</dt><dd><p>' + escapeHtml(text) + '</p>' +
    '<div class="history-scene-links">' + links.map(sceneLink).join("") + '</div></dd></div>').join("");
  return '<details class="history-scene-compare"><summary>中外对照与出处</summary><dl>' +
    cases + '</dl></details>';
}

function sceneMarkup(stage) {
  const scene = moneyScenes[stage.id];
  if (!scene) return "";
  const id = "scene-" + stage.id;
  const path = "assets/scenes/" + escapeHtml(scene.file);
  const steps = scene.steps.map(([action, text]) =>
    '<li><strong>' + escapeHtml(action) + '</strong><p>' + escapeHtml(text) + '</p></li>').join("");
  const refs = scene.refs ? '<div class="history-scene-links">' + scene.refs.map(sceneLink).join("") + '</div>' : "";
  const artifacts = scene.artifacts ? '<div class="history-scene-links history-scene-artifacts"><strong>实物</strong>' +
    scene.artifacts.map(sceneLink).join("") + '</div>' : "";
  return '<section class="history-scene" id="' + id + '" tabindex="-1" aria-labelledby="' + id + '-title">' +
    '<figure class="history-scene-figure">' +
    '<a class="history-scene-art" href="' + path + '" target="_blank" rel="noopener noreferrer" title="查看 AI 情景复原大图">' +
    '<img src="' + path + '" alt="' + escapeHtml(scene.alt) + '" width="1536" height="1024" loading="lazy" decoding="async"></a>' +
    '<figcaption><p class="history-scene-credit">AI 情景复原</p><h4 id="' + id + '-title">' + escapeHtml(scene.title) +
    '</h4><ol>' + steps + '</ol>' + (scene.note ? '<p class="history-scene-note">' + escapeHtml(scene.note) + '</p>' : "") +
    artifacts + refs + '</figcaption></figure>' + sceneComparisonMarkup(scene.comparison) + '</section>';
}

function topicSlots(topics) {
  return topics.map(topic => '<li class="timeline-entry timeline-topic" data-topic="' + topic.id + '"></li>').join("");
}

function periodGuide(periods) {
  if (!periods.length) return "";
  return '<nav class="period-guide" aria-label="现代篇日期跳转"><ul>' + periods.map(period =>
    '<li><a href="#' + period.id + '"><span>' + period.span + '</span><strong>' + period.name + '</strong></a></li>'
  ).join("") + '</ul></nav>';
}

function periodMarker(period) {
  return '<li class="timeline-entry timeline-period" id="' + period.id + '" tabindex="-1" aria-labelledby="title-' +
    period.id + '"><span>' + period.span + '</span><div><h4 id="title-' + period.id + '">' + period.name +
    '</h4><p>' + period.lead + '</p></div></li>';
}

const exchangeReadings = [
  {
    anchor: "reaction",
    summary: "为什么换币有时顺利，有时遇阻？",
    sourceField: "reactionSources",
    labels: [["reaction", "商家和居民怎么做"], ["reason", "为什么会这样"], ["adjustment", "后来怎么调整"]]
  },
  {
    anchor: "followup",
    summary: "对照商家收款找零、逾期兑换和旧币去向",
    sourceField: "followupSources",
    labels: [["checkout", "商家怎么收款和找零"], ["lateExchange", "错过兑换期限怎么办"], ["disposal", "收回的旧钱去了哪里"]]
  },
  {
    summary: "对照新钱怎么到手、旧钱怎样收回",
    sourceField: "sources",
    labels: [["receive", "新钱怎么到手"], ["return", "旧钱怎样收回"], ["record", "数据与期限"]]
  }
];

function exchangeCases(exchange, reading) {
  return '<div class="exchange-cases">' + exchange.cases.map(item => {
    const row = rowsById.get(item.event);
    const figure = reading.anchor ? "" : '<p class="exchange-figure">' + escapeHtml(item.figure) + '</p>';
    const facts = reading.labels.map(([key, label]) => '<div><dt>' + label + '</dt><dd>' + escapeHtml(item[key]) +
      '</dd></div>').join("");
    const sources = item[reading.sourceField];
    return '<article class="exchange-case ' + row.region.key + '"><p class="exchange-date">' + escapeHtml(item.date) +
      '</p><h5>' + escapeHtml(item.place) + '</h5>' + figure + '<dl>' + facts +
      '</dl><ul class="exchange-sources"><li><a href="' + eventHref(row) + '">回看事件</a></li>' +
      sources.map(source => '<li>' + sourceLink(source, "exchange-source") + '</li>').join("") + '</ul></article>';
  }).join("") + '</div>';
}

function exchangeMarkup(exchange) {
  if (!exchange) return "";
  const id = escapeHtml(exchange.id);
  const readings = exchangeReadings.map(reading => {
    const disclosure = '<details class="topic-disclosure"><summary>' + reading.summary + '</summary>' +
      exchangeCases(exchange, reading) + '</details>';
    if (!reading.anchor) return disclosure;
    return '<div class="exchange-subsection exchange-' + reading.anchor + '" id="' + id + '-' + reading.anchor +
      '" tabindex="-1">' + disclosure + '</div>';
  }).join("");
  return '<li class="timeline-entry timeline-topic"><section class="inset-topic exchange-topic" id="' + id +
    '" tabindex="-1" aria-labelledby="' + id + '-title"><p class="exchange-date">换币实录 · ' + escapeHtml(exchange.span) +
    '</p><h4 id="' + id + '-title">' + escapeHtml(exchange.name) + '</h4><p>' + escapeHtml(exchange.lead) +
    '</p>' + readings + '</section></li>';
}

function chapterMarkup(stage) {
  const topics = stage.topics || [];
  const periods = stage.periods || [];
  let nextPeriod = 0;
  const entries = sourceRows.filter(row => row.stage === stage).map(row => {
    let marker = "";
    while (nextPeriod < periods.length && row.event.sortYear >= periods[nextPeriod].from) {
      marker += periodMarker(periods[nextPeriod]);
      nextPeriod += 1;
    }
    return marker + eventMarkup(row) + exchangeMarkup(exchangesByEvent.get(row.event.id)) +
      topicSlots(topics.filter(topic => topic.after === row.event.id));
  }).join("");
  const readingLenses = ["信任靠什么", "钱长什么样", "能走多远"].map((label, index) =>
    '<div><dt>' + label + '</dt><dd>' + escapeHtml(stage.lenses[index]) + '</dd></div>').join("");
  const essentials = stage.essentials
    ? '<nav class="stage-essentials" aria-label="当代货币关键节点">' +
      stage.essentials.map(([id, label]) => '<a href="#' + id + '">' + escapeHtml(label) + '</a>').join("") + '</nav>'
    : "";
  return '<section class="timeline-stage" id="' + stage.id + '" tabindex="-1" aria-labelledby="title-' +
    stage.id + '"><header class="timeline-stage-head"><span class="timeline-stage-date">' + stage.span +
    '</span><h3 id="title-' + stage.id + '">' + stage.name +
    '</h3><p class="timeline-stage-lead">' + escapeHtml(stage.lead) + '</p><p class="stage-bridge">' +
    escapeHtml(stage.bridge) + '</p><dl class="stage-lenses">' + readingLenses + '</dl>' + essentials + '</header>' +
    periodGuide(periods) + landscapeMarkup(stage) + sceneMarkup(stage) + stageContext(stage) + stageCirculation(stage) + comparisonMarkup(stage) +
    '<ol class="timeline-events">' + entries +
    topicSlots(topics.filter(topic => !topic.after)) + '</ol></section>';
}

function stageDestinations(stage) {
  const scene = moneyScenes[stage.id];
  return [{ id: "landscape-" + stage.id, name: "本期货币全景图" },
    ...(scene ? [{ id: "scene-" + stage.id, name: "看场景 · " + scene.title }] : []), ...(stage.periods || []),
    { id: "circulation-" + stage.id, name: "看实物和交接图解" }, ...(stage.topics || []),
    ...exchanges.filter(exchange => rowsById.get(exchange.after).stage === stage)];
}

const modernDirectory = [
  ["法币与银行存款", ["landscape-era-6", "post-gold-convertibility", "bank-money"]],
  ["现金、换版与找零", ["circulation-era-6", "postwar-money", "purchasing-power", "renminbi-series",
    "cash-and-digital", "exchange-renminbi-franc", "exchange-renminbi-australia", "exchange-renminbi-euro", "exchange-modern-notes"]],
  ["账户与支付清算", ["scene-era-6", "bank-accounts", "banking-life", "card-payments", "mobile-networks",
    "platform-payment", "payment-flow", "cross-border-flow"]],
  ["数字货币与数据", ["digital-present", "crypto-origins", "digital-money", "money-data"]]
];

function directoryLinks(items) {
  return items.map(item => '<a href="#' + item.id + '">' +
    escapeHtml(item.span ? item.span + ' · ' + item.name : item.name) + '</a>').join("");
}

function indexGroup(stage) {
  const items = stageDestinations(stage);
  const topicLinks = stage.periods
    ? modernDirectory.map(([label, ids]) => '<details class="timeline-index-category" name="modern-topics"><summary>' +
      label + '</summary>' + directoryLinks(ids.map(id => items.find(item => item.id === id))) + '</details>').join("")
    : directoryLinks(items);
  return '<div class="timeline-index-group"><a data-stage="' + stage.id + '" href="#' + stage.id +
    '"><strong>' + stage.name + '</strong><small>' + stage.span + '</small></a>' +
    (topicLinks ? '<details class="timeline-index-topics" name="timeline-directory"><summary>' + (stage.periods ? '分期与专题' : '本期专题') + '</summary>' +
      topicLinks + '</details>' : '') + '</div>';
}

nav.innerHTML = '<p class="timeline-index-title">年代目录</p>' + stages.map(indexGroup).join("");
stageJump.add(new Option("选择年代或专题", ""));
stages.forEach(stage => {
  const options = document.createElement("optgroup");
  options.label = stage.name;
  options.append(new Option(stage.name, stage.id));
  for (const item of stageDestinations(stage)) {
    options.append(new Option(item.span ? item.span + " · " + item.name : item.name, item.id));
  }
  stageJump.append(options);
});
chapters.innerHTML = stages.map(chapterMarkup).join("");
const topicContent = document.querySelector("#chapter-topics").content;
chapters.querySelectorAll("[data-topic]").forEach(slot =>
  slot.append(topicContent.getElementById(slot.dataset.topic))
);

const disclosureLabels = new Map();
for (const summary of chapters.querySelectorAll(".event-details > summary, .topic-disclosure > summary")) {
  const label = summary.textContent.trim();
  const expanded = label.replace(/^(展开|打开|查看)/, "收起");
  if (label !== expanded) disclosureLabels.set(summary.parentElement, [label, expanded]);
}

function syncDisclosure(details) {
  const labels = disclosureLabels.get(details);
  if (!labels) return;
  const summary = details.querySelector(":scope > summary");
  summary.textContent = labels[Number(details.open)];
  summary.setAttribute("aria-expanded", String(details.open));
}

disclosureLabels.forEach((_, details) => syncDisclosure(details));
chapters.addEventListener("toggle", event => syncDisclosure(event.target), true);

for (const image of chapters.querySelectorAll(".diagram-token-visual img, .event-exhibit-preview img")) {
  const showPhoto = () => image.parentElement.classList.add("photo-ready");
  if (image.complete && image.naturalWidth) showPhoto();
  else image.addEventListener("load", showPhoto, { once: true });
}

function selectStageVisualTab(button) {
  const visual = button.closest(".stage-visual");
  for (const tab of visual.querySelectorAll("[data-visual-tab]")) {
    tab.setAttribute("aria-selected", String(tab === button));
    tab.tabIndex = tab === button ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = tab !== button;
  }
  for (const spot of visual.querySelectorAll("[data-visual-spot]")) {
    spot.hidden = spot.dataset.visualSpot !== button.dataset.visualTab;
  }
}

chapters.addEventListener("click", event => {
  const preview = event.target.closest(".event-exhibit-preview");
  if (preview) {
    const details = document.getElementById(preview.getAttribute("aria-controls"));
    details.open = true;
    const exhibit = details.querySelector(".exhibit");
    exhibit.open = true;
    exhibit.querySelector("summary").focus();
  }
  const button = event.target.closest("[data-visual-tab]");
  if (button) selectStageVisualTab(button);
});

chapters.addEventListener("keydown", event => {
  const button = event.target.closest("[data-visual-tab]");
  if (!button) return;
  const tabs = Array.from(button.parentElement.querySelectorAll("[data-visual-tab]"));
  const index = tabs.indexOf(button);
  const destinations = {
    ArrowLeft: (index + tabs.length - 1) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1
  };
  if (!Object.hasOwn(destinations, event.key)) return;
  event.preventDefault();
  const next = tabs[destinations[event.key]];
  selectStageVisualTab(next);
  next.focus();
});

const stageElements = Array.from(chapters.querySelectorAll(".timeline-stage"));
const stageLinks = Array.from(nav.querySelectorAll("[data-stage]"));
let currentStage = "";
function markStage(id) {
  if (id === currentStage) return;
  currentStage = id;
  const activeLink = stageLinks.find(link => link.dataset.stage === id);
  stageLinks.forEach(link => {
    if (link === activeLink) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  stageJump.value = id;
  const sidebar = nav.closest(".timeline-sidebar");
  if (!activeLink || !sidebar.clientHeight) return;
  const topics = activeLink.nextElementSibling;
  topics.open = true;
  const bounds = sidebar.getBoundingClientRect();
  const linkBounds = activeLink.getBoundingClientRect();
  const revealBottom = Math.min(topics.getBoundingClientRect().bottom, linkBounds.top + 210);
  if (linkBounds.top < bounds.top) sidebar.scrollTop += linkBounds.top - bounds.top - 8;
  else if (revealBottom > bounds.bottom) sidebar.scrollTop += revealBottom - bounds.bottom + 8;
}

let pendingScroll = false;
function updateActiveStage() {
  if (pendingScroll) return;
  pendingScroll = true;
  requestAnimationFrame(() => {
    pendingScroll = false;
    const readingLine = Math.max(80, stageJump.closest(".timeline-jump").getBoundingClientRect().bottom + 25);
    const active = stageElements.findLast(section => section.getBoundingClientRect().top <= readingLine);
    markStage((active || stageElements[0]).id);
  });
}

function timelineTarget(hash) {
  const id = hash.slice(1).replace(/^read-(?=[1-6]$)/, "era-").replace(/^read-(?=event-)/, "");
  const target = document.getElementById(id);
  return target?.closest(".timeline-stage") && chapters.contains(target) ? target : null;
}

function visitHash() {
  const target = timelineTarget(location.hash);
  chapters.querySelector(".is-located")?.classList.remove("is-located", "target-event");
  nav.querySelector(".timeline-index-topics a[aria-current]")?.removeAttribute("aria-current");
  if (!target) return;
  for (let parent = target.parentElement; parent && parent !== chapters; parent = parent.parentElement) {
    if (parent.matches("details")) parent.open = true;
  }
  const disclosure = target.querySelector(":scope > .topic-disclosure, :scope > .timeline-entry-main > .event-details");
  if (disclosure) {
    disclosure.open = true;
    syncDisclosure(disclosure);
  }
  if (target.classList.contains("event")) target.classList.add("target-event");
  const destination = target.closest(".inset-topic, .money-landscape") || target;
  destination.classList.add("is-located");
  const topicLink = Array.from(nav.querySelectorAll(".timeline-index-topics a")).find(link => link.hash === "#" + destination.id);
  markStage(target.closest(".timeline-stage").id);
  if (topicLink) {
    topicLink.closest(".timeline-index-topics").open = true;
    topicLink.closest("details").open = true;
    topicLink.setAttribute("aria-current", "location");
  }
  target.scrollIntoView({ block: "start" });
  target.focus({ preventScroll: true });
  if (destination.matches(".timeline-period, .inset-topic, .stage-circulation, .money-landscape, .history-scene")) stageJump.value = destination.id;
}

stageJump.addEventListener("change", () => {
  if (!stageJump.value) return;
  const hash = "#" + stageJump.value;
  if (location.hash === hash) visitHash();
  else location.hash = hash;
});
window.addEventListener("scroll", updateActiveStage, { passive: true });
window.addEventListener("resize", updateActiveStage);
window.addEventListener("hashchange", visitHash);
document.addEventListener("click", event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (link.hash === location.hash && timelineTarget(link.hash)) {
    event.preventDefault();
    visitHash();
  }
});
updateActiveStage();
if (timelineTarget(location.hash)) requestAnimationFrame(visitHash);

const sourceQuery = document.querySelector("#source-query");
const regionFilter = document.querySelector("#source-region");
const eraFilter = document.querySelector("#source-era");
const sourceResults = document.querySelector("#source-list");
const sourceDialog = sourceResults.closest("dialog");
const searchSettings = {
  sources: { title: "史料索引", label: "搜索文献、档案或相关事件" },
  events: { title: "查找事件", label: "搜索事件、地点或年份" }
};
stages.forEach(stage => eraFilter.add(new Option(stage.name, stage.id)));

function filterSources() {
  const eventsOnly = sourceDialog.dataset.mode === "events";
  const terms = sourceQuery.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const rows = sourceRows.filter(({ event, region, stage }) => {
    if (regionFilter.value !== "all" && regionFilter.value !== region.key) return false;
    if (eraFilter.value !== "all" && eraFilter.value !== stage.id) return false;
    const searchable = [event.title, event.body, event.date, event.place, region.title, stage.name,
      eventsOnly ? "" : event.source].join(" ").toLocaleLowerCase();
    return terms.every(term => searchable.includes(term));
  });
  document.querySelector("#source-count").textContent = "共 " + rows.length + (eventsOnly ? " 条时间线事件" : " 条事件出处");
  sourceResults.innerHTML = rows.length ? rows.map(row =>
    '<article class="source-item"><small>' + row.region.title + ' · ' + escapeHtml(row.event.date) +
    ' · ' + escapeHtml(row.event.place) + '</small><h3><a class="event-jump" href="' + eventHref(row) + '">' +
    escapeHtml(row.event.title) + '</a></h3>' + (eventsOnly ? "" : sourceLink(row.event, "index-source")) + '</article>'
  ).join("") : '<p class="empty">没有找到匹配的' + (eventsOnly ? '事件' : '史料') + '。可换一个关键词、地区或时期。</p>';
  sourceResults.scrollTop = 0;
}
sourceQuery.addEventListener("input", filterSources);
sourceQuery.addEventListener("keydown", event => {
  if (event.key === "Escape" && !event.isComposing) {
    event.preventDefault();
    sourceQuery.closest("dialog").close();
  }
});
regionFilter.addEventListener("change", filterSources);
eraFilter.addEventListener("change", filterSources);
sourceResults.addEventListener("click", event => {
  const link = event.target.closest(".event-jump");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  sourceResults.closest("dialog").close();
});
document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.open);
    if (dialog === sourceDialog) {
      const mode = button.dataset.searchMode || "sources";
      const settings = searchSettings[mode];
      dialog.dataset.mode = mode;
      dialog.querySelector("#sources-title").textContent = settings.title;
      dialog.querySelector("[data-close]").setAttribute("aria-label", "关闭" + settings.title);
      sourceQuery.placeholder = settings.label;
      sourceQuery.setAttribute("aria-label", settings.label);
      filterSources();
    }
    dialog.showModal();
    if (dialog.id === "sources") sourceQuery.focus();
  });
});
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
});

const bankSteps = [
  {
    balances: [["借款人的存款", "+100 元"], ["借款人欠银行的本金", "+100 元"]],
    explanation: "银行把贷款记入借款人的账户，同时取得向借款人收回本金的权利。借款人的存款增加了，债务也等额增加。"
  },
  {
    balances: [["付款人的存款", "−100 元"], ["收款人的存款", "+100 元"]],
    explanation: "如果收款人在另一家银行，买方银行扣款，卖方银行入账，两家银行再完成清算和结算。这笔付款使存款换了持有人。"
  },
  {
    balances: [["借款人的存款", "−100 元"], ["借款人欠银行的本金", "−100 元"]],
    explanation: "借款人用账户里已有的 100 元还本。银行同时扣减存款和剩余本金，这 100 元存款从账上消失。这里仅演示本金。"
  }
];
const lessonSteps = document.querySelector(".lesson-steps");
const lessonResult = document.querySelector("#lesson-result");

function showBankStep(index) {
  const step = bankSteps[index];
  lessonSteps.querySelectorAll("[data-step]").forEach(button =>
    button.setAttribute("aria-pressed", String(Number(button.dataset.step) === index))
  );
  lessonResult.innerHTML = '<dl class="balances" aria-label="相对于本步骤发生前的变化">' +
    step.balances.map(([label, change]) => '<div><dt>' + label + '</dt><dd>' + change + '</dd></div>').join("") +
    '</dl><p>' + step.explanation + '</p>';
}
lessonSteps.addEventListener("click", event => {
  const button = event.target.closest("[data-step]");
  if (button) showBankStep(Number(button.dataset.step));
});
showBankStep(0);
