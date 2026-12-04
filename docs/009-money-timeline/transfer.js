"use strict";

const transferRoles = ["钱从哪里出去", "谁负责对账", "收款人怎么拿到"];
const transferCases = [
  {
    id: "draft",
    date: "19 世纪中叶",
    title: "票号汇票",
    stageId: "era-5",
    intro: "在本地交现金，让异地的分号或邮局兑付。两边都沿着纸质凭证核对。",
    distinction: "日昇昌由票号自己的分号核对密押、记账。美国邮政由开票局另外寄出通知，目的地邮局收票时再对照。",
    lanes: [
      {
        region: "中国", name: "日昇昌票号", date: "清代咸丰、同治前后", eventId: "rishengchang",
        reason: { body: "异地结账原来要运送现银。票号让商人只带汇票，并用分号兑付。凭票就能领银后，伪造票据成了新的风险，日昇昌等票号用密押来核对日期和金额。", ref: 0 },
        sources: [
          { source: "国家保密局 · 日昇昌汇兑流程", url: "https://www.gjbmj.gov.cn/n1/2020/0911/c413725-31858628.html" },
          { source: "山西财经大学晋商研究院 · 日昇昌汇票", url: "https://jsyjy.sxufe.edu.cn/info/1038/1537.htm" }
        ],
        steps: [
          { title: "交银领汇票", body: "客商把白银交给汇出地分号，约定兑付地点。分号填票、盖印，由柜头查验后把汇票交给客商。", refs: [0, 1] },
          { title: "分号验票记账", body: "兑付分号由掌柜、账房等按本号规则验票，核对用汉字代写的汇款日期和金额。兑付后分别记入现银流水账和汇兑往来明细账。", refs: [0] },
          { title: "异地凭票领银", body: "收款人按约到目的地分号交票。分号验票后付给银两，并把已付的汇票做废，防止重复兑付。", refs: [0] }
        ]
      },
      {
        region: "美国", name: "邮政汇票", date: "1864 年 11 月开办",
        reason: { body: "1864 年《邮政汇票法》开头写明，办这项业务是为了方便公众，也让通过邮路转移款项更安全。国会授权邮政总长设立汇票制度，汇款人可以寄票，收款人在当地领现金。", ref: 0 },
        sources: [
          { source: "美国国会 · 1864 年《邮政汇票法》", url: "https://www.govinfo.gov/content/pkg/STATUTE-13/pdf/STATUTE-13-Pg76.pdf#page=1" },
          { source: "美国邮政总长 · 首年业务报告", url: "https://www.govinfo.gov/content/pkg/SERIALSET-01254_00_00-002-0001-0000/pdf/SERIALSET-01254_00_00-002-0001-0000.pdf#page=72" }
        ],
        steps: [
          { title: "邮局交款买票", body: "汇款人在指定的汇出邮局填报收款人及兑付邮局，先交本金和手续费，再领取纸质汇票。1864 年法案规定单张为 1 至 30 美元。", refs: [0] },
          { title: "邮局核对通知", body: "汇款人可以把纸票寄给收款人。开票邮局另寄一份业务通知给兑付邮局，后者用通知来核对前来兑付的汇票。", refs: [0, 1] },
          { title: "指定邮局付现金", body: "收款人到指定邮局交票，核对无误后由该局用当地备付资金支付。1864 年最初的规则要求开票后 90 天内出示。", refs: [0, 1] }
        ]
      }
    ]
  },
  {
    id: "bank",
    date: "2008—2010 年",
    title: "银行转账",
    stageId: "era-6",
    intro: "把钱从自己的银行账户转到另一家银行。两地都让收款人更快看到入账。",
    distinction: "收款账户什么时候入账、两家银行什么时候结清，是两件事。这组案例中，银行之间按时点结算，客户仍可更早看到入账。",
    lanes: [
      {
        region: "中国", name: "中国银行网银跨行汇划", date: "2010 年 8 月 30 日试运行",
        reason: { body: "各家银行开了网银，客户也开始需要在不同银行之间在线收付和查询。人民银行建设共同的系统，把参加行的网银接起来，让跨行付款可以获得实时回执。", ref: 3 },
        sources: [
          { source: "中国银行 · 网银跨行互联上线公告", url: "https://www.boc.cn/fimarkets/bi2/201008/t20100827_1128266.html" },
          { source: "中国人民银行 · 2010 年支付体系报告", url: "https://www.pbc.gov.cn/eportal/fileDir/image_public/UserFiles/goutongjiaoliu/upload/File/%E4%B8%AD%E5%9B%BD%E6%94%AF%E4%BB%98%E4%BD%93%E7%B3%BB%E5%8F%91%E5%B1%95%E6%8A%A5%E5%91%8A2010.pdf#page=17" },
          { source: "人民银行清算总中心 · 网银跨行清算与到账", url: "https://www.cncc.cn/zfqszs/qtzs/201811/t20181107_553.html" },
          { source: "人民银行清算总中心 · 支付清算系统建设回顾", url: "https://www.cncc.cn/zfqszs/zfqsxtjj/202301/t20230119_1199.html" }
        ],
        steps: [
          { title: "网银账户扣款", body: "参加行的客户可用网上银行，把自己账户里的人民币转往另一家参加行。以中行上线公告为例，当时个人网银实时跨行汇款单笔人民币 5 万元封顶。", refs: [0] },
          { title: "央行系统算净额", body: "人民银行的网上支付跨行清算系统（IBPS）逐笔转发付款指令，按 2010 年的规则实时算出各行收付款相抵后的差额，再按时点结算。", refs: [1] },
          { title: "收款行实时入账", body: "参加行范围内，收款行把钱记到收款人的银行账户，付款人能在网银及时查到收款行的处理结果。", refs: [0, 2] }
        ]
      },
      {
        region: "英国", name: "Faster Payments", date: "2008 年 5 月 27 日启动",
        reason: { body: "英国的零售支付评估发现，许多转账按三天周期处理。Faster Payments 是对此的回应，让参加行客户可以全天候发起近实时转账。", ref: 0 },
        sources: [
          { source: "英格兰银行 · 2008 年支付系统监督报告", url: "https://www.bankofengland.co.uk/-/media/boe/files/payments/payment%20systems%20oversight%20reports/2008.pdf#page=24" }
        ],
        steps: [
          { title: "网银或电话下单", body: "首期服务让参加行客户通过电子银行或电话银行发起一次性转账。资金来自付款人的银行账户。", refs: [0] },
          { title: "系统清算、央行结算", body: "当时 VocaLink 运营中心系统，把银行间的收付计算成净额。参加银行再通过在英格兰银行的账户结算，当时安排为每个工作日三次。", refs: [0] },
          { title: "收款账户近实时入账", body: "提供这项服务的参加行客户，可以全天候把钱近实时转入收款人的账户。", refs: [0] }
        ]
      }
    ]
  },
  {
    id: "phone",
    date: "2020 年",
    title: "手机支付",
    stageId: "era-6",
    intro: "这两个同年的案例都允许用手机号找到收款账户。付款时，人可以不必先抄下账号。",
    distinction: "中行这个手机入口沿用了网银跨行清算系统。巴西的跨机构 Pix 通过 SPI 逐笔实时结算。两地都可以用手机号收款，后台结算方式各有规则。",
    lanes: [
      {
        region: "中国", name: "中国银行手机号转账", date: "2020 年 12 月业务说明",
        reason: { body: "用银行账号转账，需要先拿到对方的账号。中行这项服务让收款人先把手机号与账户关联，付款人输入熟悉的号码，银行就能找到对应的账户。", ref: 0 },
        sources: [
          { source: "中国银行 · 手机号转账业务说明", url: "https://www.boc.cn/pbservice/pb4/202012/t20201204_18732740.html" },
          { source: "人民银行清算总中心 · 手机号码支付上线时间", url: "https://www.cncc.cn/zfqszs/zfqsxtjj/202301/t20230119_1199.html" },
          { source: "人民银行清算总中心 · 网上跨行支付清算机制", url: "https://www.cncc.cn/zfqszs/qtzs/201811/t20181107_554.html" }
        ],
        steps: [
          { title: "手机银行账户付款", body: "付款人在手机银行用自己的银行账户付款，输入收款人已关联银行账户的手机号。清算总中心记载，手机号码支付功能于 2019 年上线。", refs: [0, 1] },
          { title: "IBPS 转发并清算", body: "银行通过已登记的手机号找到收款账户。人民银行 IBPS 转发跨行指令并计算银行之间应收应付的金额，付款行和收款行分别记录客户账户的扣款与入账。", refs: [0, 2] },
          { title: "绑定账户收人民币", body: "转账成功后，款项可实时记入手机号绑定的银行账户。收款人的钱在银行卡或银行账户里，仍以人民币计价。", refs: [0] }
        ]
      },
      {
        region: "巴西", name: "Pix 手机号付款", date: "2020 年 11 月 16 日全面运行", eventId: "pix",
        reason: { body: "巴西央行希望转账更方便、支付服务更容易获得，并以开放参与促进竞争。它把手机号等简短标识与交易账户关联，同时建设了可全天候运行的即时支付系统。", ref: 2 },
        sources: [
          { source: "巴西中央银行 · Pix 规则与登记", url: "https://www.bcb.gov.br/detalhenoticia/17153/nota" },
          { source: "巴西中央银行 · 即时支付系统 SPI", url: "https://www.bcb.gov.br/en/financialstability/spi_en" },
          { source: "巴西中央银行 · Pix 正式上线", url: "https://www.bcb.gov.br/en/pressdetail/2361/nota" }
        ],
        steps: [
          { title: "App 账户付雷亚尔", body: "在参加机构的 App 中，付款人从自己的交易账户转出雷亚尔。已登记的收款手机号可以作为 Pix 键，让系统找到收款账户。", refs: [0, 2] },
          { title: "巴西央行逐笔结算", body: "这笔跨机构支付由巴西央行运营的 SPI 处理，在直接参加机构的央行专用账户之间逐笔、实时结清。", refs: [1] },
          { title: "交易账户数秒入账", body: "款项在几秒内到达收款人的交易账户，包括周末和法定假日。登记手机号时关联的那个账户用来接收这笔钱。", refs: [0, 2] }
        ]
      }
    ]
  }
];

