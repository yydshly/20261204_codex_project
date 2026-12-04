window.HISTORY_GUIDED.push({
  sources: {
    glShuihudiDispatch: ["中央研究院历史语言研究所｜睡虎地秦简《行书》183—185简", "https://w9.ihp.sinica.edu.tw/wenwu/posts/320"],
    glLiyeYiling: ["张显成、唐强｜里耶秦简“义陵用度简”的缀合与传递流程", "https://wxs.swu.edu.cn/info/1025/1455.htm"],
    glQinFollowup: ["杨振红｜秦汉公文书传达的“报”“重”“追”制", "https://xbbjb.ucass.edu.cn/__local/0/42/DD/7F8FAA0AB0D00177659EB143818_070B9074_144F63.pdf"]
  },
  cards: [
    {
      id: "guided-law",
      gapId: "gap-law-in-practice-by-locality",
      era: "qin-han",
      topic: "制度落地",
      title: "一份秦代公文为什么催了四次",
      period: "秦始皇三十三年（公元前214年）",
      lead: "一份秦代公文迟迟未获回复，发文的人接连催了四次。",
      summary: "用睡虎地秦律和里耶五枚残简对读，看公文如何催办、签收，再从迁陵县廷送到县库。",
      steps: [
        {
          label: "秦律怎么规定",
          title: "急件即发，收发记时",
          brief: "律文规定了交接时要记什么，也给应到而未到的回复安排了追索办法。",
          detail: "睡虎地秦简《行书》要求命书和标急文书立即发出，普通文书当天办毕。经手人要记启发和到达的月日、早晚。文书上注明应当回复，到期仍未收到就要追问。这样，下一位经手人有据可查。",
          sources: ["glShuihudiDispatch", "glQinFollowup"]
        },
        {
          label: "地方留下的记录",
          title: "县库催了四次",
          brief: "一处县库向本县县廷发文，留存的文书中连记四次催问。",
          detail: "研究者将里耶简9-1871等五枚残简缀合，复原一份涉及义陵物资的公文。按简上的秦历，三月十三日县库发文，四月初九仍记没有收到回复。次日，一位名叫欧的县丞将文书转往迁陵。发文县的名称仍缺。",
          sources: ["glLiyeYiling"]
        },
        {
          label: "迁陵怎样接手",
          title: "午间签收，再交县库",
          brief: "五月二十日中午，文书到迁陵，由一名叫横的经手人开封。",
          detail: "简文同时记下送达时间和一名来自酉阳、身份记作隶妾的递送者。两天后，迁陵守丞殷批转给县库。研究者据笔迹和版面复原出县廷保留原件、另送抄件的流程。一次转送涉及递送者、签收者和批转官吏。",
          sources: ["glLiyeYiling", "glShuihudiDispatch"]
        }
      ],
      limits: "两批简牍可核对催办和登记。简文没有交代这份公文是否标急、延误是否受罚，也缺其他县的同类档案来比较。",
      links: [
        { label: "里耶县廷的木牍与邮检", href: "#culture/culture-liye-county-files" },
        { label: "秦｜郡县如何接管旧国", href: "#chapter/research-qin-empire" }
      ]
    }
  ]
});
