const gauzeOutline = "M64 24 45 29 12 36 14 69 45 68 56 62 47 147 Q86 155 125 147 L116 62 127 68 158 69 160 36 127 29 108 24 Q86 39 64 24Z";
const sariOutline = "M73 13 V28 L52 35 Q45 39 42 54 L38 68 56 74 61 62 Q66 83 62 97 L54 149 Q87 155 120 149 L111 97 Q107 83 112 62 L117 74 135 68 131 54 Q128 39 121 35 L100 28 V13";

const structureVisuals = {
  yanghai: [
    {
      label: "分开的三片织物",
      description: "两块长方形腿片之间是一块边缘呈阶梯状的十字形裆片。",
      shapes: `
        <path class="structure-fabric" d="M14 19 52 19 52 142 14 142Z M120 19 158 19 158 142 120 142Z"/>
        <path class="structure-focus-fill" d="M78 43 H94 V55 H102 V67 H110 V84 H102 V96 H94 V109 H78 V96 H70 V84 H62 V67 H70 V55 H78Z"/>
        <path class="structure-weave" d="M20 25 H46 M20 32 H46 M20 128 H46 M20 135 H46 M126 25 H152 M126 32 H152 M126 128 H152 M126 135 H152"/>
        <text x="33" y="83">腿片</text>
        <text x="86" y="80">裆片</text>
        <text x="139" y="83">腿片</text>`,
    },
    {
      label: "合缝后从前面看",
      description: "两腿布在腰部连合，裆片接在腿片内侧。双向箭头标出跨坐需要的活动余量。",
      shapes: `
        <path class="structure-fabric" d="M40 25 Q86 31 132 25 L138 143 100 143 96 80 Q86 84 76 80 L72 143 34 143Z"/>
        <path class="structure-focus-fill" d="M81 42 H91 V50 H99 V57 H106 V74 H100 V82 L96 89 96 80 Q86 84 76 80 L76 89 72 82 V74 H66 V57 H73 V50 H81Z"/>
        <path class="structure-dash" d="M86 29 V42 M76 89 72 143 M96 89 100 143"/>
        <path class="structure-weave" d="M39 132 H72 M101 132 H135"/>
        <path class="structure-accent" d="M66 65 H106 M70 61 66 65 70 69 M102 61 106 65 102 69"/>
        <text x="86" y="103">裆部余量</text>`,
    },
  ],
  mawangdui: [
    {
      label: "直裾 · 下襟向下",
      description: "从正面看，外襟从画面右侧肩部向左侧腰间掩合，腰以下衣襟接近直线。",
      shapes: `
        <path class="structure-fabric" d="${gauzeOutline}"/>
        <path class="structure-dash" d="M64 24 Q79 46 95 57 M53 70 H119"/>
        <path class="structure-accent" d="M108 24 Q93 52 61 68 L57 141 M53 135 57 141 62 136"/>
        <path class="structure-weave" d="M17 41 19 64 M155 41 153 64 M91 89 Q91 123 95 143 M112 90 117 143"/>
        <text x="98" y="106">向下</text>`,
    },
    {
      label: "曲裾 · 下襟绕向侧后",
      description: "交领和合襟方向相同。加长的下襟沿身体绕到侧后，虚线标记绕到视线之外的一段。",
      shapes: `
        <path class="structure-fabric" d="${gauzeOutline}"/>
        <path class="structure-dash" d="M64 24 Q79 46 95 57 M53 70 H119"/>
        <path class="structure-accent" d="M108 24 Q93 52 61 68 C55 85 58 105 49 123 M54 118 49 123 49 116"/>
        <path class="structure-accent structure-dashed" d="M49 123 Q43 118 43 104 43 94 49 87"/>
        <path class="structure-weave" d="M17 41 19 64 M155 41 153 64 M91 89 Q91 123 95 143 M112 90 117 143"/>
        <text x="94" y="111">绕向侧后</text>`,
    },
  ],
  panniers: [
    {
      label: "正面 · 裙撑向两侧撑开",
      description: "胸衣使上身收窄，裙撑在臀部两侧扩大礼裙横向宽度。",
      shapes: `
        <path class="structure-silhouette" d="M74 13 V21 L58 26 50 52 59 55 66 41 72 70 Q42 73 17 96 L12 145 Q86 155 160 145 L155 96 Q130 73 100 70 L106 41 113 55 122 52 114 26 98 21 V13"/>
        <path class="structure-support" d="M65 34 Q86 47 107 34 L100 66 86 77 72 66Z"/>
        <path class="structure-weave" d="M70 39 76 66 M78 42 82 70 M86 44 V73 M94 42 90 70 M102 39 96 66"/>
        <path class="structure-accent" d="M72 74 Q39 75 21 97 Q86 109 151 97 Q133 75 100 74 M17 116 Q86 129 155 116 M15 132 Q86 143 157 132"/>
        <path class="structure-dash" d="M73 77 67 143 M99 77 105 143"/>
        <text x="86" y="58">胸衣</text>`,
    },
    {
      label: "侧面 · 前后较浅",
      description: "在相同尺度下，裙撑前后宽度小于左右宽度。袍背的肩褶仍能往后垂落。",
      shapes: `
        <path class="structure-silhouette" d="M77 13 78 21 Q64 30 67 40 L72 66 Q61 79 59 98 L57 145 Q86 153 120 145 L113 97 Q109 76 98 68 L96 43 101 52 108 51 100 27 89 20 90 13"/>
        <path class="structure-support" d="M67 33 Q82 37 95 30 L98 64 85 76 72 66Z"/>
        <path class="structure-weave" d="M73 36 77 66 M80 36 83 71 M87 35 89 69 M93 34 94 65"/>
        <path class="structure-accent" d="M74 74 Q65 84 62 97 Q88 106 113 97 Q109 83 98 74 M60 117 Q89 129 117 117 M59 132 Q89 142 118 132"/>
        <path class="structure-dash" d="M95 23 Q108 56 105 77 Q112 108 118 144"/>
        <text x="86" y="58">胸衣</text>`,
    },
  ],
  sari: [
    {
      label: "整幅布 · 先辨织边",
      description: "一整块长条布的两侧长边上有织边，装饰集中的一端叫 pallu。",
      shapes: `
        <rect class="structure-fabric" x="12" y="48" width="148" height="55"/>
        <rect class="structure-support" x="117" y="48" width="43" height="55"/>
        <path class="structure-accent" d="M12 53 H160 M12 98 H160"/>
        <path class="structure-weave" d="M17 60 H155 M17 91 H155 M122 63 V88 M155 63 V88 M128 76 134 68 141 76 134 84Z M143 76 147 71 151 76 147 81Z"/>
        <path class="structure-dash" d="M51 47 V32 M137 104 V119"/>
        <text x="51" y="27">长织边</text>
        <text x="137" y="133">饰纹布端</text>`,
    },
    {
      label: "围腰 · 捏出前褶",
      description: "织布先绕腰，固定于腰间。前腰处的纵褶一束束垂下。",
      shapes: `
        <path class="structure-silhouette" d="${sariOutline}"/>
        <path class="structure-weave" d="M57 74 Q87 80 116 74"/>
        <path class="structure-fabric" d="M62 89 Q87 95 112 89 L120 149 Q86 156 54 149Z"/>
        <path class="structure-accent" d="M112 89 Q87 95 62 89 M55 144 Q86 151 119 144 M78 93 74 146 M83 94 82 147 M88 94 89 147 M93 94 96 147"/>
        <path class="structure-accent" d="M57 93 C26 83 31 110 58 109 M53 105 58 109 52 113"/>
        <path class="structure-dash" d="M93 98 Q114 95 142 100"/>
        <text x="144" y="115">前褶</text>`,
    },
    {
      label: "上肩 · 显露饰纹布端",
      description: "其余布料斜过前身，饰纹布端覆在穿衣者左肩，即图中右侧。",
      shapes: `
        <path class="structure-silhouette" d="${sariOutline}"/>
        <path class="structure-weave" d="M57 74 Q87 80 116 74"/>
        <path class="structure-fabric" d="M62 89 Q87 95 112 89 L120 149 Q86 156 54 149Z"/>
        <path class="structure-accent" d="M55 144 Q86 151 119 144 M78 93 74 146 M83 94 82 147 M88 94 89 147 M93 94 96 147"/>
        <path class="structure-support" d="M60 87 Q81 68 103 29 L119 34 Q101 73 69 99Z"/>
        <path class="structure-accent" d="M63 89 Q87 67 105 32 M68 96 Q99 70 116 36"/>
        <path class="structure-dash" d="M105 30 Q127 25 129 54"/>
        <text x="139" y="20">左肩</text>`,
    },
  ],
};

function renderStructureVisual(key) {
  const panels = structureVisuals[key];
  return `<div class="structure-diagram${panels.length === 3 ? " structure-diagram-three" : ""}">
    ${panels.map(({ label, description, shapes }) => `
      <div class="structure-panel">
        <p>${escapeHtml(label)}</p>
        <svg role="img" aria-label="${escapeHtml(description)}" viewBox="0 0 172 161" xmlns="http://www.w3.org/2000/svg">
          ${shapes}
        </svg>
      </div>`).join("")}
    </div>`;
}