const transferFlow = document.querySelector("#transfer-flow");

function flowLaneMarkup(lane, phase, laneIndex) {
  return '<section class="flow-lane' + (laneIndex === 1 ? " world" : "") + '" aria-label="' +
    escapeHtml(lane.region + " · " + lane.name) + '"><header class="flow-lane-title"><span>' +
    escapeHtml(lane.region) + '</span><h5>' + escapeHtml(lane.name) + '</h5><small>' +
    escapeHtml(lane.date) + '</small></header><div class="flow-stops">' +
    lane.steps.map((step, index) => '<button type="button" class="flow-stop" data-flow-step="' +
      index + '" aria-pressed="false" aria-controls="flow-readout-' + phase.id +
      '" aria-label="' + escapeHtml(lane.region + "，" + transferRoles[index] + "，" + step.title) +
      '"><span class="flow-step-role">' + transferRoles[index] + '</span><strong>' +
      escapeHtml(step.title) + '</strong></button>').join("") + '</div></section>';
}

function flowPanelMarkup(phase) {
  const reasons = phase.lanes.map(lane => '<div><h5>' + escapeHtml(lane.region + ' · ' + lane.name) +
    '</h5><p>' + escapeHtml(lane.reason.body) + '</p>' + sourceLink(lane.sources[lane.reason.ref], "index-source") + '</div>');
  return '<div class="flow-panel" role="tabpanel" id="flow-panel-' + phase.id +
    '" aria-labelledby="flow-tab-' + phase.id + '" hidden><p class="flow-intro">' +
    escapeHtml(phase.intro) + '</p><details class="research-note flow-reasons"><summary>这时为什么要改变汇款方式？</summary>' +
    '<div class="flow-reasons-grid">' + reasons.join("") + '</div><p><a class="research-link" href="#why-' +
    phase.stageId + '">回到时间线看这期的背景</a></p></details><div class="flow-labels" aria-hidden="true"><span></span>' +
    transferRoles.map(role => '<span>' + role + '</span>').join("") + '</div>' +
    phase.lanes.map((lane, index) => flowLaneMarkup(lane, phase, index)).join("") +
    '<div class="flow-readout" id="flow-readout-' + phase.id + '"><p class="flow-readout-kicker" role="status" tabindex="-1"></p>' +
    '<div class="flow-readout-grid"></div><p class="flow-legend">' + escapeHtml(phase.distinction) +
    '</p><button type="button" class="flow-return" data-flow-return>回到所选节点</button></div></div>';
}

transferFlow.innerHTML = '<div class="flow-tabs" role="tablist" aria-label="选择汇款方式">' +
  transferCases.map(({ id, date, title }, index) => '<button type="button" class="flow-tab" role="tab" ' +
    'id="flow-tab-' + id + '" data-flow-tab="' + index + '" aria-controls="flow-panel-' + id +
    '" aria-selected="false" tabindex="-1"><small>' + date + '</small><strong>' + title + '</strong></button>').join("") +
  '</div>' + transferCases.map(flowPanelMarkup).join("");

const flowTabs = Array.from(transferFlow.querySelectorAll(".flow-tab"));
const flowPanels = Array.from(transferFlow.querySelectorAll(".flow-panel"));
let activePhase = 0;
let activeStep = 0;
let selectedStop = null;

function showTransferStep(index, trigger) {
  activeStep = index;
  if (trigger) selectedStop = trigger;
  const panel = flowPanels[activePhase];
  panel.querySelectorAll(".flow-stop").forEach(button => {
    button.setAttribute("aria-pressed", String(Number(button.dataset.flowStep) === index));
  });
  const caption = panel.querySelector(".flow-readout-kicker");
  caption.textContent = "对照 · " + transferRoles[index];
  panel.querySelector(".flow-readout-grid").innerHTML = transferCases[activePhase].lanes.map((lane, laneIndex) => {
    const step = lane.steps[index];
    const links = step.refs.map(ref => sourceLink(lane.sources[ref], "index-source"));
    if (lane.eventId) links.push(eventLink(lane.eventId, "查看时间线节点"));
    return '<article class="flow-readout-case' + (laneIndex === 1 ? " world" : "") +
      '"><h5>' + escapeHtml(lane.region + " · " + step.title) + '</h5><p>' + escapeHtml(step.body) +
      '</p><ul class="flow-sources">' + links.map(link => '<li>' + link + '</li>').join("") + '</ul></article>';
  }).join("");
  if (trigger && caption.getBoundingClientRect().top > window.innerHeight - 130) {
    caption.focus({ preventScroll: true });
    caption.closest(".flow-readout").scrollIntoView({ block: "start" });
  }
}

function showTransferPhase(index) {
  if (index !== activePhase) selectedStop = null;
  activePhase = index;
  flowTabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
    flowPanels[position].hidden = !selected;
  });
  showTransferStep(activeStep);
}

transferFlow.addEventListener("click", event => {
  const tab = event.target.closest("[data-flow-tab]");
  const step = event.target.closest("[data-flow-step]");
  if (tab) showTransferPhase(Number(tab.dataset.flowTab));
  if (step) showTransferStep(Number(step.dataset.flowStep), step);
  if (event.target.closest("[data-flow-return]")) {
    const stop = selectedStop || flowPanels[activePhase].querySelector('[data-flow-step="' + activeStep + '"]');
    stop.focus();
  }
});

transferFlow.querySelector(".flow-tabs").addEventListener("keydown", event => {
  if (!event.target.matches("[data-flow-tab]")) return;
  const last = flowTabs.length - 1;
  const nextByKey = {
    ArrowLeft: activePhase === 0 ? last : activePhase - 1,
    ArrowRight: activePhase === last ? 0 : activePhase + 1,
    Home: 0,
    End: last
  };
  if (!Object.hasOwn(nextByKey, event.key)) return;
  event.preventDefault();
  const next = nextByKey[event.key];
  showTransferPhase(next);
  flowTabs[next].focus();
});

showTransferPhase(0);
