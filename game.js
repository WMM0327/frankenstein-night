(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const SAVE_KEY = "frankenstein-case-files-v2";
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const svg = inner => `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

  const ICONS = {
    key: svg('<circle cx="11" cy="13" r="6"/><path d="M15.5 17.5L31 33M25 27l4-4M29 31l4-4"/>'),
    rod: svg('<path d="M10 30L27 9l4 3-17 21z"/><path d="M9 32l4-1M27 8l5 4"/><path d="M15 27l5 4"/>'),
    vitriol: svg('<path d="M14 7h12M16 7v9L10 29c-2 4 1 6 5 6h10c4 0 7-2 5-6l-6-13V7"/><path d="M12 27h16"/><circle cx="18" cy="30" r="1.6"/><circle cx="23" cy="25" r="1.4"/>'),
    bottle: svg('<path d="M16 5h8M17 5v10L12 29c-2 4 1 6 5 6h6c4 0 7-2 5-6l-5-14V5"/><path d="M14 27h12"/>'),
    water: svg('<path d="M16 5h8M17 5v10L12 29c-2 4 1 6 5 6h6c4 0 7-2 5-6l-5-14V5"/><path d="M13 27c4-2 10 2 14 0v5c0 2-2 3-4 3h-6c-3 0-5-2-4-4z" fill="currentColor" fill-opacity=".28"/>'),
    solution: svg('<path d="M16 5h8M17 5v10L12 29c-2 4 1 6 5 6h6c4 0 7-2 5-6l-5-14V5"/><path d="M12 26c4-2 11 2 16 0v7c0 2-2 2-4 2h-8c-3 0-4-2-4-4z" fill="currentColor" fill-opacity=".42"/><circle cx="19" cy="29" r="1.5"/><circle cx="24" cy="31" r="1"/>'),
    disc: svg('<circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="4"/><path d="M20 3v6M20 31v6M3 20h6M31 20h6M8 8l4 4M28 28l4 4M32 8l-4 4M12 28l-4 4"/>')
  };

  const SYMBOLS = {
    wind: {
      label: "呼吸",
      icon: '<path d="M5 14h18c6 0 7-8 1-8-3 0-4 2-4 4M5 21h27c7 0 8 9 1 9-3 0-5-2-5-4M5 28h13c5 0 5 6 1 6-2 0-3-1-3-3" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'
    },
    heart: {
      label: "循环",
      icon: '<path d="M24 38S7 28 7 16c0-6 5-10 10-10 4 0 7 3 7 3s3-3 7-3c5 0 10 4 10 10 0 12-17 22-17 22z" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M13 19h7l4-8 5 15 4-8h6" fill="none" stroke="currentColor" stroke-width="2"/>'
    },
    bolt: {
      label: "神经",
      icon: '<path d="M24 3L9 23h10l-3 14 15-22H21z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>'
    },
    eye: {
      label: "视觉",
      icon: '<path d="M4 20c7-10 25-10 32 0-7 10-25 10-32 0z" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="20" cy="20" r="5" fill="none" stroke="currentColor" stroke-width="2.3"/><circle cx="20" cy="20" r="1.8" fill="currentColor"/>'
    },
    moon: {
      label: "月",
      icon: '<path d="M27 6C16 7 9 15 11 25c2 9 12 14 22 9-10 1-17-7-15-16 1-5 5-9 9-12z" fill="none" stroke="currentColor" stroke-width="2.5"/>'
    },
    cloud: {
      label: "云",
      icon: '<path d="M10 29h22c8 0 8-11 0-11-1-8-12-10-16-3-9-2-14 6-10 11 1 2 2 3 4 3z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>'
    },
    sun: {
      label: "日",
      icon: '<circle cx="20" cy="20" r="7" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M20 4v6M20 30v6M4 20h6M30 20h6M9 9l4 4M27 27l4 4M31 9l-4 4M13 27l-4 4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
    },
    star: {
      label: "星",
      icon: '<path d="M20 4l4.5 10 11 1.3-8.2 7.3 2.4 10.8L20 27.8 10.3 33.4l2.4-10.8-8.2-7.3 11-1.3z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>'
    },
    drop: {
      label: "水",
      icon: '<path d="M20 4C15 12 9 18 9 25a11 11 0 0022 0c0-7-6-13-11-21z" fill="none" stroke="currentColor" stroke-width="2.5"/>'
    }
  };

  const ITEMS = {
    desk_key: { name: "黄铜钥匙", desc: "钥匙柄上刻着“书房”。", icon: ICONS.key },
    lab_key: { name: "铁门钥匙", desc: "钥匙柄上刻着“实验室”。", icon: ICONS.key },
    electrode: { name: "铜制电极", desc: "石台装置缺少的引电部件。", icon: ICONS.rod },
    vitriol: { name: "蓝矾晶体", desc: "蓝色晶体。实验备忘说它能溶于水。", icon: ICONS.vitriol },
    empty_bottle: { name: "空玻璃瓶", desc: "可以装下一次实验所需的液体。", icon: ICONS.bottle },
    water_bottle: { name: "雨水", desc: "从地窖木桶里接来的清水。", icon: ICONS.water },
    solution: { name: "硫酸铜溶液", desc: "蓝矾溶于雨水后形成的蓝色导电液。", icon: ICONS.solution },
    timing_disc: { name: "黄铜刻度盘", desc: "风暴钟后方的圆形刻度盘，已经校准到雷暴抵达的时刻。", icon: ICONS.disc }
  };

  const EVIDENCE = {
    victor_role: {
      group: "造物案 · 人物",
      title: "维克多·弗兰肯斯坦",
      fact: "英戈尔施塔特的大学生。母亲因猩红热去世后，他开始相信科学能够征服死亡。",
      meaning: "他制造造物的动机不是征服世界，而是无法接受所爱之人死亡。"
    },
    storm_sequence: {
      group: "造物案 · 机关",
      title: "风暴钟的四格顺序",
      fact: "卧室窗外依次刻着：月亮 → 云 → 闪电 → 太阳。",
      meaning: "地窖里的四格风暴钟可能使用同一顺序。"
    },
    desk_key: {
      group: "造物案 · 物品",
      title: "刻着“书房”的钥匙",
      fact: "它从维克多的外套口袋里找到，钥匙柄明确刻着“书房”。",
      meaning: "书房的某件家具由它上锁。"
    },
    three_doors: {
      group: "造物案 · 机关",
      title: "瓦尔德曼便笺",
      fact: "生命的三道门依次是：呼吸、循环、神经。",
      meaning: "标本柜的三个转轮应依次呈现：呼吸（风）、循环（心脏）、神经（闪电）。"
    },
    lab_checklist: {
      group: "造物案 · 机关",
      title: "石台装置清单",
      fact: "装置缺三件部件：导电液、铜制电极、时序刻度盘。",
      meaning: "找齐三件物品后，才能启动导线机关。"
    },
    recipe: {
      group: "造物案 · 材料",
      title: "导电液配方",
      fact: "蓝色晶体溶于水，可制得导电液。",
      meaning: "需要先取得蓝矾晶体，再用容器装水，二者在道具栏中组合。"
    },
    reagents: {
      group: "造物案 · 材料",
      title: "标本柜中的物品",
      fact: "柜中有蓝矾晶体和一只空玻璃瓶。",
      meaning: "二者分别对应导体的溶质与容器；水要从地窖木桶取得。"
    },
    clock_removed: {
      group: "造物案 · 物品",
      title: "风暴钟后的刻度盘",
      fact: "风暴钟的四个图案与窗外顺序一致；钟后藏着一枚黄铜刻度盘。",
      meaning: "它是石台装置缺少的第三件部件。"
    },
    machine_ready: {
      group: "造物案 · 机关",
      title: "装置三槽已填满",
      fact: "导电液、铜制电极、黄铜刻度盘已分别装入对应位置。",
      meaning: "接下来只需把雷暴电流从左上入口引到右下石台。"
    },
    missing_coat: {
      group: "雨夜之后 · 现场",
      title: "消失的羊毛外套",
      fact: "卧室衣钩上的羊毛外套不见了，钩上留着一根湿羊毛纤维。",
      meaning: "造物离开时取走了能遮住身体的衣物；它已经离开过石台附近。"
    },
    wet_footprints: {
      group: "雨夜之后 · 现场",
      title: "窗边的巨大湿脚印",
      fact: "卧室高窗从内侧打开。窗台下方有巨大湿脚印，脚趾朝向走廊。",
      meaning: "造物来过卧室，随后自行离开，并非被人带走。"
    },
    basin_print: {
      group: "雨夜之后 · 现场",
      title: "水盆边的宽大手印",
      fact: "水盆边缘有异常宽大的湿手印，指距远大于普通成年人。",
      meaning: "造物曾在卧室尝试模仿屋内的日常动作。"
    },
    lab_empty: {
      group: "雨夜之后 · 现场",
      title: "空荡的石台",
      fact: "实验室白布落在地上，石台空了。装置没有被破坏，只有固定带被从内侧扯开。",
      meaning: "造物在维克多逃走不久后自行离开，没有受到暴力胁迫。"
    },
    cellar_exit: {
      group: "雨夜之后 · 现场",
      title: "地窖外的泥泞脚印",
      fact: "煤灰与雨水混成一串巨大脚印，通向巷外马车道；门闩从里面被推开。",
      meaning: "造物已经离开这栋房子，去向无法从室内继续追踪。"
    },
    lake_witness: {
      group: "日内瓦案 · 证词",
      title: "守门人的证词",
      fact: "威廉傍晚说要去普莱恩帕莱湖边采花，之后没有回家。",
      meaning: "威廉是主动前往湖边，并非在家中被带走。"
    },
    lake_reeds: {
      group: "日内瓦案 · 现场",
      title: "芦苇边的童鞋印",
      fact: "一串孩子的鞋印通向水边，在湿泥最深处突然中止。",
      meaning: "威廉曾独自靠近湖水；他可能在这里遇到了某人或某物。"
    },
    lake_hand: {
      group: "日内瓦案 · 现场",
      title: "巨石上的巨大手印",
      fact: "石面泥土中有一枚异常宽大的手印，尺寸与两年前造物的手相符。",
      meaning: "一个体型异常的人曾出现在普莱恩帕莱。"
    },
    lake_body: {
      group: "日内瓦案 · 验尸",
      title: "验尸记录",
      fact: "渔夫发现威廉时，他已经死亡。颈部有明显瘀痕：数枚巨大指印围成一圈。",
      meaning: "造成瘀痕的手远大于常人或贾斯汀的手。这是与巨人有关的直接物证。"
    },
    lake_figure: {
      group: "日内瓦案 · 目击",
      title: "闪电下的人影",
      fact: "闪电照亮对岸树丛，一个异常高大的身影短暂出现，随后消失在雨幕中。",
      meaning: "湖畔确实存在一个与造物体型相符的身影，但不能仅凭剪影确定其身份。"
    },
    trial_result: {
      group: "日内瓦案 · 审判",
      title: "法庭只采信可核验的证据",
      fact: "贾斯汀因无法解释肖像来源而被判有罪。维克多的超自然叙述无法构成可采信证词。",
      meaning: "真正需要回答的问题不是法庭是否愚蠢，而是谁创造了无法被社会理解的生命，又最先抛弃了他。"
    }
  };

  const PEOPLE = [
    { name: "维克多·弗兰肯斯坦", text: "玩家扮演者。家境富裕，天资出众，因母亲病逝而执着于消灭死亡。他创造造物，却在造物醒来时立刻逃离。" },
    { name: "造物", text: "维克多用尸骸与电流创造的生命。身体高大，面容异于常人。醒来后的第一个动作，是向创造者伸手。" },
    { name: "亨利·克莱瓦尔", text: "维克多最亲密的朋友，热爱诗歌与自然。他代表着维克多逐渐抛下的日常生活与道德感。" },
    { name: "伊丽莎白·拉文扎", text: "维克多在日内瓦的未婚妻，没有血缘关系，被弗兰肯斯坦家收养并一同长大。她不断写信，却很少收到回复。" },
    { name: "威廉·弗兰肯斯坦", text: "维克多最小的弟弟。两年后在普莱恩帕莱湖畔失踪并遇害。" },
    { name: "贾斯汀·莫里茨", text: "弗兰肯斯坦家的年轻女仆，由维克多母亲生前收留。威廉的肖像后来出现在她的口袋里，她因此被控谋杀。" }
  ];

  const INTRO_CARDS = [
    {
      kicker: "序幕 · 1796 年 11 月",
      title: "英戈尔施塔特",
      text: "你叫维克多·弗兰肯斯坦，正在德国攻读医学。母亲因猩红热去世后，你开始相信：如果掌握了自然的秘密，死亡就不是终点。"
    },
    {
      kicker: "两年秘密研究",
      title: "一具即将醒来的身体",
      text: "你远离家人，也不再回信。地下室实验室里，一具由尸骸拼成的高大身体已经完成。今晚雷暴将提供最后一股电流。"
    },
    {
      kicker: "暴风雨到来之前",
      title: "还缺三个部件",
      text: "石台装置缺少导电液、铜制电极和时序刻度盘。卧室、书房与地窖里留下了寻找它们所需的线索。"
    },
    {
      kicker: "调查原则",
      title: "事实不等于推论",
      text: "现场看到的记录属于“事实”；你根据事实作出的判断属于“推论”；恐惧、愧疚和辩解只写进手记。游戏会自动帮你分类。"
    }
  ];

  const COMMON_DEFS = `
    <pattern id="wallpaper" width="42" height="42" patternUnits="userSpaceOnUse">
      <rect width="42" height="42" fill="#10241f"/>
      <path d="M21 4c-6 8-6 16 0 24c6-8 6-16 0-24zM0 25c7 2 11 8 12 17M42 25c-7 2-11 8-12 17" fill="none" stroke="#29463d" stroke-opacity=".44" stroke-width="1.2"/>
    </pattern>
    <pattern id="brick" width="70" height="42" patternUnits="userSpaceOnUse">
      <rect width="70" height="42" fill="#0b1413"/>
      <path d="M0 1h70M0 41h70M35 1v40M0 21h35M35 21h35" stroke="#263635" stroke-opacity=".7" stroke-width="2"/>
    </pattern>
    <pattern id="rain" width="80" height="130" patternUnits="userSpaceOnUse">
      <path d="M18 0L5 53M61 8L48 65M36 79L23 130M76 70L65 111" stroke="#a7d0c7" stroke-opacity=".34" stroke-width="1.7"/>
    </pattern>
    <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#d8cfb5" stroke-opacity=".055" stroke-width="1"/>
    </pattern>
    <radialGradient id="glowMint" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#a5e2cb" stop-opacity=".65"/>
      <stop offset=".35" stop-color="#4b9d87" stop-opacity=".22"/>
      <stop offset="1" stop-color="#07110f" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowGold" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffe4a1" stop-opacity=".86"/>
      <stop offset=".18" stop-color="#e2a746" stop-opacity=".48"/>
      <stop offset=".5" stop-color="#8e4a20" stop-opacity=".13"/>
      <stop offset="1" stop-color="#5a2a16" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowBlue" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#b8f2f0" stop-opacity=".7"/>
      <stop offset=".35" stop-color="#4b9fa8" stop-opacity=".25"/>
      <stop offset="1" stop-color="#07110f" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="8" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="grainFilter" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="11"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="table" tableValues="0 .17"/></feComponentTransfer>
    </filter>
  `;

  const ART = {
    bedroom() {
      return `
        <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice">
          <defs>${COMMON_DEFS}
            <linearGradient id="floorB" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0b1714"/><stop offset="1" stop-color="#020605"/></linearGradient>
            <linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#294a49"/><stop offset="1" stop-color="#09191b"/></linearGradient>
          </defs>
          <rect width="1000" height="640" fill="url(#wallpaper)"/>
          <rect y="442" width="1000" height="198" fill="url(#floorB)"/>
          <path d="M0 442H1000M0 505L1000 474M0 573L1000 528M184 442L94 640M526 442L492 640M832 442L924 640" fill="none" stroke="#2a3a36" stroke-width="2" opacity=".72"/>
          <rect width="1000" height="640" fill="url(#hatch)" opacity=".7"/>

          <!-- 高窗与风向罗盘 -->
          <g transform="translate(665 60)">
            <path d="M0 344V108C0 25 106 0 106 0S212 25 212 108V344Z" fill="#0a1212" stroke="#425750" stroke-width="8"/>
            <path d="M15 330V112C15 44 106 18 106 18S197 44 197 112V330Z" fill="url(#skyB)" stroke="#1c2e2b" stroke-width="4"/>
            <circle cx="145" cy="86" r="40" fill="#d2d1b2" opacity=".28"/>
            <circle cx="145" cy="86" r="25" fill="#d2d1b2" opacity=".34"/>
            <path d="M106 18V330M15 168H197M15 260H197" stroke="#07100e" stroke-width="7"/>
            <rect x="15" y="18" width="182" height="312" fill="url(#rain)" opacity=".88"/>
            <path d="M23 328C47 269 78 249 105 214C137 260 169 281 190 328Z" fill="#07100f" opacity=".7"/>
          </g>
          <g transform="translate(900 74)">
            <rect width="66" height="222" rx="3" fill="#091411" stroke="#738172" stroke-opacity=".55" stroke-width="2"/>
            <g fill="none" stroke="#d0a44e" stroke-width="2.5">
              <path d="M42 25c-9 1-13 8-10 15c3 7 12 8 18 4c-7 1-12-5-10-12c1-3 2-5 2-7z"/>
              <path d="M18 73h29c7 0 8-9 1-9c-2 0-4 1-5 3c-7-5-16-2-17 6z"/>
              <path d="M37 107L22 129h11l-3 16l16-23H35z"/>
              <circle cx="36" cy="185" r="9"/><path d="M36 170v8M36 192v8M21 185h8M43 185h8M26 175l6 6M40 189l6 6M46 175l-6 6M32 189l-6 6"/>
            </g>
            <path d="M33 49l3 5 3-5M33 89l3 5 3-5M33 147l3 5 3-5" fill="none" stroke="#8bc8b2" stroke-width="2"/>
          </g>
          <circle cx="875" cy="252" r="112" fill="url(#glowMint)" opacity=".22"/>

          <!-- 床 -->
          <g id="bed">
            <path d="M40 483V276C40 229 67 211 103 211H310V483Z" fill="#111d1a" stroke="#53645d" stroke-width="4"/>
            <path d="M61 328H307V434H61Z" fill="#31463e" stroke="#859187" stroke-opacity=".38" stroke-width="3"/>
            <path d="M67 335C120 304 174 328 220 310C263 294 287 316 308 303V381H67Z" fill="#a99e81" opacity=".75"/>
            <path d="M95 349C149 327 213 354 274 334" fill="none" stroke="#5a685f" stroke-width="4"/>
            <path d="M50 435H342V502H50Z" fill="#0b1513" stroke="#4b5b55" stroke-width="4"/>
            <path d="M64 502V605M323 502V605" stroke="#3e4d47" stroke-width="19"/>
            <path d="M53 482H340" stroke="#7b8a80" stroke-opacity=".35" stroke-width="3"/>
          </g>

          <!-- 外套 -->
          <g transform="translate(376 182)">
            <path d="M18 17H108" stroke="#66746b" stroke-width="7"/>
            <path d="M55 17C50 40 43 58 28 80L7 224L42 242L57 113L68 113L83 242L122 225L102 79C86 57 79 39 74 17H55Z" fill="#223a34" stroke="#7e9389" stroke-width="3"/>
            <path d="M57 65L64 105L72 65M58 113L57 225" fill="none" stroke="#101d1a" stroke-width="4"/>
            <path d="M31 128L102 131" stroke="#0c1614" stroke-width="6"/>
            <circle cx="42" cy="131" r="4" fill="#d0a44e"/>
          </g>

          <!-- 洗脸盆与镜子 -->
          <g transform="translate(426 285)">
            <ellipse cx="78" cy="185" rx="90" ry="18" fill="#030706" opacity=".6"/>
            <path d="M40 143H116L128 205H28Z" fill="#0f1c19" stroke="#829187" stroke-width="4"/>
            <path d="M25 135C25 119 131 119 131 135C131 153 25 153 25 135Z" fill="#58706b" stroke="#a5b3a6" stroke-width="3"/>
            <ellipse cx="78" cy="134" rx="45" ry="10" fill="#1d3534"/>
            <path d="M43 143V219M113 143V219" stroke="#3e514b" stroke-width="8"/>
            <path d="M20 48C20 -15 137 -15 137 48V124H20Z" fill="#0b1514" stroke="#8a7a56" stroke-width="9"/>
            <path d="M31 48C31 1 126 1 126 48V114H31Z" fill="#172c2a"/>
            <path d="M78 20C56 20 43 42 44 68C45 89 58 102 78 103C98 102 111 89 112 68C113 42 100 20 78 20Z" fill="#6f7d75" opacity=".72"/>
            <circle cx="66" cy="61" r="3" fill="#0b1211"/><circle cx="90" cy="61" r="3" fill="#0b1211"/>
            <path d="M66 85C74 89 82 89 90 85" stroke="#1a2421" stroke-width="2"/>
          </g>

          <!-- 小桌与烛光 -->
          <g>
            <circle cx="874" cy="513" r="105" fill="url(#glowGold)" opacity=".68"/>
            <path d="M831 468H930L948 531H813Z" fill="#0d1715" stroke="#59675f" stroke-width="3"/>
            <path d="M841 531V600M924 531V600" stroke="#36453f" stroke-width="10"/>
            <rect x="875" y="440" width="16" height="67" fill="#b2a37f"/>
            <path d="M883 440C868 424 878 413 883 398C893 414 898 426 883 440Z" fill="#ffdc8b" filter="url(#soft)"/>
          </g>
          <rect width="1000" height="640" filter="url(#grainFilter)" opacity=".12"/>
        </svg>
      `;
    },

    archive() {
      return `
        <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice">
          <defs>${COMMON_DEFS}
            <linearGradient id="floorA" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#15221e"/><stop offset="1" stop-color="#030706"/></linearGradient>
          </defs>
          <rect width="1000" height="640" fill="url(#wallpaper)"/>
          <rect y="472" width="1000" height="168" fill="url(#floorA)"/>
          <path d="M0 472H1000M0 545L1000 522M0 606L1000 575M240 472L165 640M744 472L822 640" fill="none" stroke="#34423c" stroke-width="2" opacity=".7"/>
          <rect width="1000" height="640" fill="url(#hatch)"/>

          <!-- 左侧书架 -->
          <g transform="translate(34 70)">
            <rect width="252" height="490" fill="#0a1311" stroke="#4b5c55" stroke-width="5"/>
            <path d="M10 107H242M10 229H242M10 351H242M10 473H242" stroke="#53635d" stroke-width="6"/>
            <g stroke-width="3">
              <rect x="25" y="25" width="28" height="78" fill="#30473e"/><rect x="59" y="17" width="23" height="86" fill="#7e3c31"/><rect x="89" y="31" width="34" height="72" fill="#8f7d50"/><rect x="130" y="19" width="24" height="84" fill="#2e5156"/><rect x="161" y="34" width="31" height="69" fill="#5b4a35"/><rect x="199" y="24" width="23" height="79" fill="#394234"/>
              <rect x="22" y="138" width="34" height="84" fill="#594735"/><rect x="62" y="150" width="23" height="72" fill="#29453f"/><rect x="91" y="129" width="30" height="93" fill="#873a30"/><rect x="128" y="143" width="25" height="79" fill="#726242"/><rect x="161" y="135" width="36" height="87" fill="#24383a"/><rect x="203" y="154" width="24" height="68" fill="#4d543d"/>
              <rect x="28" y="276" width="22" height="71" fill="#6f3d33"/><rect x="55" y="261" width="34" height="86" fill="#2e4e47"/><rect x="98" y="281" width="25" height="66" fill="#8b774b"/><rect x="130" y="255" width="27" height="92" fill="#293b3d"/><rect x="165" y="270" width="34" height="77" fill="#4d3f32"/><rect x="207" y="286" width="22" height="61" fill="#5b633e"/>
            </g>
          </g>

          <!-- 中间便笺板 -->
          <g transform="translate(352 53)">
            <rect width="218" height="156" rx="4" fill="#1b211c" stroke="#857858" stroke-width="9"/>
            <rect x="15" y="15" width="188" height="126" fill="#c2b38e"/>
            <path d="M36 37H181M36 52H160M36 76H176M36 91H149M36 111H184" stroke="#4b4031" stroke-width="3" opacity=".66"/>
            <path d="M38 105C62 84 89 123 113 94S157 92 180 105" fill="none" stroke="#963c31" stroke-width="3"/>
            <circle cx="106" cy="7" r="5" fill="#b33d31"/>
          </g>
          <circle cx="461" cy="126" r="118" fill="url(#glowGold)" opacity=".2"/>

          <!-- 书桌 -->
          <g transform="translate(246 358)">
            <path d="M0 82L90 35H490L548 82Z" fill="#26352f" stroke="#75817a" stroke-width="4"/>
            <path d="M0 82H548V246H0Z" fill="#101916" stroke="#56645e" stroke-width="4"/>
            <path d="M286 82V246M18 154H546M48 246V334M500 246V334" stroke="#51615a" stroke-width="4"/>
            <rect x="91" y="104" width="128" height="27" fill="#17231f" stroke="#7d735a" stroke-width="3"/>
            <circle cx="155" cy="117" r="5" fill="#d0a44e"/>
            <rect x="331" y="103" width="118" height="28" fill="#17231f" stroke="#7d735a" stroke-width="3"/>
            <circle cx="390" cy="117" r="5" fill="#d0a44e"/>
          </g>

          <!-- 实验备忘与解剖图 -->
          <g transform="translate(114 398) rotate(-5)">
            <path d="M0 0H172L204 111L24 132Z" fill="#c4b58e" stroke="#e1d6b8" stroke-opacity=".4" stroke-width="2"/>
            <path d="M25 28H128M29 48H145M33 68H130M38 89H154" stroke="#514432" stroke-width="3" opacity=".68"/>
            <path d="M142 83C153 66 172 72 180 91C162 99 150 95 142 83Z" fill="#974035" opacity=".7"/>
          </g>

          <!-- 标本柜 -->
          <g transform="translate(646 104)">
            <rect width="258" height="392" fill="#07110f" stroke="#5c6d65" stroke-width="6"/>
            <path d="M129 0V392" stroke="#52625c" stroke-width="5"/>
            <rect x="20" y="28" width="85" height="140" fill="#11201d" stroke="#76847c" stroke-opacity=".48" stroke-width="2"/>
            <rect x="153" y="28" width="85" height="140" fill="#11201d" stroke="#76847c" stroke-opacity=".48" stroke-width="2"/>
            <rect x="20" y="200" width="224" height="158" fill="#0c1714" stroke="#76847c" stroke-opacity=".48" stroke-width="2"/>
            <g fill="none" stroke="#d0a44e" stroke-width="2.5">
              <circle cx="62" cy="74" r="25"/><path d="M48 74h28M62 60v28"/>
              <circle cx="196" cy="74" r="25"/><path d="M181 82l15-22l15 22z"/>
              <circle cx="62" cy="274" r="25"/><path d="M62 255v38M46 274h32"/>
              <circle cx="196" cy="274" r="25"/><path d="M180 282c10-22 22-22 32 0M196 260v20"/>
            </g>
            <g fill="#72aeba" opacity=".78"><path d="M37 334H87V349H37Z"/><path d="M108 342H162V354H108Z"/></g>
            <path d="M102 367h55" stroke="#8bc8b2" stroke-width="5" opacity=".5"/>
            <circle cx="130" cy="10" r="5" fill="#d0a44e"/>
          </g>
          <circle cx="646" cy="211" r="125" fill="url(#glowMint)" opacity=".16"/>
          <rect width="1000" height="640" filter="url(#grainFilter)" opacity=".12"/>
        </svg>
      `;
    },

    cellar() {
      return `
        <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice">
          <defs>${COMMON_DEFS}
            <linearGradient id="stoneFloor" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#101c1a"/><stop offset="1" stop-color="#020505"/></linearGradient>
          </defs>
          <rect width="1000" height="640" fill="url(#brick)"/>
          <rect y="460" width="1000" height="180" fill="url(#stoneFloor)"/>
          <path d="M0 460H1000M0 528L1000 508M0 600L1000 570M180 460L95 640M502 460L472 640M817 460L905 640" fill="none" stroke="#32403d" stroke-width="2"/>
          <ellipse cx="500" cy="530" rx="470" ry="96" fill="#020605" opacity=".54"/>
          <rect width="1000" height="640" fill="url(#hatch)"/>

          <!-- 拱顶 -->
          <path d="M50 460V180C50 26 950 26 950 180V460" fill="none" stroke="#334541" stroke-width="16" opacity=".8"/>
          <path d="M76 456V184C76 57 924 57 924 184V456" fill="none" stroke="#101b19" stroke-width="30" opacity=".9"/>

          <!-- 风暴钟柜 -->
          <g transform="translate(132 88)">
            <path d="M0 274V104C0 47 98 0 145 0S290 47 290 104V274Z" fill="#0a1412" stroke="#61716a" stroke-width="6"/>
            <circle cx="145" cy="119" r="91" fill="#07100f" stroke="#8c7b57" stroke-width="12"/>
            <g fill="none" stroke="#c8a052" stroke-width="3">
              <circle cx="145" cy="119" r="64"/>
              <path d="M145 28v18M145 192v18M54 119h18M218 119h18M81 55l13 13M196 170l13 13M209 55l-13 13M94 170l-13 13"/>
              <path d="M145 119L179 78M145 119L112 137" stroke-width="7" stroke-linecap="round"/>
              <circle cx="145" cy="119" r="9" fill="#d0a44e"/>
            </g>
            <g fill="#0e1c19" stroke="#62716a" stroke-width="3"><circle cx="74" cy="238" r="24"/><circle cx="145" cy="238" r="24"/><circle cx="216" cy="238" r="24"/><circle cx="251" cy="238" r="18"/></g>
          </g>
          <circle cx="277" cy="207" r="128" fill="url(#glowGold)" opacity=".18"/>

          <!-- 木桶与水泵 -->
          <g transform="translate(45 325)">
            <ellipse cx="92" cy="204" rx="102" ry="21" fill="#020505" opacity=".7"/>
            <path d="M23 80C23 42 161 42 161 80V173C161 211 23 211 23 173Z" fill="#17251f" stroke="#738078" stroke-width="5"/>
            <ellipse cx="92" cy="80" rx="69" ry="24" fill="#29423c" stroke="#9baa9e" stroke-width="3"/>
            <ellipse cx="92" cy="83" rx="52" ry="15" fill="#173b3a"/>
            <path d="M26 112C57 126 126 126 158 112M26 158C57 172 126 172 158 158" fill="none" stroke="#8a7853" stroke-width="8"/>
            <path d="M92 74V23C92 3 130 3 130 23V98" fill="none" stroke="#7a8981" stroke-width="11" stroke-linecap="round"/>
            <path d="M126 93H140V116H126Z" fill="#b34e3e"/>
            <path d="M9 191H174" stroke="#8b7956" stroke-width="11"/>
          </g>
          <circle cx="137" cy="422" r="86" fill="url(#glowBlue)" opacity=".15"/>

          <!-- 炉子 -->
          <g transform="translate(442 300)">
            <ellipse cx="101" cy="242" rx="125" ry="27" fill="#020404" opacity=".8"/>
            <path d="M26 87C26 23 176 23 176 87V216H26Z" fill="#0b1211" stroke="#596861" stroke-width="6"/>
            <ellipse cx="101" cy="87" rx="75" ry="32" fill="#1a2522" stroke="#76827b" stroke-width="4"/>
            <path d="M67 68H135V151H67Z" fill="#030606" stroke="#59655f" stroke-width="5"/>
            <path d="M84 141C71 117 90 106 89 86C112 104 123 123 108 145Z" fill="#a54232" opacity=".43"/>
            <path d="M31 169H171M55 218V244M148 218V244" stroke="#4d5b55" stroke-width="7"/>
            <path d="M100 42V0H170C170 27 143 37 128 42" fill="none" stroke="#68756f" stroke-width="10"/>
          </g>
          <ellipse cx="543" cy="437" rx="95" ry="45" fill="#b84631" opacity=".07"/>

          <!-- 实验室铁门 -->
          <g transform="translate(744 212)">
            <path d="M14 327V124C14 28 107 0 107 0S200 28 200 124V327Z" fill="#07100f" stroke="#586861" stroke-width="8"/>
            <path d="M32 313V130C32 52 107 23 107 23S182 52 182 130V313Z" fill="#10201c" stroke="#2f4640" stroke-width="4"/>
            <path d="M107 23V313M51 164H163M51 245H163" stroke="#07100f" stroke-width="8"/>
            <circle cx="148" cy="215" r="15" fill="#141d1a" stroke="#c09a50" stroke-width="5"/>
            <circle cx="148" cy="215" r="4" fill="#d0a44e"/>
            <path d="M75 91H139V127H75Z" fill="#0a1412" stroke="#8c7b57" stroke-width="2"/>
            <path d="M88 108H126M95 118H119" stroke="#8bc8b2" stroke-width="2"/>
          </g>
          <circle cx="852" cy="316" r="130" fill="url(#glowBlue)" opacity=".16"/>
          <rect width="1000" height="640" filter="url(#grainFilter)" opacity=".13"/>
        </svg>
      `;
    },

    lab() {
      const awake = state.flags.awake;
      return `
        <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice">
          <defs>${COMMON_DEFS}
            <linearGradient id="labWall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#12251f"/><stop offset="1" stop-color="#040a09"/></linearGradient>
            <linearGradient id="tableL" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#32473f"/><stop offset="1" stop-color="#080f0d"/></linearGradient>
            <linearGradient id="clothL" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c6c0aa"/><stop offset=".44" stop-color="#7c8378"/><stop offset="1" stop-color="#303d39"/></linearGradient>
            <radialGradient id="skyL" cx="50%" cy="28%" r="62%"><stop stop-color="#83b9b4" stop-opacity=".35"/><stop offset="1" stop-color="#07110f" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="1000" height="640" fill="url(#labWall)"/>
          <rect width="1000" height="640" fill="url(#hatch)"/>
          <circle cx="430" cy="238" r="330" fill="url(#skyL)" opacity=".55"/>

          <!-- 高窗 -->
          <g transform="translate(232 49)">
            <path d="M0 352V108C0 28 94 0 94 0S188 28 188 108V352Z" fill="#07100f" stroke="#3e544e" stroke-width="7"/>
            <path d="M14 338V113C14 47 94 19 94 19S174 47 174 113V338Z" fill="#183031"/>
            <path d="M94 19V338M14 128H174M14 218H174M14 292H174" stroke="#07100f" stroke-width="7"/>
            <rect x="14" y="19" width="160" height="319" fill="url(#rain)" opacity=".92"/>
            <path d="M25 336C49 277 73 252 96 225C123 260 151 288 165 336Z" fill="#081312" opacity=".68"/>
          </g>
          <g transform="translate(516 65)">
            <path d="M0 334V103C0 27 82 0 82 0S164 27 164 103V334Z" fill="#07100f" stroke="#3e544e" stroke-width="7"/>
            <path d="M13 321V108C13 44 82 18 82 18S151 44 151 108V321Z" fill="#142b2d"/>
            <path d="M82 18V321M13 124H151M13 213H151M13 283H151" stroke="#07100f" stroke-width="6"/>
            <rect x="13" y="18" width="138" height="303" fill="url(#rain)" opacity=".72"/>
          </g>

          <!-- 左侧电流装置 -->
          <g transform="translate(50 238)">
            <ellipse cx="105" cy="298" rx="137" ry="31" fill="#020505" opacity=".8"/>
            <rect x="20" y="220" width="178" height="77" rx="4" fill="#15231f" stroke="#6a7a72" stroke-width="4"/>
            <circle cx="56" cy="259" r="10" fill="#d0a44e"/><circle cx="108" cy="259" r="10" fill="#8bc8b2"/><circle cx="160" cy="259" r="10" fill="#d0a44e"/>
            <path d="M39 218V105C39 56 68 37 105 37S171 56 171 105V218" fill="none" stroke="#8c9890" stroke-width="7"/>
            <path d="M61 218V113C61 77 80 60 105 60S149 77 149 113V218" fill="none" stroke="#a0aaa2" stroke-width="5"/>
            <path d="M30 185C60 165 77 197 108 177S153 165 183 184M30 163C60 143 77 175 108 155S153 143 183 162" fill="none" stroke="#c79742" stroke-width="6"/>
            <path d="M105 37C87 -9 137 -13 121 -49M105 37C67 -1 85 -27 59 -42M105 37C146 -5 128 -29 158 -40" fill="none" stroke="#8bd4cf" stroke-width="3" opacity=".8" filter="url(#soft)"/>
            <rect x="3" y="0" width="200" height="58" rx="3" fill="#0a1311" stroke="#5f7068" stroke-width="4"/>
            <circle cx="105" cy="29" r="12" fill="#07100f" stroke="#8bd4cf" stroke-width="3"/>
          </g>
          <circle cx="154" cy="310" r="130" fill="url(#glowBlue)" opacity=".26"/>

          <!-- 石台 -->
          <g transform="translate(180 310)">
            <ellipse cx="326" cy="218" rx="350" ry="58" fill="#020404" opacity=".72"/>
            <path d="M42 128L172 37H490L640 128Z" fill="url(#tableL)" stroke="#718078" stroke-width="4"/>
            <path d="M78 128H610V193H78Z" fill="#0a1210" stroke="#43534d" stroke-width="4"/>
            <path d="M109 193L74 300M580 193L614 300M205 193L221 268M498 193L484 268" stroke="#31413c" stroke-width="20"/>
            <path d="M105 145H584" stroke="#9da89f" stroke-opacity=".22" stroke-width="2"/>
            ${awake ? `
              <path d="M196 114C254 71 339 50 394 93C449 135 509 135 561 109L512 69C463 86 423 59 382 62C328 67 291 43 235 76Z" fill="#778078" opacity=".45"/>
              <path d="M240 112C347 140 475 139 554 110" fill="none" stroke="#c9c3ad" stroke-opacity=".35" stroke-width="3" stroke-dasharray="8 10"/>
            ` : `
              <g>
                <path d="M172 124C208 84 274 52 326 29C345 -19 392 -37 440 -24C482 -12 514 14 531 56C583 72 615 101 649 124C554 97 277 96 172 124Z" fill="url(#clothL)" stroke="#d0cab5" stroke-opacity=".46" stroke-width="3"/>
                <g fill="none" stroke="#2c3835" stroke-opacity=".62" stroke-width="3">
                  <path d="M287 76C368 106 488 109 578 78M236 108C352 135 493 136 609 108M357 32C376 61 374 94 348 119M466 31C443 64 451 98 484 118M329 91C371 72 418 68 466 75"/>
                </g>
              </g>
            `}
          </g>
          <circle cx="502" cy="354" r="170" fill="url(#glowMint)" opacity="${awake ? ".09" : ".16"}"/>

          <!-- 实验记录桌 -->
          <g transform="translate(745 414)">
            <path d="M0 48L59 15H223L258 48Z" fill="#1a2924" stroke="#65746d" stroke-width="3"/>
            <path d="M0 48H258V125H0Z" fill="#0b1512" stroke="#52615b" stroke-width="3"/>
            <path d="M26 125V205M232 125V205" stroke="#3c4c46" stroke-width="10"/>
            <path d="M29 20H177L198 43H40Z" fill="#c1b38f"/>
            <path d="M48 28H144M55 36H161" stroke="#5d4e39" stroke-width="2.5"/>
          </g>

          <!-- 标本架 -->
          <g transform="translate(800 122)">
            <path d="M0 0H166M15 0V297M151 0V297M15 99H151M15 198H151" fill="none" stroke="#53645d" stroke-width="6"/>
            <g fill="#15231f" stroke="#76867d" stroke-width="2">
              <path d="M31 95C35 48 55 30 75 25C96 30 116 48 120 95Z"/>
              <rect x="38" y="127" width="41" height="63" rx="3"/><rect x="91" y="143" width="42" height="47" rx="3"/>
              <path d="M41 283C50 230 66 210 80 210C94 210 110 230 119 283Z"/>
            </g>
            <g fill="#a53e32" opacity=".58"><ellipse cx="58" cy="151" rx="6" ry="10"/><ellipse cx="112" cy="163" rx="5" ry="9"/><circle cx="80" cy="245" r="8"/></g>
          </g>

          <!-- 烛台 -->
          <g>
            <circle cx="706" cy="480" r="95" fill="url(#glowGold)" opacity=".62"/>
            <rect x="696" y="456" width="17" height="72" fill="#b3a47e"/>
            <path d="M704 456C689 439 699 428 704 412C715 429 720 442 704 456Z" fill="#ffdc8a" filter="url(#soft)"/>
          </g>
          <rect width="1000" height="640" filter="url(#grainFilter)" opacity=".12"/>
        </svg>
      `;
    },

    lake() {
      const showFigure = state.flags.figureVisible;
      return `
        <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice">
          <defs>${COMMON_DEFS}
            <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#172c31"/><stop offset=".55" stop-color="#395556"/><stop offset="1" stop-color="#0a1517"/></linearGradient>
            <linearGradient id="lakeG" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1d3e42"/><stop offset="1" stop-color="#061012"/></linearGradient>
            <radialGradient id="stormGlow" cx="50%" cy="50%" r="50%"><stop stop-color="#c5e2d7" stop-opacity=".42"/><stop offset="1" stop-color="#56736e" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="1000" height="640" fill="url(#skyG)"/>
          <circle cx="528" cy="173" r="300" fill="url(#stormGlow)" opacity=".6"/>
          <g fill="#101f21" opacity=".88">
            <path d="M0 245L96 180L163 225L242 149L320 226L390 190L455 247Z"/>
            <path d="M540 250L640 167L702 210L790 131L868 204L944 164L1000 208V285H540Z"/>
          </g>
          <g fill="none" stroke="#d0a44e" stroke-opacity=".66" stroke-width="3">
            <path d="M546 70L604 35L577 91L641 55L612 111L672 90"/>
            <path d="M255 95L326 64L292 119L364 87"/>
          </g>
          <rect y="300" width="1000" height="235" fill="url(#lakeG)"/>
          <path d="M0 300C180 278 320 317 507 302C692 287 824 316 1000 292V329C810 346 671 321 503 334C309 348 174 311 0 334Z" fill="#3c5c5c" opacity=".5"/>
          <g fill="none" stroke="#8fb4ae" stroke-opacity=".16" stroke-width="2">
            <path d="M42 375C192 352 314 392 475 369S774 350 955 381"/>
            <path d="M3 433C184 411 366 450 553 425S809 411 982 439"/>
            <path d="M146 486C303 465 467 501 650 479S852 470 962 489"/>
          </g>

          <!-- 远处树丛与石像般的剪影 -->
          <path d="M1000 438V235C929 224 863 252 833 293C788 274 744 304 739 349C687 346 654 378 652 431Z" fill="#07110f" stroke="#263b37" stroke-width="4"/>
          ${showFigure ? `
            <g transform="translate(858 176)" fill="#020605" filter="url(#soft)">
              <circle cx="26" cy="19" r="16"/>
              <path d="M18 34C4 45 0 70 4 103L-5 181H54L44 103C48 68 42 44 31 34Z"/>
              <circle cx="20" cy="18" r="2.5" fill="#e2c367"/><circle cx="32" cy="18" r="2.5" fill="#e2c367"/>
            </g>
          ` : ""}

          <!-- 左侧铁门与守门人窗口 -->
          <g transform="translate(32 174)">
            <path d="M0 294V92C0 25 73 0 146 0S292 25 292 92V294Z" fill="#07110f" stroke="#52625c" stroke-width="7"/>
            <path d="M19 280V98C19 43 73 20 146 20S273 43 273 98V280Z" fill="#111f1b" stroke="#2d423d" stroke-width="4"/>
            <path d="M146 20V280M19 156H273" stroke="#07110f" stroke-width="8"/>
            <rect x="78" y="82" width="137" height="75" fill="#050b0a" stroke="#847758" stroke-width="4"/>
            <circle cx="133" cy="116" r="15" fill="#66736c"/>
            <path d="M109 153C115 130 151 130 158 153" fill="#46564f"/>
          </g>

          <!-- 芦苇 -->
          <g fill="none" stroke="#263f38" stroke-width="5" stroke-linecap="round">
            <path d="M413 536C419 456 397 407 405 362M448 539C450 461 477 418 468 371M486 533C480 459 461 426 476 391M515 535C530 470 511 427 530 390M548 531C541 476 566 438 551 402"/>
            <path d="M403 362l-11-31M468 371l12-34M476 391l-13-29M530 390l13-34M551 402l-8-31" stroke-width="12"/>
          </g>

          <!-- 沿岸泥地与踏石 -->
          <path d="M0 495C168 460 305 478 434 510C561 542 719 536 1000 472V640H0Z" fill="#08110f" stroke="#344640" stroke-width="4"/>
          <g fill="#253630" stroke="#5c6b61" stroke-width="2">
            <ellipse cx="213" cy="576" rx="78" ry="27"/><ellipse cx="348" cy="611" rx="89" ry="24"/>
            <ellipse cx="118" cy="628" rx="65" ry="20"/>
          </g>
          <g fill="#08110f">
            <path d="M276 565c13-12 27-12 40 0c-4 22-15 34-31 43c-15-16-18-27-9-43z"/>
            <path d="M299 585c19-14 37-10 49 5c-7 21-21 30-42 35c-12-17-14-28-7-40z"/>
          </g>

          <!-- 捞起遗体的帆布与船 -->
          <g transform="translate(585 465)">
            <path d="M0 93C40 56 128 47 206 91L176 132H31Z" fill="#77796d" stroke="#c3c0a9" stroke-width="3"/>
            <path d="M46 93C79 72 119 76 159 96" fill="none" stroke="#333d39" stroke-width="3"/>
            <path d="M-13 134H245L210 177H26Z" fill="#182720" stroke="#66736b" stroke-width="3"/>
          </g>
          <rect width="1000" height="640" fill="url(#rain)" opacity=".55"/>
          <rect width="1000" height="640" filter="url(#grainFilter)" opacity=".14"/>
        </svg>
      `;
    },

    court() {
      return `
        <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice">
          <defs>${COMMON_DEFS}
            <linearGradient id="courtWall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#253128"/><stop offset="1" stop-color="#0a0e0c"/></linearGradient>
            <linearGradient id="bench" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#403b2d"/><stop offset="1" stop-color="#171711"/></linearGradient>
          </defs>
          <rect width="1000" height="640" fill="url(#courtWall)"/>
          <rect width="1000" height="640" fill="url(#hatch)"/>

          <!-- 高窗 -->
          <g opacity=".62">
            <path d="M74 344V95C74 30 142 0 142 0S210 30 210 95V344Z" fill="#0a1212" stroke="#5c665c" stroke-width="7"/>
            <path d="M790 344V95C790 30 858 0 858 0S926 30 926 95V344Z" fill="#0a1212" stroke="#5c665c" stroke-width="7"/>
            <rect x="88" y="22" width="108" height="308" fill="url(#rain)" opacity=".42"/>
            <rect x="804" y="22" width="108" height="308" fill="url(#rain)" opacity=".36"/>
          </g>

          <!-- 法官席 -->
          <g transform="translate(292 86)">
            <path d="M0 174L70 54H346L416 174Z" fill="#141c18" stroke="#706b55" stroke-width="5"/>
            <path d="M35 174H381V320H35Z" fill="#0d1512" stroke="#514f3e" stroke-width="4"/>
            <path d="M112 174V320M304 174V320" stroke="#514f3e" stroke-width="4"/>
            <circle cx="208" cy="92" r="38" fill="#0a110f" stroke="#776f57" stroke-width="5"/>
            <path d="M182 111C190 69 226 69 234 111" fill="#29342e"/>
            <path d="M186 48L163 94M230 48L253 94" stroke="#d0a44e" stroke-width="4"/>
          </g>

          <!-- 后墙天平与十字 -->
          <g transform="translate(474 24)" fill="none" stroke="#b59a5b" stroke-width="4">
            <path d="M30 46V0M7 15H53M7 15L0 34H14ZM53 15L46 34H60Z"/>
          </g>

          <!-- 中央证据板 -->
          <g transform="translate(354 237)">
            <rect width="292" height="215" rx="4" fill="#111713" stroke="#9a8256" stroke-width="11"/>
            <rect x="18" y="18" width="256" height="179" fill="#b2a27e"/>
            <g fill="#d8ccb0" stroke="#5e4c34" stroke-width="2">
              <rect x="34" y="34" width="66" height="72" transform="rotate(-4 34 34)"/>
              <rect x="112" y="29" width="69" height="79" transform="rotate(3 112 29)"/>
              <rect x="194" y="37" width="64" height="71" transform="rotate(-2 194 37)"/>
              <rect x="48" y="119" width="77" height="63" transform="rotate(2 48 119)"/>
              <rect x="146" y="123" width="80" height="59" transform="rotate(-3 146 123)"/>
            </g>
            <g fill="none" stroke="#8f342b" stroke-width="3">
              <path d="M48 55H84M49 69H88M126 51L160 57M204 58L238 55M65 141H103M160 145L206 139"/>
              <path d="M34 34L100 106M112 29L181 108M194 37L258 108" opacity=".44"/>
            </g>
            <circle cx="146" cy="7" r="5" fill="#b53f33"/>
          </g>
          <circle cx="501" cy="342" r="160" fill="url(#glowGold)" opacity=".13"/>

          <!-- 证人席与贾斯汀 -->
          <g transform="translate(680 371)">
            <path d="M0 143H232V254H0Z" fill="url(#bench)" stroke="#766f58" stroke-width="4"/>
            <path d="M31 143V0H201V143M31 54H201" fill="none" stroke="#756d56" stroke-width="10"/>
            <circle cx="117" cy="42" r="31" fill="#9a9381" stroke="#494b43" stroke-width="3"/>
            <path d="M83 54C90 5 144 5 151 54" fill="#302f2b"/>
            <path d="M76 150C82 95 151 95 160 150Z" fill="#564d40"/>
            <circle cx="106" cy="44" r="3" fill="#111512"/><circle cx="128" cy="44" r="3" fill="#111512"/>
            <path d="M108 60C114 63 121 63 127 60" fill="none" stroke="#2d2e29" stroke-width="2"/>
          </g>

          <!-- 维克多的座位 -->
          <g transform="translate(92 380)">
            <path d="M0 137H210V232H0Z" fill="url(#bench)" stroke="#6e6854" stroke-width="4"/>
            <path d="M22 137V28H186V137M22 71H186" fill="none" stroke="#69634f" stroke-width="9"/>
            <circle cx="107" cy="54" r="28" fill="#857f71"/>
            <path d="M79 55C82 16 131 15 136 55" fill="#1e2421"/>
            <path d="M74 140C81 92 139 92 146 140Z" fill="#263c35"/>
          </g>
          <rect width="1000" height="640" filter="url(#grainFilter)" opacity=".13"/>
        </svg>
      `;
    },

    alps() {
      return `
        <svg viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="skyM" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fa7a3"/><stop offset=".5" stop-color="#c7c9b9"/><stop offset="1" stop-color="#667d79"/></linearGradient>
            <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d4d5c7"/><stop offset=".55" stop-color="#748b89"/><stop offset="1" stop-color="#263d3e"/></linearGradient>
            <radialGradient id="coldSun" cx="50%" cy="50%" r="50%"><stop stop-color="#f0e8c7" stop-opacity=".8"/><stop offset="1" stop-color="#d7d6c0" stop-opacity="0"/></radialGradient>
            <filter id="mGrain"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="16"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 .16"/></feComponentTransfer></filter>
          </defs>
          <rect width="1000" height="640" fill="url(#skyM)"/>
          <circle cx="772" cy="116" r="215" fill="url(#coldSun)" opacity=".58"/>
          <circle cx="772" cy="116" r="63" fill="#dedcc4" opacity=".55"/>
          <g fill="#607674" opacity=".62">
            <path d="M0 327L111 225L183 278L294 130L412 293L483 231L569 329Z"/>
            <path d="M508 330L642 184L725 278L807 172L897 264L1000 190V370H508Z"/>
          </g>
          <g fill="#d0d2c4" opacity=".72">
            <path d="M294 130L248 196L281 186L302 217L329 185L355 199Z"/>
            <path d="M642 184L604 231L641 218L664 251L688 222L713 237Z"/>
            <path d="M807 172L775 218L805 207L823 232L844 204L863 219Z"/>
          </g>
          <path d="M0 418L135 302L234 382L347 272L476 405L576 318L706 420L832 302L1000 415V640H0Z" fill="#6b8280" stroke="#344e4e" stroke-width="3"/>
          <path d="M0 461L162 372L293 455L432 344L579 466L724 369L877 457L1000 396V640H0Z" fill="url(#ice)" stroke="#d4d5c6" stroke-opacity=".6" stroke-width="4"/>
          <g fill="none" stroke="#385353" stroke-opacity=".45" stroke-width="3">
            <path d="M0 525C176 455 303 550 477 497S776 455 1000 522"/>
            <path d="M0 584C202 519 367 605 544 559S818 523 1000 578"/>
            <path d="M315 454L279 566M445 398L425 532M650 430L686 552M824 423L785 533"/>
          </g>
          <ellipse cx="578" cy="551" rx="340" ry="59" fill="#07110f" opacity=".37"/>

          <!-- 远处微小的人类维克多与巨大的造物 -->
          <g transform="translate(542 342)">
            <circle cx="35" cy="27" r="23" fill="#050a09"/>
            <path d="M22 51C3 62 0 98 8 144L-11 239H82L65 144C71 99 62 62 46 51Z" fill="#050a09"/>
            <circle cx="28" cy="25" r="3" fill="#e1bd63"/><circle cx="43" cy="25" r="3" fill="#e1bd63"/>
            <path d="M22 43C29 47 39 47 46 43" fill="none" stroke="#a83b2e" stroke-width="3"/>
          </g>
          <g transform="translate(182 387)">
            <circle cx="28" cy="20" r="14" fill="#151e1b"/>
            <path d="M17 35C7 45 5 72 9 100L1 155H52L47 100C48 70 42 44 35 35Z" fill="#101815"/>
          </g>
          <rect width="1000" height="640" fill="#c6d3cc" opacity=".06"/>
          <rect width="1000" height="640" filter="url(#mGrain)" opacity=".15"/>
        </svg>
      `;
    }
  };

  const els = {
    titleScreen: $("#titleScreen"),
    startButton: $("#startButton"),
    continueButton: $("#continueButton"),
    premiseButton: $("#premiseButton"),
    titleSoundButton: $("#titleSoundButton"),
    introScreen: $("#introScreen"),
    introKicker: $("#introKicker"),
    introTitle: $("#introTitle"),
    introText: $("#introText"),
    introProgress: $("#introProgress"),
    introNext: $("#introNext"),
    introSkip: $("#introSkip"),
    gameScreen: $("#gameScreen"),
    homeButton: $("#homeButton"),
    chapterChip: $("#chapterChip"),
    hintButton: $("#hintButton"),
    notebookButton: $("#notebookButton"),
    evidenceCount: $("#evidenceCount"),
    soundButton: $("#soundButton"),
    soundLabel: $("#soundLabel"),
    menuButton: $("#menuButton"),
    stage: $("#stage"),
    sceneArt: $("#sceneArt"),
    rainOverlay: $("#rainOverlay"),
    flashOverlay: $("#flashOverlay"),
    roomRail: $("#roomRail"),
    objectivePanel: $("#objectivePanel"),
    objectiveKicker: $("#objectiveKicker"),
    objectiveTitle: $("#objectiveTitle"),
    objectiveText: $("#objectiveText"),
    objectiveChecklist: $("#objectiveChecklist"),
    hotspotLayer: $("#hotspotLayer"),
    inventorySlots: $("#inventorySlots"),
    deselectButton: $("#deselectButton"),
    selectedBanner: $("#selectedBanner"),
    sceneCaption: $("#sceneCaption"),
    notebookDrawer: $("#notebookDrawer"),
    notebookClose: $("#notebookClose"),
    caseStamp: $("#caseStamp"),
    caseContent: $("#caseContent"),
    caseTabs: $$(".case-tab"),
    modalBackdrop: $("#modalBackdrop"),
    modalCard: $("#modalCard"),
    modalClose: $("#modalClose"),
    modalKicker: $("#modalKicker"),
    modalTitle: $("#modalTitle"),
    modalBody: $("#modalBody"),
    modalActions: $("#modalActions"),
    toast: $("#toast")
  };

  const WIRE_TARGET = [3, 10, 10, 12, 6, 10, 10, 9, 3, 10, 10, 12];
  const WIRE_START = [1, 1, 2, 0, 1, 2, 0, 0, 0, 0, 2, 3];
  const TRIAL_CARDS = [
    { id: "neck", text: "验尸记录：威廉颈部有尺寸异常的指压痕。", bucket: "fact" },
    { id: "locket", text: "贾斯汀口袋里发现了卡罗琳的肖像。", bucket: "fact" },
    { id: "figure", text: "维克多在闪电下看见异常高大的身影。", bucket: "fact" },
    { id: "murder", text: "威廉很可能死于巨人之手。", bucket: "inference" },
    { id: "plant", text: "巨人故意把肖像放进贾斯汀口袋。", bucket: "inference" },
    { id: "plot", text: "贾斯汀与巨人合谋杀害了威廉。", bucket: "unsupported" }
  ];

  function freshState() {
    return {
      version: 2,
      phase: "chapter1",
      scene: "bedroom",
      inventory: [],
      selected: null,
      flags: {},
      evidence: [],
      thoughts: [],
      puzzle: {
        symbolDials: [0, 0, 0],
        stormDials: [0, 0, 0, 0],
        machineSlots: { solution: false, electrode: false, timing_disc: false },
        wires: [...WIRE_START],
        trialAssignments: {},
        trialSelected: null
      },
      choices: {
        spoken: null,
        inner: null,
        journal: null,
        testimony: null,
        mountain: null
      },
      startedAt: Date.now(),
      elapsedBeforeSave: 0
    };
  }

  let state = freshState();
  let caseTab = "evidence";
  let modalEscHandler = null;
  let modalOnClose = null;
  let modalClosable = true;
  let toastTimer = null;
  let captionTimer = null;
  let introIndex = 0;
  let activeTransition = null;
  let lastTickAt = 0;
  let hintReveal = 0;

  class Soundscape {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.layers = {};
      this.enabled = true;
      this.volume = 0.72;
      this.currentScene = "bedroom";
      this.started = false;
    }

    async start() {
      if (this.started) {
        if (this.ctx?.state === "suspended" && this.enabled) await this.ctx.resume();
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? this.volume : 0;
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 15;
      compressor.ratio.value = 5;
      this.master.connect(compressor).connect(this.ctx.destination);

      const length = this.ctx.sampleRate * 4;
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let brown = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        brown = brown * 0.986 + white * 0.014;
        data[i] = white * 0.38 + brown * 1.75;
      }

      const makeNoiseLayer = (type, frequency, q, gainValue) => {
        const source = this.ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        const filter = this.ctx.createBiquadFilter();
        filter.type = type;
        filter.frequency.value = frequency;
        filter.Q.value = q;
        const gain = this.ctx.createGain();
        gain.gain.value = gainValue;
        const lfo = this.ctx.createOscillator();
        lfo.frequency.value = 0.08 + Math.random() * 0.11;
        const lfoGain = this.ctx.createGain();
        lfoGain.gain.value = gainValue * 0.22;
        lfo.connect(lfoGain).connect(gain.gain);
        lfo.start();
        source.connect(filter).connect(gain).connect(this.master);
        source.start();
        return { source, filter, gain };
      };

      this.layers.rain = makeNoiseLayer("highpass", 520, 0.35, 0.08);
      this.layers.wind = makeNoiseLayer("bandpass", 240, 0.7, 0.06);
      this.layers.hum = makeNoiseLayer("bandpass", 1200, 1.1, 0.015);

      const droneGain = this.ctx.createGain();
      droneGain.gain.value = 0.038;
      const droneFilter = this.ctx.createBiquadFilter();
      droneFilter.type = "lowpass";
      droneFilter.frequency.value = 260;
      this.layers.drone = [55, 82.41, 110].map((frequency, index) => {
        const oscillator = this.ctx.createOscillator();
        oscillator.type = index === 1 ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        oscillator.detune.value = index === 0 ? -7 : index === 2 ? 6 : 0;
        const gain = this.ctx.createGain();
        gain.gain.value = index === 0 ? 0.5 : 0.25;
        oscillator.connect(gain).connect(droneFilter);
        oscillator.start();
        return { oscillator, gain };
      });
      droneFilter.connect(droneGain).connect(this.master);
      this.layers.droneGain = droneGain;

      const glass = this.ctx.createOscillator();
      glass.type = "sine";
      glass.frequency.value = 622;
      const glassGain = this.ctx.createGain();
      glassGain.gain.value = 0;
      glass.connect(glassGain).connect(this.master);
      glass.start();
      this.layers.glass = { oscillator: glass, gain: glassGain };

      this.started = true;
      this.setScene(this.currentScene, true);
      if (this.ctx.state === "suspended" && this.enabled) await this.ctx.resume();
    }

    setScene(scene, immediate = false) {
      this.currentScene = scene;
      if (!this.ctx) return;
      const configs = {
        bedroom: { rain: .1, wind: .035, hum: .006, drone: .036, droneHz: [49, 73.4, 98], glass: 0 },
        archive: { rain: .055, wind: .025, hum: .009, drone: .03, droneHz: [55, 82.4, 110], glass: 0 },
        cellar: { rain: .028, wind: .07, hum: .005, drone: .045, droneHz: [43.65, 65.4, 87.3], glass: 0 },
        lab: { rain: .115, wind: .05, hum: .023, drone: .044, droneHz: [55, 77.8, 110], glass: 0 },
        lake: { rain: .19, wind: .12, hum: .003, drone: .035, droneHz: [49, 61.7, 98], glass: 0 },
        court: { rain: .022, wind: .018, hum: .004, drone: .028, droneHz: [58.3, 87.3, 116.5], glass: 0 },
        alps: { rain: 0, wind: .16, hum: .006, drone: .024, droneHz: [65.4, 98, 130.8], glass: .012 }
      };
      const config = configs[scene] || configs.bedroom;
      const time = this.ctx.currentTime;
      const smooth = immediate ? 0.01 : 0.8;
      this.layers.rain.gain.gain.setTargetAtTime(config.rain, time, smooth);
      this.layers.wind.gain.gain.setTargetAtTime(config.wind, time, smooth);
      this.layers.hum.gain.gain.setTargetAtTime(config.hum, time, smooth);
      this.layers.droneGain.gain.setTargetAtTime(config.drone, time, smooth);
      this.layers.drone.forEach((layer, i) => layer.oscillator.frequency.setTargetAtTime(config.droneHz[i], time, smooth));
      this.layers.glass.gain.gain.setTargetAtTime(config.glass, time, smooth);
    }

    setEnabled(enabled) {
      this.enabled = enabled;
      els.soundButton.setAttribute("aria-pressed", String(enabled));
      els.titleSoundButton.setAttribute("aria-pressed", String(enabled));
      els.titleSoundButton.textContent = `环境声音：${enabled ? "开" : "关"}`;
      els.soundLabel.textContent = enabled ? "声音" : "静音";
      if (!this.ctx || !this.master) return;
      this.master.gain.setTargetAtTime(enabled ? this.volume : 0, this.ctx.currentTime, 0.08);
      if (enabled && this.ctx.state === "suspended") this.ctx.resume();
    }

    setVolume(value) {
      this.volume = clamp(Number(value), 0, 1);
      if (this.ctx && this.master && this.enabled) {
        this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
      }
    }

    tone(frequency, duration = 0.12, type = "sine", gainValue = 0.045, endFrequency = null, delay = 0) {
      if (!this.ctx || !this.enabled) return;
      const start = this.ctx.currentTime + delay;
      const oscillator = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, start);
      if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      oscillator.connect(gain).connect(this.master);
      oscillator.start(start);
      oscillator.stop(start + duration + 0.03);
    }

    noiseBurst(duration = 0.16, gainValue = 0.08, frequency = 1300) {
      if (!this.ctx || !this.enabled) return;
      const length = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = frequency;
      const gain = this.ctx.createGain();
      gain.gain.value = gainValue;
      source.connect(filter).connect(gain).connect(this.master);
      source.start();
    }

    click() {
      this.tone(210, 0.055, "square", 0.022, 145);
    }

    tick() {
      const now = performance.now();
      if (now - lastTickAt < 45) return;
      lastTickAt = now;
      this.tone(170, 0.07, "sine", 0.03, 105);
    }

    pickup() {
      this.tone(392, 0.1, "sine", 0.045);
      this.tone(587.3, 0.13, "sine", 0.035, null, 0.08);
    }

    wrong() {
      this.tone(150, 0.16, "sawtooth", 0.035, 92);
      this.tone(112, 0.2, "triangle", 0.028, 76, 0.08);
    }

    unlock() {
      [329.6, 415.3, 493.9, 659.3].forEach((note, i) => this.tone(note, 0.22, "sine", 0.045, null, i * 0.085));
    }

    success() {
      [261.6, 329.6, 392, 523.3].forEach((note, i) => this.tone(note, 0.38, "sine", 0.05, null, i * 0.12));
      this.tone(130.8, 1.1, "triangle", 0.04, null, 0.15);
    }

    thunder() {
      if (!this.ctx || !this.enabled) return;
      const duration = 3.2;
      const length = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let v = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        v = v * 0.992 + white * 0.008;
        data[i] = (white * 0.22 + v * 5.4) * Math.pow(1 - i / length, 1.7);
      }
      const source = this.ctx.createBufferSource();
      source.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(320, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(65, this.ctx.currentTime + duration);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.55, this.ctx.currentTime + 0.07);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      source.connect(filter).connect(gain).connect(this.master);
      source.start();
    }

    electric() {
      this.noiseBurst(0.22, 0.13, 1850);
      this.tone(90, 0.34, "sawtooth", 0.035, 240);
    }

    heartbeat() {
      this.tone(68, 0.16, "sine", 0.11, 43);
      this.tone(59, 0.2, "sine", 0.085, 39, 0.23);
    }

    stinger() {
      this.tone(233.1, 0.5, "sawtooth", 0.026, 220);
      this.tone(246.9, 0.7, "sawtooth", 0.024, 233, 0.03);
      this.tone(73.4, 0.9, "triangle", 0.06, 49, 0.04);
    }
  }

  const audio = new Soundscape();

  function showToast(message) {
    clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.classList.add("show");
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }

  function showCaption(text, duration = 3900) {
    clearTimeout(captionTimer);
    els.sceneCaption.textContent = text;
    els.sceneCaption.hidden = false;
    els.sceneCaption.style.animation = "none";
    void els.sceneCaption.offsetWidth;
    els.sceneCaption.style.animation = "";
    captionTimer = setTimeout(() => {
      els.sceneCaption.hidden = true;
    }, duration);
  }

  function switchScreen(target) {
    $$(".screen").forEach(screen => screen.classList.toggle("is-active", screen === target));
  }

  function flash(strength = 1) {
    els.flashOverlay.classList.remove("flash");
    els.flashOverlay.style.opacity = String(clamp(strength - 1, 0, .3));
    void els.flashOverlay.offsetWidth;
    els.flashOverlay.classList.add("flash");
  }

  function openModal({ kicker = "", title = "", body = "", actions = [], closable = true, wide = false, onClose = null }) {
    clearTimeout(toastTimer);
    els.toast.classList.remove("show");
    els.modalKicker.textContent = kicker;
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = body;
    els.modalActions.innerHTML = "";
    els.modalCard.classList.toggle("wide", wide);
    els.modalClose.hidden = !closable;
    els.modalBackdrop.hidden = false;
    els.modalCard.scrollTop = 0;
    modalClosable = closable;
    modalOnClose = onClose;

    actions.forEach((action, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `btn ${action.primary ? "btn-primary" : "btn-secondary"}`;
      button.innerHTML = `<span>${action.label}</span><b>${action.primary ? "→" : "·"}</b>`;
      button.addEventListener("click", () => {
        if (action.close !== false) closeModal(false);
        if (typeof action.onClick === "function") action.onClick();
      });
      els.modalActions.appendChild(button);
      if (index === 0) setTimeout(() => button.focus({ preventScroll: true }), 40);
    });

    if (modalEscHandler) document.removeEventListener("keydown", modalEscHandler);
    modalEscHandler = event => {
      if (event.key === "Escape" && modalClosable) closeModal();
    };
    document.addEventListener("keydown", modalEscHandler);
  }

  function closeModal(triggerOnClose = true) {
    if (!modalClosable && triggerOnClose) return;
    const callback = modalOnClose;
    els.modalBackdrop.hidden = true;
    if (modalEscHandler) {
      document.removeEventListener("keydown", modalEscHandler);
      modalEscHandler = null;
    }
    modalOnClose = null;
    if (triggerOnClose && typeof callback === "function") callback();
  }

  function normalizeLoadedState(saved) {
    const base = freshState();
    const next = {
      ...base,
      ...saved,
      flags: { ...base.flags, ...(saved.flags || {}) },
      puzzle: {
        ...base.puzzle,
        ...(saved.puzzle || {}),
        machineSlots: { ...base.puzzle.machineSlots, ...((saved.puzzle && saved.puzzle.machineSlots) || {}) },
        trialAssignments: { ...(((saved.puzzle && saved.puzzle.trialAssignments) || {})) }
      },
      choices: { ...base.choices, ...(saved.choices || {}) },
      inventory: Array.isArray(saved.inventory) ? saved.inventory : [],
      evidence: Array.isArray(saved.evidence) ? saved.evidence : [],
      thoughts: Array.isArray(saved.thoughts) ? saved.thoughts : []
    };
    if (!Array.isArray(next.puzzle.wires) || next.puzzle.wires.length !== 12) next.puzzle.wires = [...WIRE_START];
    if (!Array.isArray(next.puzzle.symbolDials) || next.puzzle.symbolDials.length !== 3) next.puzzle.symbolDials = [0, 0, 0];
    if (!Array.isArray(next.puzzle.stormDials) || next.puzzle.stormDials.length !== 4) next.puzzle.stormDials = [0, 0, 0, 0];
    next.selected = null;
    next.elapsedBeforeSave = Number(next.elapsedBeforeSave || 0);
    next.startedAt = Date.now();
    return next;
  }

  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 2) return null;
      return normalizeLoadedState(parsed);
    } catch (error) {
      return null;
    }
  }

  function saveGame() {
    try {
      const snapshot = {
        ...state,
        startedAt: undefined,
        elapsedBeforeSave: getElapsedSeconds(),
        selected: null
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(snapshot));
    } catch (error) {
      // 本地文件环境可能禁用 localStorage，不影响当前流程。
    }
  }

  function getElapsedSeconds() {
    return Math.max(0, Math.floor((state.elapsedBeforeSave || 0) + (Date.now() - state.startedAt) / 1000));
  }

  function addEvidence(id) {
    if (!EVIDENCE[id] || state.evidence.includes(id)) return false;
    state.evidence.push(id);
    updateCaseFile();
    refreshUI();
    saveGame();
    return true;
  }

  function addThought(title, text) {
    if (!title || !text) return;
    if (state.thoughts.some(item => item.title === title && item.text === text)) return;
    state.thoughts.push({ title, text });
    updateCaseFile();
    saveGame();
  }

  function addItem(id) {
    if (!ITEMS[id] || state.inventory.includes(id)) return false;
    state.inventory.push(id);
    refreshInventory();
    saveGame();
    return true;
  }

  function removeItem(id) {
    const index = state.inventory.indexOf(id);
    if (index >= 0) state.inventory.splice(index, 1);
    if (state.selected === id) state.selected = null;
    refreshInventory();
    saveGame();
  }

  function hasItem(id) {
    return state.inventory.includes(id);
  }

  function itemReward(id) {
    const item = ITEMS[id];
    if (!item) return "";
    return `<div class="item-reward">${item.icon}<div><b>获得道具：${item.name}</b><small>${item.desc}</small></div></div>`;
  }

  function showObservation({
    kicker = "现场观察",
    title,
    lead = "",
    fact,
    inference = "",
    next = "",
    thought = "",
    evidenceId = "",
    items = [],
    continueLabel = "记录并继续",
    onContinue = null,
    closeOnly = false
  }) {
    if (evidenceId) addEvidence(evidenceId);
    const newItems = [];
    items.forEach(id => {
      if (addItem(id)) newItems.push(id);
    });
    if (thought) addThought(title, thought);
    audio.pickup();

    const rewardHtml = newItems.map(itemReward).join("");
    const body = `
      ${lead ? `<p class="observation-lead">${lead}</p>` : ""}
      ${fact ? `<div class="fact-box"><b>线索</b><p>${fact}</p></div>` : ""}
      ${thought ? `<p class="inner-voice">${thought}</p>` : ""}
      ${rewardHtml}
    `;
    openModal({
      kicker,
      title,
      body,
      closable: closeOnly,
      actions: closeOnly ? [] : [{
        label: continueLabel,
        primary: true,
        close: false,
        onClick: () => {
          closeModal(false);
          saveGame();
          if (typeof onContinue === "function") onContinue();
        }
      }]
    });
  }

  function refreshInventory() {
    const slots = [];
    for (let i = 0; i < 8; i++) {
      const id = state.inventory[i];
      if (!id) {
        slots.push('<div class="inventory-slot" aria-hidden="true"></div>');
        continue;
      }
      const item = ITEMS[id];
      slots.push(`
        <button class="inventory-slot has-item ${state.selected === id ? "is-selected" : ""}" type="button"
          data-item="${id}" aria-label="${item.name}：${item.desc}" title="${item.desc}">
          ${item.icon}<span>${item.name}</span>
        </button>
      `);
    }
    els.inventorySlots.innerHTML = slots.join("");
    $$(".inventory-slot.has-item", els.inventorySlots).forEach(button => {
      button.addEventListener("click", () => handleInventoryClick(button.dataset.item));
    });
    els.deselectButton.hidden = !state.selected;
    els.selectedBanner.hidden = !state.selected;
    if (state.selected) {
      els.selectedBanner.textContent = `已选择：${ITEMS[state.selected].name}　·　点击可用的场景物件`;
    }
  }

  function handleInventoryClick(id) {
    audio.click();
    if (!state.selected) {
      state.selected = id;
      refreshInventory();
      updateHotspots();
      return;
    }
    if (state.selected === id) {
      state.selected = null;
      refreshInventory();
      updateHotspots();
      return;
    }
    const selected = state.selected;
    const pair = [selected, id].sort().join("+");
    if (pair === "vitriol+water_bottle") {
      removeItem("vitriol");
      removeItem("water_bottle");
      state.selected = null;
      addItem("solution");
      state.flags.solutionMade = true;
      addThought("蓝色溶液", "蓝矾晶体沉入瓶底，随后缓慢散开。雨水变成透明的蓝色，我的实验材料终于齐了一部分。");
      audio.success();
      showObservation({
        kicker: "道具组合 · 成功",
        title: "硫酸铜溶液",
        lead: "蓝矾晶体在雨水中逐渐溶解，瓶子里的液体变成深蓝色。",
        fact: "蓝矾晶体与雨水组合，得到硫酸铜溶液。",
        inference: "实验备忘把这种蓝色液体称为导电液，它是石台装置缺少的第一件部件。",
        next: "把导电液带到实验室，准备装入装置。",
        continueLabel: "收进道具栏"
      });
      refreshInventory();
      saveGame();
      return;
    }
    const selectedName = ITEMS[selected].name;
    const clickedName = ITEMS[id].name;
    state.selected = id;
    refreshInventory();
    updateHotspots();
    audio.wrong();
    showToast(`${selectedName}与${clickedName}不能直接组合；已改选${clickedName}。`);
  }

  function deselectItem() {
    state.selected = null;
    refreshInventory();
    updateHotspots();
  }

  function updateCaseFile() {
    els.evidenceCount.textContent = String(state.evidence.length);
    els.caseStamp.textContent = state.evidence.length >= 10 ? "证据齐全" : state.evidence.length >= 4 ? "调查中" : "草稿";
    els.caseTabs.forEach(tab => tab.classList.toggle("is-active", tab.dataset.tab === caseTab));
    if (caseTab === "evidence") {
      if (!state.evidence.length) {
        els.caseContent.innerHTML = '<div class="empty-case">证据板还是空的。点击场景中的菱形标记开始调查。</div>';
        return;
      }
      const grouped = {};
      state.evidence.forEach(id => {
        const item = EVIDENCE[id];
        if (!item) return;
        if (!grouped[item.group]) grouped[item.group] = [];
        grouped[item.group].push(item);
      });
      els.caseContent.innerHTML = Object.entries(grouped).map(([group, items]) => `
        <h3 class="case-section-title">${group}</h3>
        ${items.map(item => `
          <article class="evidence-card">
            <small>已记录 · 客观材料</small>
            <b>${item.title}</b>
            <p>${item.fact}</p>
            ${item.meaning ? `<p class="meaning"><strong>推论：</strong>${item.meaning}</p>` : ""}
          </article>
        `).join("")}
      `).join("");
    } else if (caseTab === "people") {
      els.caseContent.innerHTML = `
        <h3 class="case-section-title">登场人物 · 无需读过原著</h3>
        ${PEOPLE.map(person => `<article class="person-card"><h3>${person.name}</h3><p>${person.text}</p></article>`).join("")}
      `;
    } else {
      if (!state.thoughts.length) {
        els.caseContent.innerHTML = '<div class="empty-case">手记仍为空白。每当维克多产生强烈念头，它会出现在这里。</div>';
      } else {
        els.caseContent.innerHTML = state.thoughts.map(item => `
          <article class="thought-card">
            <h3>${item.title}</h3>
            <p>${item.text}</p>
          </article>
        `).join("");
      }
    }
  }

  function openNotebook(tab = caseTab) {
    caseTab = tab;
    updateCaseFile();
    els.notebookDrawer.classList.add("is-open");
    els.notebookDrawer.setAttribute("aria-hidden", "false");
    els.notebookClose.focus();
    audio.click();
  }

  function closeNotebook() {
    els.notebookDrawer.classList.remove("is-open");
    els.notebookDrawer.setAttribute("aria-hidden", "true");
    els.notebookButton.focus();
  }

  function showPremise() {
    openModal({
      kicker: "原著背景 · 三分钟读懂",
      title: "你创造了一个生命，然后立刻逃走",
      body: `
        <p>维克多·弗兰肯斯坦出身日内瓦富裕家庭，母亲因猩红热去世。他无法接受死亡，于是研究解剖、化学和“生命原理”，最终用尸骸拼成一具高大的人形身体，并用电流使它活了过来。</p>
        <p>造物醒来后向他伸手。维克多却因对方的外貌和这场实验的后果而恐惧，抛弃了造物。接下来的两年里，造物独自学习语言、观察人类，并不断被驱逐。</p>
        <p>本作从前半段切入：先经历造物之夜，再在两年前往日内瓦调查维克多弟弟威廉的死亡。你不需要把造物当成“邪恶怪物”——他的暴力与维克多的抛弃都会同时呈现。</p>
        <div class="cast-grid">
          ${PEOPLE.slice(0, 6).map(person => `<article class="cast-card"><h3>${person.name}</h3><p>${person.text}</p></article>`).join("")}
        </div>
      `,
      wide: true,
      actions: [{ label: "知道了", primary: true }]
    });
  }

  function showMenu() {
    const minutes = Math.floor(getElapsedSeconds() / 60);
    openModal({
      kicker: "调查菜单",
      title: "暂停与设置",
      body: `
        <p>游戏会自动保存到本机浏览器。当前已调查约 <b>${minutes}</b> 分钟，记录证据 <b>${state.evidence.length}</b> 条。</p>
        <div class="next-box"><b>声音</b><p>不同房间有独立环境声，包括雨、风、机器嗡鸣、低频和声与远处玻璃音。交互和机关另有提示音。</p></div>
        <label style="display:block;margin:18px 0 6px;color:rgba(226,217,197,.72);font-size:11px;letter-spacing:.08em">主音量
          <input id="volumeRange" type="range" min="0" max="100" value="${Math.round(audio.volume * 100)}" style="width:100%;margin-top:9px;accent-color:#d0a44e">
        </label>
      `,
      actions: [
        { label: "继续调查", primary: true },
        {
          label: "返回标题并保存",
          onClick: () => {
            saveGame();
            refreshTitle();
            switchScreen(els.titleScreen);
          }
        },
        {
          label: "重新开始案件",
          onClick: () => openResetConfirm()
        }
      ]
    });
    const range = $("#volumeRange");
    if (range) range.addEventListener("input", event => audio.setVolume(Number(event.target.value) / 100));
  }

  function openResetConfirm() {
    openModal({
      kicker: "重新开始",
      title: "清除当前调查进度？",
      body: "<p>这会清除自动存档并重新播放开场。已完成的证据、道具和机关都会重置。</p>",
      actions: [
        { label: "保留进度", primary: true },
        {
          label: "清除并重新开始",
          onClick: () => {
            try { localStorage.removeItem(SAVE_KEY); } catch (error) {}
            state = freshState();
            switchScreen(els.titleScreen);
            refreshTitle();
            showToast("调查进度已清除。");
          }
        }
      ]
    });
  }

  function refreshTitle() {
    const saved = loadSave();
    els.continueButton.hidden = !saved;
    if (saved) {
      const mins = Math.floor(saved.elapsedBeforeSave / 60);
      els.continueButton.querySelector("span").textContent = mins ? `继续调查 · ${mins} 分钟` : "继续调查";
    }
  }

  const POST_WAKE_CORE = ["wet_footprints", "lab_empty", "cellar_exit"];
  const LAKE_CORE = ["lake_witness", "lake_reeds", "lake_hand", "lake_body"];

  function getObjective() {
    if (state.phase === "chapter1" && !state.flags.awake) {
      if (state.flags.wireSolved) {
        return {
          kicker: "造物之夜 · 最后一步",
          title: "石台已经接通",
          text: "雷暴正沿导线进入装置。",
          steps: [{ text: "观察接下来发生的事", done: false }]
        };
      }
      if (state.flags.machineReady) {
        return {
          kicker: "造物之夜 · 最终机关",
          title: "把电流引到石台",
          text: "打开实验台旁的导线面板，旋转每一格导线，让电流从左上入口通到右下出口。",
          steps: [{ text: "旋转导线，完成通电回路", done: false }]
        };
      }
      if (!state.flags.labUnlocked) {
        return {
          kicker: "造物之夜 · 第一阶段",
          title: "打开地下实验室",
          text: "先从卧室和书房寻找线索，再用正确的钥匙打开地窖尽头的铁门。",
          steps: [
            { text: "搜查卧室里的外套", done: !!state.flags.coatSearched },
            { text: "用钥匙打开书房抽屉", done: !!state.flags.drawerOpen },
            { text: "用铁门钥匙打开地窖铁门", done: !!state.flags.labUnlocked }
          ]
        };
      }
      return {
        kicker: "造物之夜 · 准备装置",
        title: "找齐三件部件",
        text: "装置需要导电液、铜制电极和时序刻度盘。标本柜、雨水和风暴钟分别能提供帮助。",
        steps: [
          { text: "取得铜制电极", done: hasItem("electrode") || state.puzzle.machineSlots.electrode },
          { text: "解开标本柜，取得蓝矾与空瓶", done: !!state.flags.cabinetSolved },
          { text: "把蓝矾与雨水组合成导电液", done: hasItem("solution") || state.puzzle.machineSlots.solution },
          { text: "解开风暴钟，取得刻度盘", done: hasItem("timing_disc") || state.puzzle.machineSlots.timing_disc }
        ]
      };
    }

    if (state.phase === "chapter1" && state.flags.awake) {
      const done = POST_WAKE_CORE.filter(id => state.evidence.includes(id)).length;
      return {
        kicker: "雨夜之后 · 次日清晨",
        title: "造物去了哪里？",
        text: "检查卧室、实验室和地窖。至少找到三处能证明他自行离开的现场记录。",
        steps: POST_WAKE_CORE.map(id => ({
          text: id === "wet_footprints" ? "检查卧室高窗与地面" : id === "lab_empty" ? "检查实验室石台" : "检查地窖炉子与出口",
          done: state.evidence.includes(id)
        }))
      };
    }

    if (state.phase === "geneva") {
      if (!state.flags.figureVisible) {
        return {
          kicker: "日内瓦案 · 1798",
          title: "搜寻普莱恩帕莱湖岸",
          text: "调查四个与威廉失踪有关的现场位置。找齐记录后，雷暴会照亮对岸。",
          steps: LAKE_CORE.map(id => ({
            text: id === "lake_witness" ? "询问守门人" : id === "lake_reeds" ? "查看芦苇边的泥地" : id === "lake_hand" ? "检查岸边巨石" : "查看湖边帆布",
            done: state.evidence.includes(id)
          }))
        };
      }
      if (!state.flags.courtUnlocked) {
        return {
          kicker: "日内瓦案 · 湖畔",
          title: "注意对岸的身影",
          text: "闪电照亮了树丛。调查那个异常高大的身影。",
          steps: [{ text: "在树丛前观察对岸剪影", done: false }]
        };
      }
      if (!state.flags.trialSolved) {
        return {
          kicker: "日内瓦案 · 听证会",
          title: "把六张记录正确分类",
          text: "贾斯汀正因肖像出现在她口袋里而受审。打开证据板，区分直接事实、合理推论与无证据指控。",
          steps: [{ text: "完成法庭证据分类", done: false }]
        };
      }
      if (!state.flags.sentenceDone) {
        return {
          kicker: "日内瓦案 · 法庭",
          title: "维克多是否说出真相？",
          text: "你知道真正的凶手不是贾斯汀，但超自然叙述很可能不被法庭采信。",
          steps: [{ text: "作出证词选择", done: false }]
        };
      }
      return {
        kicker: "日内瓦案 · 结案",
        title: "离开法庭",
        text: "贾斯汀已经被判有罪。维克多无法继续留在这座城市。",
        steps: [{ text: "乘马车前往阿尔卑斯山", done: false }]
      };
    }

    if (state.choices.mountain) {
      return {
        kicker: state.flags.storyComplete ? "全故事 · 已归档" : "第二章 · 造物的证词",
        title: state.flags.storyComplete ? "冰海上的故事已经讲完" : "听造物把故事讲完",
        text: "他的童年、德拉西一家、奥克尼与婚礼之夜，都将以角色对话展开。",
        steps: [{ text: "完成造物的证词", done: !!state.flags.storyComplete }]
      };
    }
    return {
      kicker: "阿尔卑斯山 · 蒙坦维尔",
      title: "造物再次出现",
      text: "他主动开口。这一次，先听他把一句话说完。",
      steps: [{ text: "与造物交谈", done: !!state.choices.mountain }]
    };
  }

  function refreshObjective() {
    const objective = getObjective();
    els.objectiveKicker.textContent = objective.kicker;
    els.objectiveTitle.textContent = objective.title;
    els.objectiveText.textContent = objective.text;
    const done = objective.steps.filter(step => step.done).length;
    els.objectiveChecklist.innerHTML = `
      ${objective.steps.map(step => `<i class="objective-dot ${step.done ? "done" : ""}"></i>`).join("")}
      <span class="objective-count">${done}/${objective.steps.length}</span>
    `;
  }

  function getRooms() {
    if (state.phase === "chapter1") return ["bedroom", "archive", "cellar", "lab"];
    if (state.phase === "geneva") return ["lake", "court"];
    return ["alps"];
  }

  const ROOM_META = {
    bedroom: { name: "卧室", mark: "1" },
    archive: { name: "书房", mark: "2" },
    cellar: { name: "地窖", mark: "3" },
    lab: { name: "实验室", mark: "4" },
    lake: { name: "湖岸", mark: "A" },
    court: { name: "法庭", mark: "B" },
    alps: { name: "冰川", mark: "C" }
  };

  function roomUnlocked(id) {
    if (id === "lab") return !!state.flags.labUnlocked;
    if (id === "court") return !!state.flags.courtUnlocked;
    return true;
  }

  function renderRoomRail() {
    els.roomRail.innerHTML = getRooms().map(id => {
      const meta = ROOM_META[id];
      const locked = !roomUnlocked(id);
      return `
        <button class="room-button ${state.scene === id ? "is-active" : ""} ${locked ? "is-locked" : ""}"
          type="button" data-room="${id}">
          <i>${meta.mark}</i><span>${meta.name}</span>
        </button>
      `;
    }).join("");
    $$(".room-button", els.roomRail).forEach(button => {
      button.addEventListener("click", () => navigate(button.dataset.room));
    });
  }

  function refreshChapterChip() {
    if (state.phase === "chapter1") {
      els.chapterChip.innerHTML = `<span>${state.flags.awake ? "雨夜之后" : "第一部分"}</span><b>英戈尔施塔特</b>`;
    } else if (state.phase === "geneva") {
      els.chapterChip.innerHTML = '<span>第二部分</span><b>日内瓦 · 1798</b>';
    } else {
      els.chapterChip.innerHTML = '<span>终场</span><b>阿尔卑斯山</b>';
    }
  }

  function sceneWeather(scene) {
    if (scene === "bedroom" || scene === "archive" || scene === "cellar" || scene === "lab" || scene === "lake") return "rain";
    if (scene === "court") return "dry";
    return "fog";
  }

  function refreshScene(animate = true) {
    const scene = state.scene;
    const render = () => {
      els.sceneArt.innerHTML = ART[scene] ? ART[scene]() : ART.bedroom();
      els.stage.dataset.phase = state.phase === "geneva" ? "geneva" : state.phase === "mountain" ? "mountain" : "chapter1";
      els.stage.dataset.weather = sceneWeather(scene);
      els.stage.dataset.camera = "wide";
      els.sceneArt.classList.remove("is-changing");
      renderRoomRail();
      updateHotspots();
    };
    audio.setScene(scene);
    if (!animate) {
      render();
      refreshUI();
      return;
    }
    els.sceneArt.classList.add("is-changing");
    setTimeout(render, 260);
    refreshUI();
  }

  function refreshUI() {
    refreshChapterChip();
    refreshObjective();
    renderRoomRail();
    refreshInventory();
    els.evidenceCount.textContent = String(state.evidence.length);
    if (els.notebookDrawer.classList.contains("is-open")) updateCaseFile();
  }

  function navigate(id) {
    if (!getRooms().includes(id)) return;
    if (!roomUnlocked(id)) {
      if (id === "lab" && state.selected === "lab_key") {
        removeItem("lab_key");
        state.flags.labUnlocked = true;
        audio.unlock();
        refreshUI();
        showObservation({
          kicker: "铁门已打开",
          title: "地下实验室",
          lead: "铁门钥匙转动了半圈。门后传来玻璃瓶轻轻碰撞的声音。",
          fact: "地窖尽头的铁门由维克多的实验室钥匙打开。",
          inference: "实验装置就在里面；但必须找齐三件部件才能启动。",
          next: "进入实验室，检查石台和实验记录。",
          continueLabel: "进入实验室",
          onContinue: () => {
            state.scene = "lab";
            refreshScene(true);
            saveGame();
          }
        });
      } else {
        audio.wrong();
        showCaption(id === "lab" ? "铁门锁着。门牌写着“实验室”，需要对应的钥匙。" : "听证会尚未开始。湖岸调查还没有完成。");
      }
      return;
    }
    if (state.scene === id) return;
    state.scene = id;
    audio.click();
    refreshScene(true);
    saveGame();
  }

  function setHotspotCamera(camera) {
    if (!state.scene) return;
    els.stage.dataset.camera = camera || "wide";
  }

  function makeHotspot(id, x, y, label, sub, action, options = {}) {
    return {
      id, x, y, label, sub, action,
      className: options.className || "",
      camera: options.camera || "wide",
      left: !!options.left,
      visible: options.visible !== false,
      solved: !!options.solved
    };
  }

  function getHotspots() {
    const scene = state.scene;
    const awake = !!state.flags.awake;
    const hotspots = [];

    if (scene === "bedroom") {
      hotspots.push(
        makeHotspot("coat", 28, 42, awake ? "空衣钩" : "挂在衣钩上的外套", awake ? "昨晚遗留的痕迹" : "亨利催你出门时留下的", inspectCoat, { camera: "left", left: true }),
        makeHotspot("window", 79, 39, "高窗与风向罗盘", awake ? "窗台上的水迹" : "四格图案", inspectWindow, { camera: "right" }),
        makeHotspot("basin", 48, 60, "洗脸盆与镜子", "观察自己的状态", inspectBasin, { camera: "push" }),
        makeHotspot("bed", 18, 67, "床铺", "普通物件", inspectBed, { camera: "low", left: true })
      );
    }

    if (scene === "archive") {
      hotspots.push(
        makeHotspot("wallNote", 47, 22, "瓦尔德曼教授的便笺", "关于生命的三道门", inspectWallNote, { camera: "high" }),
        makeHotspot("ledger", 30, 68, "摊开的实验备忘", "材料配方", inspectLedger, { camera: "low", left: true }),
        makeHotspot("drawer", 51, 61, state.flags.drawerOpen ? "已打开的书桌抽屉" : "上锁的书桌抽屉", state.flags.drawerOpen ? "里面只剩废稿" : "锁孔旁刻着“书房”", inspectDrawer, { camera: "push", className: state.flags.drawerOpen ? "solved" : "gold" }),
        makeHotspot("cabinet", 79, 43, state.flags.cabinetSolved ? "已打开的标本柜" : "标本柜的三转轮锁", state.flags.cabinetSolved ? "蓝矾与空瓶已经取走" : "三个图案可以上下切换", inspectCabinet, { camera: "right", className: state.flags.cabinetSolved ? "solved" : "" })
      );
    }

    if (scene === "cellar") {
      hotspots.push(
        makeHotspot("clock", 27, 31, state.flags.clockSolved ? "打开的风暴钟柜" : "风暴钟机关", state.flags.clockSolved ? "刻度盘已经取走" : "四个图案需要排列", inspectStormClock, { camera: "high", left: true, className: state.flags.clockSolved ? "solved" : "gold" }),
        makeHotspot("barrel", 15, 65, "接雨水的木桶", state.flags.barrelUsed ? "已经取过水" : "需要容器", inspectBarrel, { camera: "low", left: true }),
        makeHotspot("boiler", 52, 54, awake ? "熄灭的炉子" : "煤炉与通风管", awake ? "煤灰与泥脚印" : "普通物件", inspectBoiler, { camera: "push" }),
        makeHotspot("labDoor", 84, 53, roomUnlocked("lab") ? "通往实验室的铁门" : "上锁的实验室铁门", roomUnlocked("lab") ? "门已打开" : "标牌：实验室", inspectLabDoor, { camera: "right", className: state.flags.awake ? "solved" : "" })
      );
    }

    if (scene === "lab") {
      hotspots.push(
        makeHotspot("apparatus", 23, 37, "电流装置", state.flags.wireSolved ? "装置已经启动" : state.flags.machineReady ? "导线机关等待接通" : "石台动力装置", inspectApparatus, { camera: "left", className: state.flags.wireSolved ? "solved" : "" }),
        makeHotspot("table", 50, 50, awake ? "空荡的石台" : "白布下的造物", awake ? "固定带被从内侧扯开" : "尚未醒来", inspectTable, { camera: "push" }),
        makeHotspot("notes", 78, 73, "实验记录桌", "装置部件清单", inspectLabNotes, { camera: "low" }),
        makeHotspot("jars", 84, 32, "解剖标本架", "普通物件", inspectJars, { camera: "right" })
      );
    }

    if (scene === "lake") {
      hotspots.push(
        makeHotspot("gate", 20, 42, "守门人的窗口", state.evidence.includes("lake_witness") ? "证词已记录" : "有人影在窗后", () => inspectLakeSpot("lake_witness"), { camera: "left", left: true, className: state.evidence.includes("lake_witness") ? "solved" : "" }),
        makeHotspot("reeds", 48, 68, "湖岸芦苇", state.evidence.includes("lake_reeds") ? "鞋印已记录" : "泥地上有痕迹", () => inspectLakeSpot("lake_reeds"), { camera: "low", className: state.evidence.includes("lake_reeds") ? "solved" : "" }),
        makeHotspot("rock", 33, 70, "岸边石块", state.evidence.includes("lake_hand") ? "手印已记录" : "表面覆着湿泥", () => inspectLakeSpot("lake_hand"), { camera: "low", className: state.evidence.includes("lake_hand") ? "solved" : "gold" }),
        makeHotspot("body", 68, 58, "帆布与打捞船", state.evidence.includes("lake_body") ? "验尸记录已取得" : "渔夫刚把遗体带上岸", () => inspectLakeSpot("lake_body"), { camera: "right", className: state.evidence.includes("lake_body") ? "solved" : "red" })
      );
      if (state.flags.figureVisible) {
        hotspots.push(makeHotspot("figure", 88, 35, "对岸树丛中的身影", "闪电照亮的一瞬", inspectLakeFigure, { camera: "right", className: state.evidence.includes("lake_figure") ? "solved" : "red" }));
      }
    }

    if (scene === "court") {
      hotspots.push(
        makeHotspot("board", 50, 45, state.flags.trialSolved ? "已完成的证据板" : "悬在庭中的证据板", state.flags.trialSolved ? "六张记录已经分类" : "点击开始分类", inspectTrialBoard, { camera: "push", className: state.flags.trialSolved ? "solved" : "gold" }),
        makeHotspot("justine", 78, 61, "被告贾斯汀", "年轻女仆，正在等待证词", inspectJustine, { camera: "right" }),
        makeHotspot("judge", 50, 27, "审判席", "法庭只接受可核验的证据", inspectJudge, { camera: "high" })
      );
    }

    if (scene === "alps") {
      hotspots.push(
        makeHotspot("creature", 58, 49, "站在冰面上的造物", "他终于等到了开口的机会", startCreatureDialogue, { camera: "push", className: "gold" }),
        makeHotspot("victor", 20, 65, "站在远处的维克多", "点击造物开始交谈", () => showCaption("你站在冰川边缘。两年的追逐、沉默与恐惧都挤在这一步之内。"), { camera: "low", left: true })
      );
    }

    return hotspots.filter(item => item.visible);
  }

  function updateHotspots() {
    const hotspots = getHotspots();
    els.hotspotLayer.innerHTML = hotspots.map(item => `
      <button class="hotspot ${item.className} ${item.left ? "label-left" : ""} ${item.solved ? "solved" : ""}"
        type="button" data-hotspot="${item.id}" data-camera="${item.camera}"
        style="--x:${item.x}%;--y:${item.y}%">
        <span class="hotspot-marker"></span>
        <span class="hotspot-label"><b>${item.label}</b><small>${item.sub}</small></span>
      </button>
    `).join("");
    $$(".hotspot", els.hotspotLayer).forEach(button => {
      const id = button.dataset.hotspot;
      button.addEventListener("mouseenter", () => setHotspotCamera(button.dataset.camera));
      button.addEventListener("focus", () => setHotspotCamera(button.dataset.camera));
      button.addEventListener("mouseleave", () => setHotspotCamera("wide"));
      button.addEventListener("blur", () => setHotspotCamera("wide"));
      button.addEventListener("click", () => {
        audio.click();
        const item = getHotspots().find(hotspot => hotspot.id === id);
        if (item) item.action();
      });
    });
  }

  // 卧室与书房
  function inspectCoat() {
    if (state.flags.awake) {
      if (!state.evidence.includes("missing_coat")) {
        showObservation({
          kicker: "雨夜之后 · 卧室",
          title: "空衣钩",
          lead: "昨晚挂在这里的厚羊毛外套不见了，只剩一根湿羊毛纤维粘在钩尖。",
          fact: "外套从衣钩上消失。钩尖留有潮湿纤维，地面通向高窗的脚印没有穿鞋。",
          inference: "造物离开石台后取走了衣服，想要遮住身体并抵御外面的雨。",
          next: "继续检查卧室高窗和地面，判断他往哪里走。",
          thought: "他不是一具没有知觉的标本。他感到了冷。",
          evidenceId: "missing_coat",
          continueLabel: "记入证据板"
        });
      } else {
        showCaption("衣钩上只剩那根湿羊毛纤维。外套已经被带走了。");
      }
      return;
    }
    if (!state.flags.coatSearched) {
      state.flags.coatSearched = true;
      showObservation({
        kicker: "卧室 · 外套口袋",
        title: "一把刻着“书房”的钥匙",
        lead: "亨利借给你的外套还搭在厚布上。右侧口袋里传来金属碰撞声。",
        fact: "口袋里有一把黄铜钥匙，钥匙柄刻着“书房”。",
        inference: "它应当能打开书房里由同一把锁控制的抽屉或柜子。",
        next: "打开左侧房间栏，前往书房，尝试用这把钥匙打开书桌抽屉。",
        thought: "亨利总把钥匙随手塞进口袋。他还以为我只是忙于普通课业。",
        evidenceId: "desk_key",
        items: ["desk_key"],
        continueLabel: "收好钥匙"
      });
    } else {
      showCaption("外套口袋里已经没有其他东西。");
    }
  }

  function inspectWindow() {
    if (state.flags.awake) {
      if (!state.evidence.includes("wet_footprints")) {
        const first = state.evidence.includes("lab_empty") || state.evidence.includes("cellar_exit");
        showObservation({
          kicker: "雨夜之后 · 卧室",
          title: "高窗边的巨大湿脚印",
          lead: "窗锁停在打开的位置。地板上的水迹从门边一直延伸到窗台，又折返向走廊。",
          fact: "窗台下方有一串巨大湿脚印；五趾间距很宽，脚掌没有穿鞋。窗锁从房间内侧被打开。",
          inference: "造物来过卧室，随后自己决定离开。没有迹象表明他被人胁迫。",
          next: "还需要检查实验室与地窖，确认他最终从哪里离开。",
          thought: "他找到这里时，我正发着高烧。也许他只是想确认我还在。",
          evidenceId: "wet_footprints",
          continueLabel: "记入证据板",
          onContinue: first || state.evidence.includes("wet_footprints") ? checkTrailConclusion : null
        });
      } else {
        showCaption("脚印从窗台返回门边后便模糊了。雨水的流向表明他朝楼下走去。");
      }
      return;
    }
    if (!state.evidence.includes("storm_sequence")) {
      showObservation({
        kicker: "卧室 · 窗外",
        title: "四格风向罗盘",
        lead: "窗外除了一根旧避雷针，还有一块随风暴旋转的铁牌。铁牌上的四个图案从高到低排列。",
        fact: "罗盘四个图案从上到下依次是：月亮、云、闪电、太阳。",
        inference: "地窖里的“风暴钟”也有四个图案转轮，那里可能需要复现同一顺序。",
        next: "前往地窖，调查墙上的风暴钟机关。",
        thought: "我把它称作“风暴钟”，因为它只在雷暴前来得及改变刻度。",
        evidenceId: "storm_sequence",
        continueLabel: "记住四格顺序"
      });
    } else {
      showCaption("月亮、云、闪电、太阳。四格顺序已经记在证据板里。");
    }
  }

  function inspectBasin() {
    if (state.flags.awake) {
      if (!state.evidence.includes("basin_print")) {
        showObservation({
          kicker: "雨夜之后 · 卧室",
          title: "水盆边的宽大手印",
          lead: "盆水没有完全凉透。瓷沿上留着一圈被水冲淡的巨大手印。",
          fact: "水盆边缘有异常宽大的湿手印，指距约是普通成年人的两倍。水面上还漂着少量灰白皮屑。",
          inference: "造物曾模仿屋内人的动作尝试洗手或照镜子，动作并不粗暴。",
          next: "这是补充证据，不是完成“三处现场”的必要位置。可以继续检查高窗。",
          thought: "他试着把自己弄干净。也许他知道，正是自己的样子让我逃跑。",
          evidenceId: "basin_print",
          continueLabel: "记入证据板"
        });
      } else {
        showCaption("瓷沿上的手印已经被水冲淡。");
      }
      return;
    }
    if (!state.evidence.includes("victor_role")) {
      showObservation({
        kicker: "卧室 · 镜子",
        title: "镜中的维克多",
        lead: "镜子里的人眼窝深陷，手背沾着化学试剂的蓝色痕迹。他已经记不清上一次回日内瓦是什么时候。",
        fact: "维克多是英戈尔施塔特的大学生。母亲因猩红热去世后，他把全部精力投入到“战胜死亡”的研究。",
        inference: "他渴望的并非财富或名声，而是挽回无法挽救的人；这种愿望让他忽视了仍然活着的家人。",
        next: "找到进入实验室并完成装置所需的线索。",
        thought: "只要这次成功，死亡就不再拥有最终解释权。伊丽莎白和父亲会明白的。",
        evidenceId: "victor_role",
        continueLabel: "记住自己的目标"
      });
    } else {
      showCaption("镜子里的年轻人仍在发抖。他已经连续两夜没有睡。");
    }
  }

  function inspectBed() {
    showCaption("床铺没有睡过的凹陷。枕边放着一封拆开又折回的伊丽莎白来信，和亨利催促你出门的便条。");
  }

  function inspectWallNote() {
    if (!state.evidence.includes("three_doors")) {
      showObservation({
        kicker: "书房 · 墙上便笺",
        title: "“生命的三道门”",
        lead: "瓦尔德曼教授把人体比作一座必须依次穿过的房间。便笺上的墨迹被维克多重新描过。",
        fact: "生命的三道门按顺序是：一、呼吸；二、循环；三、神经。",
        inference: "右边标本柜的三个转轮应按“呼吸（风）、循环（心）、神经（闪电）”排列。",
        next: "点击右侧标本柜，把三列图案设为风、心、闪电。",
        thought: "如果呼吸、循环和神经全都恢复，那就意味着他不会再回到死亡那一边。",
        evidenceId: "three_doors",
        continueLabel: "记住三道门的顺序"
      });
    } else {
      showCaption("便笺仍写着：呼吸、循环、神经。");
    }
  }

  function inspectLedger() {
    if (!state.evidence.includes("recipe")) {
      showObservation({
        kicker: "书房 · 实验备忘",
        title: "蓝色晶体与雨水",
        lead: "摊开的备忘上画着三只容器：蓝色晶体、清水、析出后的蓝色溶液。",
        fact: "实验备忘写明：把蓝矾晶体溶于雨水，可得到导电液。",
        inference: "先找蓝矾和空容器，在地窖接雨水，然后在道具栏中选中两件物品进行组合。",
        next: "标本柜里可能有蓝矾与容器。先解开旁边的标本柜。",
        thought: "所有材料都该在这里。我明明按清单准备过，只是昨夜之后记忆缺了一块。",
        evidenceId: "recipe",
        continueLabel: "记住配方"
      });
    } else {
      showCaption("配方：蓝矾晶体 + 雨水 = 硫酸铜导电液。");
    }
  }

  function inspectDrawer() {
    if (!state.flags.drawerOpen) {
      if (state.selected !== "desk_key") {
        audio.wrong();
        showCaption("抽屉被黄铜锁扣住。锁旁刻着“书房”——卧室外套里的那把钥匙应该能用。");
        return;
      }
      removeItem("desk_key");
      state.flags.drawerOpen = true;
      audio.unlock();
      showObservation({
        kicker: "书房 · 书桌抽屉",
        title: "实验备件与装置清单",
        lead: "黄铜钥匙转了半圈，抽屉滑出一道细缝。里面整齐地放着金属棒、另一把钥匙和一张折起的清单。",
        fact: "抽屉里有一根铜制电极、一把刻着“实验室”的铁门钥匙，以及石台装置清单。",
        inference: "电极是装置部件；铁门钥匙能打开地窖尽头的实验室；清单说明还缺导电液与时序刻度盘。",
        next: "收下两件物品。可以先到地窖接水、校准风暴钟，再进入实验室。",
        thought: "我连自己把备件放在哪里都忘了。高烧把这两年的夜晚切成了碎片。",
        evidenceId: "lab_checklist",
        items: ["electrode", "lab_key"],
        continueLabel: "拿走电极与铁门钥匙",
        onContinue: () => refreshUI()
      });
      refreshUI();
    } else {
      showCaption("抽屉里只剩几张写坏的计算稿。");
    }
  }

  function inspectCabinet() {
    if (!state.flags.cabinetSolved) {
      openSymbolPuzzle();
    } else {
      showCaption("标本柜已经打开。蓝矾晶体和空玻璃瓶都已取走。");
    }
  }

  // 地窖与实验室
  function inspectStormClock() {
    if (!state.flags.clockSolved) {
      openStormPuzzle();
    } else {
      showCaption("风暴钟后面的暗格空了。黄铜刻度盘已经装进石台。");
    }
  }

  function inspectBarrel() {
    if (state.selected === "empty_bottle") {
      if (state.flags.barrelUsed) {
        showCaption("玻璃瓶已经装过水。配方只需要一份导电液。");
        return;
      }
      removeItem("empty_bottle");
      state.selected = null;
      addItem("water_bottle");
      state.flags.barrelUsed = true;
      audio.pickup();
      showObservation({
        kicker: "地窖 · 接雨木桶",
        title: "一瓶雨水",
        lead: "空瓶沉进木桶。雨水带着煤灰气味涌进瓶口，很快装满。",
        fact: "空玻璃瓶已经装入雨水。",
        inference: "按照实验备忘，把雨水与蓝矾晶体在道具栏里组合，就能制成导电液。",
        next: "打开道具栏，先选蓝矾晶体，再选雨水；或反过来操作。",
        thought: "雨落在金属屋顶上，像有人在楼上不停移动铁椅。",
        continueLabel: "收好雨水"
      });
      refreshUI();
    } else if (state.flags.barrelUsed) {
      showCaption("木桶里的雨水足够。玻璃瓶里已经装了所需的一份。");
    } else {
      audio.wrong();
      showCaption("木桶里有半桶雨水，但你手里没有可以盛水的容器。标本柜里也许有瓶子。");
    }
  }

  function inspectBoiler() {
    if (state.flags.awake) {
      if (!state.evidence.includes("cellar_exit")) {
        showObservation({
          kicker: "雨夜之后 · 地窖",
          title: "通向巷外的泥脚印",
          lead: "炉火早已熄灭。煤灰被雨水踩成一串沉重脚印，从楼梯一直通向墙边的小门。",
          fact: "巨大脚印由煤灰与雨水组成，通向巷外马车道。小门门闩从内侧被推开，没有撬痕。",
          inference: "造物已经自行离开这栋房子，去向无法从室内继续追踪。",
          next: "如果已检查实验室石台和高窗，现在就能确认他的离开路线。",
          thought: "他本可以回来找我。可他选择走进一场没有人认识他的雨。",
          evidenceId: "cellar_exit",
          continueLabel: "记入证据板",
          onContinue: checkTrailConclusion
        });
      } else {
        showCaption("泥脚印通向巷外，已经被清晨的雨冲散。");
      }
      return;
    }
    showCaption("炉火已经熄灭。通风管里传来低沉的尖啸，像远处的雷声在铁皮里转弯。");
  }

  function inspectLabDoor() {
    navigate("lab");
  }

  function inspectApparatus() {
    if (state.flags.wireSolved) {
      showCaption("装置已经完成启动。导线里仍有余电，石台却空了。");
    } else {
      openMachinePuzzle();
    }
  }

  function inspectTable() {
    if (state.flags.awake) {
      if (!state.evidence.includes("lab_empty")) {
        showObservation({
          kicker: "雨夜之后 · 实验室",
          title: "被从内侧扯开的固定带",
          lead: "白布落在地上，石台上只剩压痕。原本固定手腕和脚踝的皮带从内侧被扯断。",
          fact: "石台已空。固定带断口朝向身体内侧，装置没有被破坏。",
          inference: "造物是在醒来后靠自己的力量挣脱并离开的，并非被其他人带走。",
          next: "再检查卧室高窗与地窖出口，就能判断他离开的方向。",
          thought: "我绑住他是为了固定手术位置。对他而言，那却是出生后第一副镣铐。",
          evidenceId: "lab_empty",
          continueLabel: "记入证据板",
          onContinue: checkTrailConclusion
        });
      } else {
        showCaption("石台上只剩白布、压痕和几根被扯断的固定带。");
      }
      return;
    }
    showObservation({
      kicker: "实验室 · 石台",
      title: "尚未醒来的造物",
      lead: "白布遮着一具超过两米高的身体。它的五官按古典雕像的比例挑选，睁眼之前显得安静而端正。",
      fact: "石台上是一具由人类尸骸拼接、尚未通电的巨大身体。手腕与脚踝已用皮带固定。",
      inference: "固定带原本用于保持导线位置；一旦造物醒来，它们也会限制他的第一动作。",
      next: "先检查左边的电流装置，确认它缺少哪些部件。",
      thought: "只要电流按时到达，他就会醒来。到那时，人类第一次不必向死亡屈服。",
      continueLabel: "回到装置"
    });
  }

  function inspectLabNotes() {
    if (!state.evidence.includes("lab_checklist")) {
      showObservation({
        kicker: "实验室 · 记录桌",
        title: "石台装置清单",
        lead: "桌面摊着装置剖面图。三个空槽被红墨圈出，旁边写着部件名称。",
        fact: "石台装置依次缺三件部件：导电液、铜制电极、时序刻度盘。",
        inference: "铜制电极可从书房取得；导电液要用蓝矾和雨水制作；时序刻度盘与地窖风暴钟有关。",
        next: "点击左侧电流装置，查看三个空槽并装入已有部件。",
        thought: "字迹是我的，却像另一个人写的。他比现在的我更确信这件事应该完成。",
        evidenceId: "lab_checklist",
        continueLabel: "记住装置清单"
      });
    } else {
      showCaption("清单：导电液、铜制电极、时序刻度盘。三件都装好后，再处理导线回路。");
    }
  }

  function inspectJars() {
    showCaption("标本罐中的器官都已编号。标签上没有姓名，只有日期——它们来自无人认领的遗体。");
  }

  function corePostCount() {
    return POST_WAKE_CORE.filter(id => state.evidence.includes(id)).length;
  }

  function checkTrailConclusion() {
    if (state.flags.trailFound || corePostCount() < 3) return;
    state.flags.trailFound = true;
    saveGame();
    showObservation({
      kicker: "雨夜之后 · 调查结论",
      title: "他已经离开这栋房子",
      lead: "三处现场记录指向同一个结论。造物挣脱石台，在卧室停留过，然后取走一件外套，从地窖小门走进清晨的雨里。",
      fact: "造物自行离开：实验室固定带从内侧扯开；卧室出现巨大湿脚印和消失的外套；地窖出口留有通向巷外的泥脚印。",
      inference: "他不知道城市的方向，也没有可投靠的人。维克多既无法继续实验，也无法当作什么都没有发生。",
      next: "时间跳到两年后。威廉在日内瓦失踪，案件把维克多重新带回家人身边。",
      thought: "我应该追出去。可亨利在楼下敲门，而我不知道自己更怕找到他，还是更怕找不到他。",
      continueLabel: "时间跳到两年后",
      onContinue: showTimeJump
    });
  }

  function showTimeJump() {
    if (activeTransition) activeTransition.remove();
    const overlay = document.createElement("div");
    overlay.className = "chapter-transition";
    overlay.innerHTML = `
      <div class="transition-copy">
        <p class="overline">两年后 · 1798 年</p>
        <h2>日内瓦</h2>
        <p>造物没有在英戈尔施塔特出现。维克多回到家人身边，却始终等待某个结果。两年后的一个夏夜，弟弟威廉独自去了普莱奈帕莱湖岸，从此没有回家。</p>
        <button id="goGeneva" class="btn btn-primary" type="button"><span>前往普莱奈帕莱</span><b>→</b></button>
      </div>
    `;
    document.body.appendChild(overlay);
    activeTransition = overlay;
    audio.thunder();
    flash();
    $("#goGeneva", overlay).addEventListener("click", () => {
      overlay.remove();
      activeTransition = null;
      state.phase = "geneva";
      state.scene = "lake";
      state.flags.figureVisible = false;
      state.flags.courtUnlocked = false;
      refreshScene(false);
      saveGame();
      showToast("新目标：调查普莱奈帕莱湖岸的四个位置。");
    });
  }

  // 日内瓦湖岸与法庭
  const LAKE_OBSERVATIONS = {
    lake_witness: {
      kicker: "普莱奈帕莱 · 守门人",
      title: "守门人的证词",
      lead: "守门人从门房里探出头。他记得那个金发孩子，因为傍晚下雨时孩子仍抱着一束野花往外跑。",
      fact: "威廉傍晚告诉守门人，他要去普莱奈帕莱湖边采花，之后没有回家。",
      inference: "威廉是主动前往湖岸，并非在屋内被人带走。先把这条证词记入时间线。",
      next: "继续检查芦苇、岸边石块和打捞船。",
      thought: "他说要去采花。一个人去。我这个做兄长的当时却只顾着避开家人。"
    },
    lake_reeds: {
      kicker: "普莱奈帕莱 · 芦苇",
      title: "通向水边的童鞋印",
      lead: "芦苇被风压向湖面。泥地里一串小鞋印由岸上延伸过来，在离水最近处突然中止。",
      fact: "孩子的鞋印在湿泥最深处中止，附近没有拖拽痕迹，也没有第二串正常大小的脚印。",
      inference: "威廉独自走到水边，随后可能遇到一个没有在泥里留下普通脚印的人。",
      next: "检查附近覆泥的石块，看是否留有接触痕迹。",
      thought: "如果他没有失足，那么有人在他毫无防备时靠近了他。"
    },
    lake_hand: {
      kicker: "普莱奈帕莱 · 巨石",
      title: "湿泥中的巨大手印",
      lead: "石面朝向湖岸的一侧沾着厚泥。泥里有五道异常深的指痕，中间还夹着几根细麻纤维。",
      fact: "手印宽约普通成年人的两倍，尺寸与英戈尔施塔特窗外和地窖里的脚印比例一致。",
      inference: "一个体型异常高大的人曾在这里停留，而且就在威廉靠近水边的时间前后。",
      next: "查看湖边帆布下发现的遗体。",
      thought: "两年了。我以为只要不回日内瓦，那间实验室就离我很远。"
    },
    lake_body: {
      kicker: "普莱奈帕莱 · 打捞船",
      title: "验尸记录",
      lead: "渔夫把帆布拉开一角。威廉安静地躺着，颈侧一片深紫；验尸官在纸上画下几枚环绕颈部的指印。",
      fact: "威廉已经死亡。颈部瘀痕由数枚巨大指印组成，指距远大于普通成年人或贾斯汀。",
      inference: "这是把“异常高大的人”与威廉之死连接起来最直接的物证。它不能证明具体身份，却足以排除贾斯汀单独行凶。",
      next: "四条核心记录已齐。雷暴会照亮对岸——注意树丛。",
      thought: "我认得那种指距。我亲手设计过那双手，甚至还称赞过它们的比例。"
    },
    lake_figure: {
      kicker: "普莱奈帕莱 · 雷暴",
      title: "闪电下的人影",
      lead: "雷声劈开湖面。白光只持续了短短一瞬：对岸树丛间站着一个超过两米高的身影，浅黄的眼睛正望向你。",
      fact: "维克多看见异常高大的身影出现在对岸，随后消失在树后。剪影体型与造物相符。",
      inference: "造物确实来到过日内瓦。你尚无证据证明他杀人，但他不再是两年前那场雨中毫无踪迹的离开者。",
      next: "警方已经逮捕贾斯汀。前往法庭，整理哪些是证据、哪些只是推论。",
      thought: "他找到我了。或者，他一直都知道我在哪里。"
    }
  };

  function inspectLakeSpot(id) {
    const observation = LAKE_OBSERVATIONS[id];
    if (!observation) return;
    if (state.evidence.includes(id)) {
      const evidence = EVIDENCE[id];
      audio.unlock();
      openModal({
        kicker: "已记录的证据",
        title: evidence.title,
        body: `
          <div class="fact-box"><b>客观事实</b><p>${evidence.fact}</p></div>
          <div class="inference-box"><b>它能说明</b><p>${evidence.meaning}</p></div>
        `,
        actions: [{ label: "返回湖岸", primary: true }]
      });
      return;
    }
    const obsForModal = id === "lake_body" ? { ...observation, next: "查看四条核心记录是否齐全。若齐全，闪电将照亮对岸树丛。" } : observation;
    showObservation({
      ...obsForModal,
      evidenceId: id,
      continueLabel: "记入证据板",
      onContinue: checkLakeProgress
    });
  }

  function inspectLakeFigure() {
    if (state.evidence.includes("lake_figure")) {
      showCaption("对岸树丛恢复了黑暗。雷声滚过湖面，那个身影已经不在那里。");
      return;
    }
    showObservation({
      ...LAKE_OBSERVATIONS.lake_figure,
      evidenceId: "lake_figure",
      continueLabel: "前往法庭",
      onContinue: checkLakeProgress
    });
  }

  function checkLakeProgress() {
    const coreComplete = LAKE_CORE.every(id => state.evidence.includes(id));
    if (coreComplete && !state.flags.figureVisible) {
      state.flags.figureVisible = true;
      audio.thunder();
      flash();
      refreshScene(false);
      saveGame();
      showToast("雷电照亮了对岸：一个异常高大的身影出现在树丛前。");
      return;
    }
    if (state.evidence.includes("lake_figure") && !state.flags.courtUnlocked) {
      state.flags.courtUnlocked = true;
      refreshUI();
      saveGame();
      showObservation({
        kicker: "新地点已解锁",
        title: "贾斯汀正在接受听证",
        lead: "警方在贾斯汀口袋里找到了卡罗琳的肖像。她说不清肖像为何在那里，于是被控谋杀威廉。",
        fact: "贾斯汀是弗兰肯斯坦家的年轻女仆。目前唯一公开指向她的物品，是一张出现在她口袋里的肖像。",
        inference: "真正的问题是：肖像如何到了她身上？现有材料不足以证明她参与谋杀。",
        next: "打开左侧房间栏进入法庭，把六张记录放进“直接事实、合理推论、无证据指控”三类。",
        thought: "如果我说出造物的事，他们会把我当成疯子；如果我不说，贾斯汀就要替我的沉默承担后果。",
        continueLabel: "进入法庭",
        onContinue: () => {
          state.scene = "court";
          refreshScene(true);
          saveGame();
        }
      });
    }
  }

  function inspectTrialBoard() {
    if (!state.flags.trialSolved) openTrialPuzzle();
    else showCaption("证据板已经分类完成。直接事实、合理推论与无证据指控被清楚分开。");
  }

  function inspectJustine() {
    showCaption("贾斯汀反复说着同一句话：“我不知道它为什么会在我的口袋里。”她没有提到任何巨人，也没有人相信这种说法有用。");
  }

  function inspectJudge() {
    showCaption("庭长提醒陪审团：法庭只接受可核验的人证、物证与验尸记录，不接受无法证明的超自然叙述。");
  }

  const DIAL_ORDER = ["wind", "heart", "bolt", "eye", "moon", "cloud", "sun", "star", "drop"];

  function glyphSvg(id, size = "") {
    const symbol = SYMBOLS[id];
    return `<svg viewBox="0 0 40 40" ${size ? `width="${size}" height="${size}"` : ""} aria-hidden="true">${symbol.icon}</svg>`;
  }

  function openSymbolPuzzle() {
    const dials = state.puzzle.symbolDials;
    const body = `
      <p class="puzzle-note"><b>机关说明：</b>标本柜有三列图案转轮。每列下方的箭头可以切换图案，三列都设置正确时柜门会打开。</p>
      <div class="dial-grid">
        ${dials.map((value, index) => {
          const id = DIAL_ORDER[value];
          return `
            <div class="dial">
              <button type="button" data-dial="${index}" data-dir="-1" aria-label="第${index + 1}列向上切换">▲</button>
              <div class="dial-display">${glyphSvg(id)}</div>
              <button type="button" data-dial="${index}" data-dir="1" aria-label="第${index + 1}列向下切换">▼</button>
              <span class="dial-name">第 ${index + 1} 列 · ${SYMBOLS[id].label}</span>
            </div>
          `;
        }).join("")}
      </div>
      <div class="puzzle-status">提示会在“瓦尔德曼便笺”和案卷里随时查看。</div>
    `;
    openModal({
      kicker: "机关 · 标本柜",
      title: "生命的三道门",
      body,
      closable: true
    });
    $$("[data-dial]", els.modalBody).forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.dial);
        const dir = Number(button.dataset.dir);
        state.puzzle.symbolDials[index] = (state.puzzle.symbolDials[index] + dir + DIAL_ORDER.length) % DIAL_ORDER.length;
        audio.tick();
        saveGame();
        if (state.puzzle.symbolDials[0] === 0 && state.puzzle.symbolDials[1] === 1 && state.puzzle.symbolDials[2] === 2) {
          completeSymbolPuzzle();
        } else {
          openSymbolPuzzle();
        }
      });
    });
  }

  function completeSymbolPuzzle() {
    if (state.flags.cabinetSolved) return;
    state.flags.cabinetSolved = true;
    closeModal(false);
    addEvidence("reagents");
    addThought("生命的三道门", "风代表呼吸，心代表循环，闪电代表神经。三列转轮同时对齐时，柜门像胸腔一样向两侧打开。");
    audio.unlock();
    showObservation({
      kicker: "机关已解开 · 标本柜",
      title: "蓝矾晶体与空玻璃瓶",
      lead: "最下一层暗格滑开。里面放着一罐蓝色晶体和一只用软木塞封住的空瓶。",
      fact: "标本柜中的物品：蓝矾晶体、空玻璃瓶。",
      inference: "蓝矾是配方中的溶质；空瓶可以去地窖装雨水。二者需要与雨水分开取得，再在道具栏组合。",
      next: "带着空瓶去地窖接雨水。风暴钟也在地窖里。",
      thought: "这些是我亲手封存的。我把材料留在家里，却把真正的危险留在实验室。",
      items: ["vitriol", "empty_bottle"],
      continueLabel: "收下两件物品"
    });
  }

  function openStormPuzzle() {
    const indices = [4, 5, 2, 6];
    const dials = state.puzzle.stormDials;
    const body = `
      <p class="puzzle-note"><b>机关说明：</b>风暴钟有四个图案转轮。按一定顺序排列，它们会拼成雷暴到来前的气象变化。</p>
      <div class="dial-grid four">
        ${dials.map((value, index) => {
          const id = DIAL_ORDER[value];
          return `
            <div class="dial">
              <button type="button" data-storm="${index}" data-dir="-1" aria-label="第${index + 1}格向上切换">▲</button>
              <div class="dial-display">${glyphSvg(id)}</div>
              <button type="button" data-storm="${index}" data-dir="1" aria-label="第${index + 1}格向下切换">▼</button>
              <span class="dial-name">第 ${index + 1} 格 · ${SYMBOLS[id].label}</span>
            </div>
          `;
        }).join("")}
      </div>
      <div class="puzzle-status">卧室窗外也有一组四格图案，顺序与这里相同。</div>
    `;
    openModal({
      kicker: "机关 · 地窖风暴钟",
      title: "四格风暴",
      body,
      closable: true
    });
    $$("[data-storm]", els.modalBody).forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.storm);
        const dir = Number(button.dataset.dir);
        state.puzzle.stormDials[index] = (state.puzzle.stormDials[index] + dir + DIAL_ORDER.length) % DIAL_ORDER.length;
        audio.tick();
        saveGame();
        const solved = dials.every((value, i) => value === indices[i]);
        if (solved) completeStormPuzzle();
        else openStormPuzzle();
      });
    });
  }

  function completeStormPuzzle() {
    if (state.flags.clockSolved) return;
    state.flags.clockSolved = true;
    closeModal(false);
    addEvidence("clock_removed");
    addThought("雷暴时刻", "指针与月亮、云、闪电、太阳逐一重合。钟面下方弹出一枚黄铜圆盘，边缘刻着细密刻度。");
    audio.unlock();
    showObservation({
      kicker: "机关已解开 · 风暴钟",
      title: "黄铜刻度盘",
      lead: "最后一格转到太阳时，钟柜内部发出四声轻重不同的齿轮响。后板缩进，一枚圆盘滑出来。",
      fact: "风暴钟后的暗格藏着黄铜刻度盘。四个图案的正确顺序与卧室窗外罗盘一致。",
      inference: "它就是石台装置清单里的时序刻度盘。现在只需再准备导电液。",
      next: "如果已有蓝矾和空瓶，就带空瓶去左侧木桶接雨水；随后在道具栏组合晶体与雨水。",
      thought: "齿轮咬合时，我的心跳也跟着快了半拍。再过一小时，雷暴就会抵达屋顶。",
      evidenceId: "clock_removed",
      items: ["timing_disc"],
      continueLabel: "收起刻度盘"
    });
  }

  function machineSlotsHtml(status = "", statusClass = "") {
    const requirements = [
      { key: "solution", number: "①", name: "导电液", hint: "硫酸铜溶液；由蓝矾晶体与雨水组合" },
      { key: "electrode", number: "②", name: "铜制电极", hint: "可从书房书桌抽屉取得" },
      { key: "timing_disc", number: "③", name: "时序刻度盘", hint: "藏在风暴钟机关后方" }
    ];
    return `
      <p class="puzzle-note"><b>装置说明：</b>点击空槽会自动装入道具栏中对应的部件。三槽都填满后，才能开始导线机关。</p>
      <div class="machine-panel">
        ${requirements.map(req => {
          const filled = !!state.puzzle.machineSlots[req.key];
          return `
            <button class="machine-slot ${filled ? "is-filled" : ""}" type="button" data-slot="${req.key}" ${filled ? "disabled" : ""}>
              <span class="slot-number">${req.number}</span>
              <span><b>${req.name}</b><small>${filled ? ITEMS[req.key].desc : req.hint}</small></span>
              <span class="slot-state">${filled ? "已安装" : hasItem(req.key) ? "可装入" : "缺少"}</span>
            </button>
          `;
        }).join("")}
      </div>
      <div class="puzzle-status ${statusClass}">${status || "三件部件必须全部装入，装置才会响应左边的雷暴电流。"}</div>
    `;
  }

  function openMachinePuzzle(status = "", statusClass = "") {
    const allReady = Object.values(state.puzzle.machineSlots).every(Boolean);
    openModal({
      kicker: "机关 · 石台动力装置",
      title: "三个空槽",
      body: machineSlotsHtml(status, statusClass),
      closable: true,
      actions: allReady ? [{
        label: "打开导线机关",
        primary: true,
        close: false,
        onClick: () => {
          closeModal(false);
          openWirePuzzle();
        }
      }] : []
    });
    $$(".machine-slot:not(.is-filled)", els.modalBody).forEach(button => {
      button.addEventListener("click", () => {
        const key = button.dataset.slot;
        if (!hasItem(key)) {
          const missing = key === "solution" ? "导电液还没制成。需要蓝矾晶体、装水的玻璃瓶，并在道具栏组合。" : key === "electrode" ? "铜制电极还在书房。用黄铜钥匙打开书桌抽屉。" : "时序刻度盘藏在地窖风暴钟里。按窗外罗盘的四格顺序调整机关。";
          audio.wrong();
          openMachinePuzzle(missing, "error");
          return;
        }
        removeItem(key);
        state.puzzle.machineSlots[key] = true;
        audio.pickup();
        const nowReady = Object.values(state.puzzle.machineSlots).every(Boolean);
        if (nowReady) {
          state.flags.machineReady = true;
          addEvidence("machine_ready");
          addThought("装置就绪", "蓝色液体进入管道，铜电极发出轻微嗡鸣，刻度盘自行转到十一点。接下来只剩导线。");
          audio.success();
          saveGame();
          openMachinePuzzle("三槽已满。装置正在等待雷暴电流。", "success");
        } else {
          saveGame();
          openMachinePuzzle(`已装入${ITEMS[key].name}。还缺其他部件。`, "");
        }
      });
    });
  }

  const BIT = { N: 1, E: 2, S: 4, W: 8 };
  const SIDE_INDEX = { N: 0, E: 1, S: 2, W: 3 };
  const INDEX_SIDE = ["N", "E", "S", "W"];
  const OPPOSITE = { N: "S", E: "W", S: "N", W: "E" };
  const DELTA = { N: [-1, 0], E: [0, 1], S: [1, 0], W: [0, -1] };

  function rotateMask(mask, turns) {
    let next = mask;
    for (let t = 0; t < ((turns % 4) + 4) % 4; t++) {
      let rotated = 0;
      Object.entries(BIT).forEach(([side, bit]) => {
        if (next & bit) {
          const newSide = INDEX_SIDE[(SIDE_INDEX[side] + 1) % 4];
          rotated |= BIT[newSide];
        }
      });
      next = rotated;
    }
    return next;
  }

  function wireSvg(mask) {
    const ends = { N: "20 3", E: "37 20", S: "20 37", W: "3 20" };
    const lines = Object.keys(BIT)
      .filter(side => mask & BIT[side])
      .map(side => `<path d="M20 20L${ends[side]}" />`)
      .join("");
    return `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${lines}<circle cx="20" cy="20" r="5" fill="currentColor" stroke="none"/></svg>`;
  }

  function analyzeWireCircuit() {
    const energized = new Set();
    const queue = [{ r: 0, c: 0, entry: "N" }];
    const seen = new Set();
    let solved = false;
    while (queue.length) {
      const current = queue.shift();
      const key = `${current.r},${current.c},${current.entry}`;
      if (seen.has(key)) continue;
      seen.add(key);
      if (current.r < 0 || current.r > 2 || current.c < 0 || current.c > 3) continue;
      const index = current.r * 4 + current.c;
      const mask = rotateMask(WIRE_TARGET[index], state.puzzle.wires[index]);
      const entryBit = BIT[current.entry];
      if (!(mask & entryBit)) continue;
      energized.add(index);
      const exits = INDEX_SIDE.filter(side => side !== current.entry && (mask & BIT[side]));
      exits.forEach(out => {
        if (index === 11 && out === "S") {
          solved = true;
          return;
        }
        const [dr, dc] = DELTA[out];
        queue.push({ r: current.r + dr, c: current.c + dc, entry: OPPOSITE[out] });
      });
    }
    return { energized, solved };
  }

  function openWirePuzzle(message = "", statusClass = "") {
    const analysis = analyzeWireCircuit();
    const body = `
      <p class="puzzle-note"><b>机关说明：</b>点击导线格，将它顺时针旋转四分之一圈。电流从左上入口进入，必须沿相接连通到右下出口。</p>
      <div class="wire-board-wrap">
        <div class="wire-grid">
          ${WIRE_TARGET.map((mask, index) => `
            <button class="wire-tile ${analysis.energized.has(index) ? "energized" : ""}" type="button"
              data-wire="${index}" style="--rotation:${state.puzzle.wires[index] * 90}deg"
              aria-label="第${Math.floor(index / 4) + 1}排第${(index % 4) + 1}格导线，点击旋转">
              ${wireSvg(mask)}
            </button>
          `).join("")}
        </div>
      </div>
      <div class="wire-legend"><span>菱形导线可点击旋转</span><span>亮绿色表示电流已经通过</span></div>
      <div class="puzzle-status ${statusClass}">${message || `目前已有 ${analysis.energized.size}/12 格导线接入回路。`}</div>
    `;
    openModal({
      kicker: "最终机关 · 雷暴回路",
      title: "把电流引到石台",
      body,
      wide: true,
      closable: true
    });
    $$("[data-wire]", els.modalBody).forEach(button => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.wire);
        state.puzzle.wires[index] = (state.puzzle.wires[index] + 1) % 4;
        audio.tick();
        saveGame();
        const result = analyzeWireCircuit();
        if (result.solved) completeWirePuzzle();
        else openWirePuzzle(`已接入 ${result.energized.size}/12 格。检查相邻格子的出口是否彼此正对。`);
      });
    });
  }

  function completeWirePuzzle() {
    if (state.flags.wireSolved) return;
    state.flags.wireSolved = true;
    closeModal(false);
    saveGame();
    audio.electric();
    audio.thunder();
    flash();
    addThought("回路闭合", "最后一格转了半圈，十二段导线同时亮起。雷声贴着屋顶滚过，玻璃瓶像一排被点燃的心脏。");
    showObservation({
      kicker: "回路已经闭合",
      title: "石台开始震动",
      lead: "电流从左上角撞进回路，沿着导线一格一格跳到石台。白布被没有风的气流掀起。",
      fact: "雷暴电流已经通过完整导线回路进入石台装置。",
      inference: "装置将在几分钟内完成启动；造物即将醒来。",
      next: "看向石台。无论接下来发生什么，都无法再回到通电之前。",
      thought: "成功近在眼前。我却没有想象中那样兴奋。",
      continueLabel: "看向石台",
      onContinue: () => playAwakeningStep(0)
    });
  }

  function openChoiceModal({ kicker, title, body, choices, onPick }) {
    openModal({
      kicker,
      title,
      body: `
        <p>${body}</p>
        <div class="choice-list">
          ${choices.map((choice, index) => `
            <button class="choice-button" type="button" data-choice="${choice.id}" data-key="${index + 1}">
              ${choice.text}<small>${choice.note || ""}</small>
            </button>
          `).join("")}
        </div>
      `,
      closable: false
    });
    $$(".choice-button", els.modalBody).forEach(button => {
      button.addEventListener("click", () => {
        audio.click();
        onPick(button.dataset.choice);
      });
    });
  }

  function playAwakeningStep(step) {
    if (step === 0) {
      audio.heartbeat();
      openModal({
        kicker: "造物之夜 · 十一点",
        title: "雷暴抵达屋顶",
        body: `
          <p class="observation-lead">白布滑落到地面。躺在石台上的身体胸口猛地抬起，像一具被无形之手拉紧的弓。</p>
          <div class="fact-box"><b>你看到的</b><p>固定带一根接一根绷紧。玻璃瓶中的蓝光沿导线汇向石台。</p></div>
          <div class="thought-box"><b>维克多的念头</b><p>如果他睁开眼，死亡就不再是绝对的。我会证明这一点。</p></div>
        `,
        closable: false,
        actions: [{
          label: "看向石台",
          primary: true,
          close: false,
          onClick: () => {
            audio.electric();
            playAwakeningStep(1);
          }
        }]
      });
      return;
    }
    if (step === 1) {
      audio.stinger();
      flash();
      openModal({
        kicker: "造物之夜 · 苏醒",
        title: "他睁开了眼睛",
        body: `
          <p class="observation-lead">那具身体坐了起来。皮带的断口弹向两侧，一只过于宽大的手撑住石台。</p>
          <div class="fact-box"><b>你看到的</b><p>他的皮肤呈蜡黄色，黑色长发贴在额前，浅色眼睛湿润而茫然。他看向你，慢慢抬起右手。</p></div>
          <div class="thought-box"><b>维克多的念头</b><p>那不是标本该有的动作。他在等我回应。</p></div>
        `,
        closable: false,
        actions: [{
          label: "他向你伸出手",
          primary: true,
          close: false,
          onClick: askSpokenChoice
        }]
      });
      return;
    }
  }

  function askSpokenChoice() {
    openChoiceModal({
      kicker: "三层回答 · 第一层",
      title: "最先脱口而出的话",
      body: "他的手停在半空，和你之间只有不到一步。你听见自己的声音先于思考响起——",
      choices: [
        { id: "away", text: "“别动。”", note: "把他当成正在靠近的危险。" },
        { id: "success", text: "“我成功了。”", note: "目光仍落在自己的成就上。" },
        { id: "heard", text: "“你……听得见我吗？”", note: "第一次把问题问向另一个生命。" }
      ],
      onPick: id => {
        state.choices.spoken = id;
        askInnerChoice();
      }
    });
  }

  function askInnerChoice() {
    openChoiceModal({
      kicker: "三层回答 · 第二层",
      title: "同一刻的内心",
      body: "话已经离开嘴唇。可另一个更轻的念头正在胸口成形。它不会被他听见，却会决定你怎样记住这一夜——",
      choices: [
        { id: "notspecimen", text: "“他不是一个标本。”", note: "你看见了他作为人的一部分。" },
        { id: "record", text: "“我必须把现象记录下来。”", note: "用观察隔开恐惧与责任。" },
        { id: "hide", text: "“不能让任何人知道。”", note: "门还没打开，你已经在找锁。" }
      ],
      onPick: id => {
        state.choices.inner = id;
        askJournalChoice();
      }
    });
  }

  function askJournalChoice() {
    openChoiceModal({
      kicker: "三层回答 · 第三层",
      title: "今晚要怎样写进手记",
      body: "雷声在屋顶裂开。你必须留下一行字，好让将来的自己相信这件事真的发生过。",
      choices: [
        { id: "created", text: "「我赋予了死物生命。」", note: "只记录成就，不记录那个伸向你的手势。" },
        { id: "afraid", text: "「他醒了。我却不敢靠近。」", note: "至少承认恐惧存在。" },
        { id: "blank", text: "（留下空白，任墨迹洇开）", note: "拒绝写下，也拒绝理解。" }
      ],
      onPick: id => {
        state.choices.journal = id;
        const entry = {
          created: "「我赋予了死物生命。」只记录成就，不记录那个伸向我的手。",
          afraid: "「他醒了。我却不敢靠近。」我把恐惧留在纸上，却仍没有留在屋里。",
          blank: "那一页最终什么也没写。墨迹洇开，像白布上多出一块污痕。"
        }[id];
        addThought("造物之夜的手记", entry);
        finishAwakeningNight();
      }
    });
  }

  function finishAwakeningNight() {
    const spokenLine = {
      away: "我说了“别动”。",
      success: "我说了“我成功了”。",
      heard: "我问他能否听见我。"
    }[state.choices.spoken];
    openModal({
      kicker: "造物之夜 · 逃离",
      title: "你没有握住那只手",
      body: `
        <p class="observation-lead">${spokenLine}他却认真地看着我。那只手仍停在半空，而我的手始终没有伸过去。</p>
        <div class="fact-box"><b>接下来发生的事</b><p>我转身推开门，逃进雨里。亨利在清晨找到我，把我带回住所。接下来发生了什么，我的记忆断成一片高烧中的黑暗。</p></div>
        <div class="thought-box"><b>维克多的念头</b><p>只要我睡着，今晚就会结束。只要我不回去，那间实验室就暂时不存在。</p></div>
      `,
      closable: false,
      actions: [{
        label: "在卧室醒来",
        primary: true,
        close: false,
        onClick: () => {
          closeModal(false);
          state.flags.awake = true;
          state.scene = "bedroom";
          refreshScene(false);
          saveGame();
          audio.heartbeat();
          showObservation({
            kicker: "雨夜之后 · 次日清晨",
            title: "高烧退去，造物不见了",
            lead: "亨利的敲门声把你惊醒。手背上仍残留试剂灼伤，实验室的方向却异常安静。",
            fact: "你在卧室醒来。昨夜造物仍留在实验室石台上，但现在没有任何声音从楼下传来。",
            inference: "他已经不在石台，也不太可能整夜都留在实验室。必须检查屋内现场，判断他去了哪里。",
            next: "检查卧室高窗、实验室石台和地窖出口。找齐三条核心现场记录后，时间将推进到两年后的日内瓦。",
            thought: "我可以当作那只是一场高烧中的幻觉。可床边的湿脚印不属于我。",
            continueLabel: "开始调查",
            onContinue: () => {
              audio.setScene("bedroom");
              refreshUI();
            }
          });
        }
      }]
    });
  }

  function trialBoardHtml(selected, error = "", wrong = []) {
    const assignments = state.puzzle.trialAssignments;
    const unassigned = TRIAL_CARDS.filter(card => !assignments[card.id]);
    const buckets = [
      { id: "fact", label: "直接事实" },
      { id: "inference", label: "合理推论" },
      { id: "unsupported", label: "无证据指控" }
    ];
    return `
      <p class="puzzle-note"><b>操作方法：</b>先点一张卡片，再点下方三个分类栏之一。已经放下的卡片可以再次点击移动。</p>
      <div class="trial-instructions">
        <div><b>直接事实</b>现场记录、验尸结果或亲眼所见，可以被核验。</div>
        <div><b>合理推论</b>由事实推导而来，但还不能单独证明。</div>
        <div><b>无证据指控</b>没有事实支持，只凭怀疑或偏见。</div>
      </div>
      <div class="trial-card-pool" id="trialPool">
        ${unassigned.length ? unassigned.map(card => `
          <button class="trial-card ${selected === card.id ? "is-selected" : ""}" type="button" data-card="${card.id}">${card.text}</button>
        `).join("") : '<span style="color:rgba(220,211,190,.4);font-size:10px">所有卡片都已放入分类栏。点击“检查分类”。</span>'}
      </div>
      <div class="trial-columns">
        ${buckets.map(bucket => `
          <div class="trial-column ${selected ? "is-target" : ""}" data-bucket="${bucket.id}">
            <b>${bucket.label}</b>
            ${TRIAL_CARDS.filter(card => assignments[card.id] === bucket.id).map(card => `
              <button class="trial-card ${selected === card.id ? "is-selected" : ""} ${wrong.includes(card.id) ? "wrong" : ""}" type="button" data-card="${card.id}">${card.text}</button>
            `).join("")}
          </div>
        `).join("")}
      </div>
      <div class="trial-selected-hint">${selected ? "已选中一张记录，请点击一个分类栏。" : "请选择一张记录。"}</div>
      <div class="puzzle-status ${error ? "error" : ""}">${error}</div>
    `;
  }

  function openTrialPuzzle(error = "", wrong = []) {
    const selected = state.puzzle.trialSelected;
    const allAssigned = Object.keys(state.puzzle.trialAssignments).length === TRIAL_CARDS.length;
    openModal({
      kicker: "机关 · 法庭证据板",
      title: "哪些能证明，哪些只是判断？",
      body: trialBoardHtml(selected, error, wrong),
      wide: true,
      closable: true,
      actions: allAssigned ? [{
        label: "检查分类",
        primary: true,
        close: false,
        onClick: validateTrialBoard
      }] : []
    });
    $$("[data-card]", els.modalBody).forEach(button => {
      button.addEventListener("click", event => {
        event.stopPropagation();
        state.puzzle.trialSelected = state.puzzle.trialSelected === button.dataset.card ? null : button.dataset.card;
        audio.click();
        openTrialPuzzle();
      });
    });
    $$("[data-bucket]", els.modalBody).forEach(column => {
      column.addEventListener("click", () => {
        const cardId = state.puzzle.trialSelected;
        if (!cardId) {
          audio.wrong();
          openTrialPuzzle("先从上方或已有分类里选中一张记录。");
          return;
        }
        state.puzzle.trialAssignments[cardId] = column.dataset.bucket;
        state.puzzle.trialSelected = null;
        audio.tick();
        saveGame();
        openTrialPuzzle();
      });
    });
  }

  function validateTrialBoard() {
    const assignments = state.puzzle.trialAssignments;
    const wrong = TRIAL_CARDS.filter(card => assignments[card.id] !== card.bucket).map(card => card.id);
    if (wrong.length) {
      audio.wrong();
      openTrialPuzzle(`还有 ${wrong.length} 张记录放错了。红色描边的记录需要重新分类。`, wrong);
      return;
    }
    state.flags.trialSolved = true;
    state.puzzle.trialSelected = null;
    closeModal(false);
    audio.success();
    addThought("证据板完成", "验尸记录、肖像和目击描述是事实；“巨人在湖边”和“威廉很可能死于巨人之手”是由事实支持的推论；“贾斯汀与巨人合谋”则没有任何证据。");
    saveGame();
    setTimeout(askTestimony, 180);
  }

  function askTestimony() {
    openChoiceModal({
      kicker: "法庭 · 最后选择",
      title: "你要说出全部真相吗？",
      body: "审判即将结束。你知道贾斯汀没有杀死威廉，但真相包含一个法庭不会相信的生命。",
      choices: [
        { id: "truth", text: "“请让我作证。凶手不是她。”", note: "说出造物与自己的责任，即使法庭拒绝采信。" },
        { id: "silent", text: "保持沉默。", note: "避免被当成疯子，让贾斯汀独自承担判决。" }
      ],
      onPick: resolveTestimony
    });
  }

  function resolveTestimony(id) {
    state.choices.testimony = id;
    state.flags.sentenceDone = true;
    if (id === "truth") {
      addThought("我的证词", "我站起来，要求作证。我说自己创造了一个活着的生命，说它出现在湖畔。庭长敲了三次槌，命人把我带回座位：没有物证能支持这样的陈述。");
    } else {
      addThought("我的沉默", "我坐着不动。只要不开口，就没人能证明造物存在，也没人能把昨夜真正发生的事写进判决。贾斯汀回头看了我一眼。");
    }
    addEvidence("trial_result");
    saveGame();
    const truth = id === "truth";
    showObservation({
      kicker: "法庭 · 判决",
      title: "贾斯汀被判定有罪",
      lead: truth ? "你喊出“凶手不是她”，并讲述那具由尸骸拼成的身体。法庭安静了几秒，随后要求你坐下。" : "你最终没有站起来。陪审团只花了很短时间便达成一致。",
      fact: truth
        ? "维克多当庭承认创造并抛弃了一个生命，但超自然叙述没有任何可核验物证。陪审团仍判贾斯汀谋杀罪成立。"
        : "维克多没有提供任何能解释肖像来源的证据。贾斯汀因无法说明肖像为何在她口袋里，被陪审团判定谋杀罪成立。",
      inference: "无论维克多是否开口，法庭都不可能仅凭“巨人存在”改判。他的沉默或证词改变的是自己是否尝试承担责任，而不是判决结果。",
      next: "贾斯汀被执行死刑。维克多无法继续留在日内瓦，独自前往阿尔卑斯山，希望冰川能让他停止思考。",
      thought: truth ? "他们不相信我。最可怕的是：即便相信，我仍然是那个把她送上绞刑架的人。" : "判决已经结束。我却比任何时候都更清楚：真正杀死威廉的手，是从我的实验室里走出去的。",
      evidenceId: "trial_result",
      continueLabel: "离开日内瓦",
      onContinue: showMountainTransition
    });
  }

  function showMountainTransition() {
    if (activeTransition) activeTransition.remove();
    const overlay = document.createElement("div");
    overlay.className = "chapter-transition";
    overlay.innerHTML = `
      <div class="transition-copy">
        <p class="overline">数月后 · 夏末</p>
        <h2>阿尔卑斯山</h2>
        <p>贾斯汀死后，维克多随亨利来到阿尔卑斯山。他独自走入蒙坦维尔的冰川裂谷，希望白色雪原能替他遮住法庭里最后那一眼。</p>
        <button id="goAlps" class="btn btn-primary" type="button"><span>走进冰川</span><b>→</b></button>
      </div>
    `;
    document.body.appendChild(overlay);
    activeTransition = overlay;
    audio.heartbeat();
    $("#goAlps", overlay).addEventListener("click", () => {
      overlay.remove();
      activeTransition = null;
      state.phase = "mountain";
      state.scene = "alps";
      refreshScene(false);
      saveGame();
      showToast("点击冰面上的造物，听他说完。");
    });
  }

  function launchCreatureTestimony() {
    if (!window.FrankensteinStory) {
      showToast("剧情模块尚未载入，请刷新页面后重试。");
      return;
    }
    window.FrankensteinStory.open({
      resume: true,
      onExit: () => {
        saveGame();
        refreshTitle();
      },
      onComplete: data => {
        state.flags.storyComplete = true;
        state.storyResult = data;
        addThought("完整证词", "冰原上的故事已经讲完。造物与我之间的每一次选择，都不再能靠“怪物”两个字概括。");
        saveGame();
      }
    });
  }

  function startCreatureDialogue() {
    if (state.choices.mountain) {
      if (window.FrankensteinStory && window.FrankensteinStory.isComplete()) {
        showCaption("造物的证词已经讲完。若想重读，可以从标题页继续完整故事。");
        return;
      }
      const resumed = window.FrankensteinStory && window.FrankensteinStory.hasProgress();
      openModal({
        kicker: resumed ? "故事进度已保存" : "第二章 · 造物的证词",
        title: resumed ? "继续听造物讲述" : "雪地里的长篇证词",
        body: resumed
          ? "<p>上一次的证词停在半途。造物仍在等你回应。</p>"
          : "<p>阿尔卑斯的对峙只是一个开头。接下来将以角色对话、立绘和心理独白展开造物离开实验室后的全部经历，直到奥克尼、婚礼之夜和北极冰海。</p>",
        actions: [{
          label: resumed ? "继续故事" : "进入证词",
          primary: true,
          close: false,
          onClick: () => {
            closeModal(false);
            launchCreatureTestimony();
          }
        }, { label: "稍后再说" }]
      });
      return;
    }
    audio.stinger();
    openModal({
      kicker: "蒙坦维尔冰川",
      title: "“你创造了我，却连名字也不愿给。”",
      body: `
        <p class="observation-lead">那身影从冰脊后滑下，步子快得不像人类。他停在几步之外，没有抬手，只是望着你。</p>
        <div class="fact-box"><b>你看到的</b><p>他的皮肤与衣服已经被风雪磨旧，身形比造物之夜更瘦。浅黄色眼睛仍然像那晚一样盯着你。</p></div>
        <div class="thought-box"><b>造物说的话</b><p>“我在普莱奈帕莱看见你。你没有看我，只看见自己的罪。”</p></div>
      `,
      closable: false,
      actions: [{
        label: "回答他",
        primary: true,
        close: false,
        onClick: () => openMountainChoice()
      }]
    });
  }

  function openMountainChoice() {
    openChoiceModal({
      kicker: "蒙坦维尔冰川 · 回答",
      title: "你先问什么？",
      body: "风从山口灌下来，把你们之间的雪吹成一条细线。",
      choices: [
        { id: "kill", text: "“威廉是你杀的吗？”", note: "先追问结果。" },
        { id: "want", text: "“你想从我这里得到什么？”", note: "先确认他的来意。" },
        { id: "return", text: "“跟我回日内瓦。”", note: "把他当作可以押送的人。" }
      ],
      onPick: id => {
        state.choices.mountain = id;
        const response = {
          kill: {
            title: "“你只想知道一具尸体。”",
            text: "“你现在只想知道一具尸体，却不愿知道一个生命为何变成这样。先听我说完，再决定谁更像怪物。”"
          },
          want: {
            title: "“一个能听我说话的人。”",
            text: "“你给了我生命，却没有给过我一次完整的注视。我要的不是你的血，是你先知道我在雪里、在湖边、在那间棚屋里看见了什么。”"
          },
          return: {
            title: "“回去接受谁的审判？”",
            text: "“接受创造我的人，还是只知道我外表的人？你可以用绳索带我回去，但你无法用绳索让他们看见我。”"
          }
        }[id];
        addThought("冰川上的回答", response.text);
        saveGame();
        openModal({
          kicker: "造物的回答",
          title: response.title,
          body: `
            <p class="observation-lead">${response.text}</p>
            <div class="fact-box"><b>已确认</b><p>造物已经学会完整的语言和人的情感。他的表达清楚、有目的地要求你听完他的经历。</p></div>
            <div class="inference-box"><b>接下来</b><p>继续判断他是否杀人之前，必须先听完他从英戈尔施塔特离开后的两年经历。</p></div>
          `,
          closable: false,
          actions: [{
            label: "沉默地听完",
            primary: true,
            close: false,
            onClick: finishCase
          }]
        });
      }
    });
  }

  function finishCase() {
    closeModal(false);
    addEvidence("trial_result");
    saveGame();
    const minutes = Math.max(1, Math.round(getElapsedSeconds() / 60));
    const solvedCount = [
      state.flags.cabinetSolved,
      state.flags.clockSolved,
      state.flags.machineReady,
      state.flags.wireSolved,
      state.flags.trailFound,
      state.flags.trialSolved,
      state.evidence.includes("lake_figure")
    ].filter(Boolean).length;
    const ending = state.choices.inner === "notspecimen" && state.choices.testimony === "truth"
      ? {
          name: "《迟到的注视》",
          label: "第一章结局 · 开始理解",
          text: "你在造物醒来的第一夜看见了“一个人”，后来又在法庭上试图说出他的名字。这没有救下贾斯汀，也没有消除造物的仇恨，但“怪物”不再只是一个你不敢回想的轮廓。"
        }
      : state.choices.inner === "hide" && state.choices.testimony === "silent"
        ? {
            name: "《关上的门》",
            label: "第一章结局 · 沉默",
            text: "从实验室到法庭，你每一次都选择把门关上。造物成了无人知道的生命，贾斯汀成了无人解释的凶手，而你保住了自己的姓氏。"
          }
        : {
            name: "《尚未结束的审判》",
            label: "第一章结局 · 悬而未决",
            text: "你留下过证词，也逃离过现场；你曾看见造物的需要，也始终害怕他的存在。威廉、贾斯汀和造物都还在等待同一个问题的答案：创造者对后果负有多少责任？"
          };
    const testimony = state.choices.testimony === "truth" ? "当庭说出真相" : "保持沉默";
    const inner = {
      notspecimen: "他不是一个标本",
      record: "先记录一切",
      hide: "不能让任何人知道"
    }[state.choices.inner];
    openModal({
      kicker: "第一章 · 可游玩案件完成",
      title: "第一章结束：阿尔卑斯的证词",
      body: `
        <p>造物没有在冰川上攻击你。他要求你听完他离开实验室后的经历：他怎样学会语言、怎样在棚屋外观察一家人、怎样一次次被驱赶。故事还没有结束。</p>
        <div class="ending-name"><small>${ending.label}</small>${ending.name}</div>
        <p>${ending.text}</p>
        <div class="result-grid">
          <div><b>${minutes}</b><span>调查分钟</span></div>
          <div><b>${state.evidence.length}</b><span>证据记录</span></div>
          <div><b>${solvedCount}/7</b><span>核心机关</span></div>
          <div><b>${state.flags.cabinetSolved && state.flags.clockSolved ? "是" : "否"}</b><span>完成探索</span></div>
        </div>
        <div class="fact-box"><b>贯穿本章的清晰主题</b><p>知识本身不是怪物。创造一个生命，却拒绝理解、照顾和承担他带来的后果，才让噩梦开始。</p></div>
        <div class="thought-box"><b>你的判断</b><p>造物醒来时，你的第一反应是“${inner}”；在法庭上，你选择“${testimony}”。</p></div>
      `,
      closable: false,
      actions: [
        {
          label: "进入第二章：造物的证词",
          primary: true,
          close: false,
          onClick: () => {
            closeModal(false);
            launchCreatureTestimony();
          }
        },
        {
          label: "暂时回到标题",
          onClick: () => {
            saveGame();
            refreshTitle();
            switchScreen(els.titleScreen);
          }
        }
      ]
    });
    audio.success();
  }

  function getHintSteps() {
    if (state.phase === "chapter1" && !state.flags.awake) {
      if (!state.flags.coatSearched) {
        return ["先把卧室看一遍：左侧衣钩上挂着一件不属于房间主人日常摆设的外套。", "点击“挂在衣钩上的外套”，打开口袋。", "拿起“黄铜钥匙”，然后打开左侧房间栏前往书房。"];
      }
      if (!state.flags.drawerOpen) {
        return ["钥匙柄上刻着地点；书房里也有同名的锁孔提示。", "在书房先点道具栏里的黄铜钥匙，再点书桌抽屉。", "抽屉会给出铜制电极、铁门钥匙和装置清单。"];
      }
      if (!state.flags.labUnlocked) {
        return ["实验室在三个普通房间之后；房间栏里的“实验室”已经出现锁标记。", "先在地窖选中“铁门钥匙”，再点击房间栏里的“实验室”，或直接点地窖铁门。", "进入实验室后先看右边的实验记录桌。"];
      }
      if (!state.flags.cabinetSolved || !state.flags.clockSolved || (!hasItem("solution") && !state.puzzle.machineSlots.solution)) {
        if (!state.flags.cabinetSolved) {
          return ["书房墙上便笺写了“生命的三道门”的顺序，标本柜正好有三列图案。", "三列从左到右应是：呼吸/风、循环/心脏、神经/闪电。", "点击书房“标本柜”，用上下箭头把三列调成风、心、闪电。"];
        }
        if (!state.flags.clockSolved) {
          return ["卧室高窗外有四格风向罗盘，地窖里也有四个数字转轮。", "两处顺序相同：月亮 → 云 → 闪电 → 太阳。", "点击地窖“风暴钟机关”，把四格从左到右调成月、云、闪电、太阳。"];
        }
        if (!hasItem("solution") && !state.puzzle.machineSlots.solution) {
          return ["导电液需要两种东西在道具栏中组合，而不是在场景里直接使用。", "配方是蓝矾晶体 + 雨水。蓝矾在标本柜；空瓶也在那里。", "选中空瓶点地窖木桶装雨水；然后点蓝矾晶体，再点装水瓶（顺序反过来也可以）。"];
        }
      }
      if (state.flags.machineReady) {
        return ["装置三个槽已经填满，现在打开电流装置进入导线机关。", "电流从左上角进入，需要以下排最右格的下方为出口，路径像一条横穿三排的蛇。", "参考走法：上排全部向右，在右上角下转；中排全部向左，在左下角下转；下排全部向右并从右下角出去。"];
      }
      return ["装置缺少导电液、铜电极、时序刻度盘；点击左边电流装置可以看到每件部件的来源。", "先在书房和地窖找齐部件，再回到实验室点击电流装置；有对应道具时，直接点击空槽即可装入。", "三槽装好后点击“打开导线机关”。导线规则的口诀是：上排向右、中排向左、下排向右。"];
    }
    if (state.phase === "chapter1" && state.flags.awake) {
      const missing = POST_WAKE_CORE.filter(id => !state.evidence.includes(id));
      const names = missing.map(id => id === "wet_footprints" ? "卧室高窗" : id === "lab_empty" ? "实验室石台" : "地窖煤炉");
      return [
        "造物已经不在石台。你不需要找隐藏按钮，只需检查三处会留下离开痕迹的现场。",
        `还缺：${names.join("、")}。目标面板会勾选已经完成的现场。`,
        "分别点击卧室“高窗与风向罗盘”、实验室“白布下的造物”、地窖“煤炉与通风管”。三条都记录后会自动跳到两年后。"
      ];
    }
    if (state.phase === "geneva" && !state.flags.figureVisible) {
      const missing = LAKE_CORE.filter(id => !state.evidence.includes(id));
      const where = missing.map(id => id === "lake_witness" ? "左侧守门人窗口" : id === "lake_reeds" ? "中下方芦苇" : id === "lake_hand" ? "左下方石块" : "右下方帆布与打捞船");
      return [
        "湖岸有四个菱形热点；页面左上角目标面板会逐项打勾。",
        `还没调查：${where.join("、")}。`,
        "依次点完这四处；第四条记录完成后雷暴自动触发，对岸树丛会出现新的红色热点。"
      ];
    }
    if (state.phase === "geneva" && !state.flags.courtUnlocked) {
      return ["四条核心湖岸记录已经齐了，新身影出现在画面右上方树丛前。", "点击“对岸树丛中的身影”。", "把目击记录也记入证据板，法庭和贾斯汀的案件就会解锁。"];
    }
    if (state.phase === "geneva" && !state.flags.trialSolved) {
      const missingCount = TRIAL_CARDS.length - Object.keys(state.puzzle.trialAssignments).length;
      if (missingCount > 0) {
        return ["先不用判断全部卡片；在法庭打开“悬在庭中的证据板”。", "每张卡都要先点选，再点下方三个分类栏之一。", `还有 ${missingCount} 张卡未分类。验尸记录、口袋里的肖像、闪电下的身影是直接事实；“很可能死于”与“故意放进”是推论，“合谋”没有证据。`];
      }
      return ["六张卡都已放入栏中，可以点“检查分类”；红色描边的就是放错的卡。", "注意动词：“记录/发现/看见”是事实；“很可能/故意”是推论；“合谋”没有任何材料支持。", "正确分类：直接事实＝颈部指印、口袋肖像、闪电身影；合理推论＝巨人与死亡有关、巨人故意放肖像；无证据＝贾斯汀合谋。"];
    }
    if (state.phase === "geneva") {
      return ["证据板已经完成。关闭面板后，法庭会询问维克多是否作证。", "两种选择都不会改变贾斯汀被判有罪的原著结果；区别在于维克多是否尝试说出责任。", "作出选择后，从判决面板点击“离开日内瓦”，再通过时间卡前往阿尔卑斯。"];
    }
    return [
      "阿尔卑斯场景只有一个推进剧情的核心热点。",
      "点击冰面中央那个高大人形“站在冰面上的造物”。",
      "依次听他说完，回答一个问题，再点击“沉默地听完”即可完成本章。"
    ];
  }

  function showHints() {
    const hints = getHintSteps();
    const labels = ["方向", "线索", "具体做法"];
    openModal({
      kicker: "一点提示",
      title: "先自己试试看",
      body: `
        <div class="hint-stack">
          ${hints.slice(0, hintReveal + 1).map((hint, index) => `
            <div class="hint-step"><small>${labels[index]}</small><p>${hint}</p></div>
          `).join("")}
        </div>
      `,
      actions: hintReveal < hints.length - 1
        ? [
            { label: "回到调查", primary: true },
            {
              label: "再提示一点",
              close: false,
              onClick: () => {
                closeModal(false);
                hintReveal++;
                showHints();
              }
            }
          ]
        : [{ label: "回到调查", primary: true }]
    });
    audio.click();
  }

  function showTutorial() {
    openModal({
      kicker: "调查方法 · 一分钟",
      title: "先看事实，再作判断",
      body: `
        <p><b>移动：</b>左上角房间栏可直接切换已发现地点；带锁的地点要先在场景中获得对应钥匙。</p>
        <p><b>调查：</b>点击画面里的菱形标记。线索会简短记入案卷，不需要逐条按照说明操作。</p>
        <p><b>道具：</b>点道具把它选中，再点场景物件使用。两件道具需要组合时，先点其中一件，再点另一件。</p>
        <p><b>卡住时：</b>点右上角“提示”，每次只显示一点；需要时再继续展开。</p>
        <p><b>案卷：</b>“案卷”会按章节归档所有事实、人物介绍和维克多的主观手记。</p>
      `,
      closable: false,
      actions: [{ label: "开始调查", primary: true }]
    });
  }

  function renderIntroCard() {
    const card = INTRO_CARDS[introIndex];
    els.introKicker.textContent = card.kicker;
    els.introTitle.textContent = card.title;
    els.introText.textContent = card.text;
    els.introProgress.innerHTML = INTRO_CARDS.map((_, index) => `<i class="${index === introIndex ? "active" : ""}"></i>`).join("");
    els.introNext.querySelector("span").textContent = introIndex === INTRO_CARDS.length - 1 ? "进入案件" : "继续";
    const panel = $(".intro-panel");
    panel.style.animation = "none";
    void panel.offsetWidth;
    panel.style.animation = "";
  }

  function startNewGame() {
    state = freshState();
    introIndex = 0;
    try { localStorage.removeItem(SAVE_KEY); } catch (error) {}
    audio.start();
    renderIntroCard();
    switchScreen(els.introScreen);
  }

  function finishIntro() {
    state = freshState();
    audio.start();
    switchScreen(els.gameScreen);
    refreshScene(false);
    saveGame();
    showTutorial();
  }

  function continueGame() {
    const saved = loadSave();
    if (!saved) {
      startNewGame();
      return;
    }
    state = saved;
    state.startedAt = Date.now();
    audio.start();
    switchScreen(els.gameScreen);
    refreshScene(false);
    showToast("已恢复上次自动存档。");
  }

  function handleModalActionButton() {}

  // 事件绑定与初始化
  els.startButton.addEventListener("click", startNewGame);
  els.continueButton.addEventListener("click", continueGame);
  els.premiseButton.addEventListener("click", showPremise);
  els.introNext.addEventListener("click", () => {
    audio.click();
    if (introIndex < INTRO_CARDS.length - 1) {
      introIndex++;
      renderIntroCard();
    } else {
      finishIntro();
    }
  });
  els.introSkip.addEventListener("click", finishIntro);

  els.modalClose.addEventListener("click", () => closeModal());
  els.modalBackdrop.addEventListener("click", event => {
    if (event.target === els.modalBackdrop) closeModal();
  });

  els.hintButton.addEventListener("click", () => {
    hintReveal = 0;
    showHints();
  });
  els.notebookButton.addEventListener("click", () => openNotebook("evidence"));
  els.notebookClose.addEventListener("click", closeNotebook);
  els.caseTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      caseTab = tab.dataset.tab;
      audio.click();
      updateCaseFile();
    });
  });
  els.homeButton.addEventListener("click", () => {
    saveGame();
    refreshTitle();
    switchScreen(els.titleScreen);
  });
  els.menuButton.addEventListener("click", showMenu);
  els.deselectButton.addEventListener("click", deselectItem);

  const toggleSound = async () => {
    await audio.start();
    audio.setEnabled(!audio.enabled);
    audio.click();
  };
  els.soundButton.addEventListener("click", toggleSound);
  els.titleSoundButton.addEventListener("click", toggleSound);

  els.stage.addEventListener("pointermove", event => {
    if (els.stage.dataset.camera !== "wide" || !els.sceneArt) return;
    const rect = els.stage.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    els.stage.style.setProperty("--camera-x", `${clamp(-nx * 1.5, -0.75, 0.75)}%`);
    els.stage.style.setProperty("--camera-y", `${clamp(-ny * 1.1, -0.55, 0.55)}%`);
  });

  els.stage.addEventListener("pointerleave", () => {
    els.stage.style.setProperty("--camera-x", "0%");
    els.stage.style.setProperty("--camera-y", "0%");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (els.notebookDrawer.classList.contains("is-open")) closeNotebook();
      else if (!els.modalBackdrop.hidden) closeModal();
    }
    if (event.key.toLowerCase() === "h" && els.gameScreen.classList.contains("is-active") && els.modalBackdrop.hidden) {
      hintReveal = 0;
      showHints();
    }
  });

  setInterval(() => {
    if (els.gameScreen.classList.contains("is-active")) saveGame();
  }, 15000);

  refreshTitle();
  updateCaseFile();
  refreshInventory();

  // 支持直接预览章节，正常流程从标题页进入。
  const previewHash = window.location.hash;
  if (previewHash === "#game") {
    state = freshState();
    state.flags.coatSearched = true;
    state.flags.drawerOpen = true;
    state.flags.cabinetSolved = true;
    state.flags.clockSolved = true;
    state.flags.labUnlocked = true;
    state.scene = "lab";
    switchScreen(els.gameScreen);
    refreshScene(false);
  } else if (previewHash === "#awake") {
    state = freshState();
    state.flags.coatSearched = true;
    state.flags.drawerOpen = true;
    state.flags.cabinetSolved = true;
    state.flags.clockSolved = true;
    state.flags.labUnlocked = true;
    state.flags.machineReady = true;
    state.flags.wireSolved = true;
    state.flags.awake = true;
    state.scene = "bedroom";
    switchScreen(els.gameScreen);
    refreshScene(false);
  } else if (previewHash === "#geneva") {
    state = freshState();
    state.phase = "geneva";
    state.scene = "lake";
    switchScreen(els.gameScreen);
    refreshScene(false);
  } else if (previewHash === "#court") {
    state = freshState();
    state.phase = "geneva";
    state.scene = "court";
    state.flags.courtUnlocked = true;
    LAKE_CORE.forEach(id => state.evidence.push(id));
    state.evidence.push("lake_figure");
    switchScreen(els.gameScreen);
    refreshScene(false);
  } else if (previewHash === "#alps") {
    state = freshState();
    state.phase = "mountain";
    state.scene = "alps";
    switchScreen(els.gameScreen);
    refreshScene(false);
  }

  // 手机横屏引导：安装版由 manifest 固定横屏；浏览器版提供一次手势内的横屏启动。
  const rotateGate = $("#rotateGate");
  const portraitContinueButton = $("#portraitContinueButton");
  const landscapeButton = $("#landscapeButton");
  const rotateHint = $("#rotateHint");
  const exitLandscapeButton = $("#exitLandscapeButton");

  function buildForcedLandscapeStyles() {
    if ($("#forced-landscape-rules")) return;
    const style = document.createElement("style");
    style.id = "forced-landscape-rules";
    document.head.appendChild(style);
    [...document.styleSheets].forEach(sheet => {
      if (sheet.ownerNode && sheet.ownerNode.id === "forced-landscape-rules") return;
      let rules;
      try { rules = [...sheet.cssRules]; } catch (error) { return; }
      rules.forEach(rule => {
        if (rule.type !== CSSRule.MEDIA_RULE) return;
        const condition = rule.conditionText || rule.media.mediaText || "";
        if (!condition.includes("orientation: landscape") || !condition.includes("max-height: 600px")) return;
        [...rule.cssRules].forEach(inner => {
          if (!inner.selectorText || !inner.style) return;
          const selector = inner.selectorText
            .split(",")
            .map(part => `body.force-landscape ${part.trim()}`)
            .join(",");
          try {
            style.sheet.insertRule(`${selector}{${inner.style.cssText}}`, style.sheet.cssRules.length);
          } catch (error) {}
        });
      });
    });
  }

  function enableForcedLandscape() {
    if (window.matchMedia("(orientation: landscape)").matches) return;
    document.body.classList.remove("allow-portrait");
    buildForcedLandscapeStyles();
    document.body.classList.add("force-landscape");
  }

  function disableForcedLandscape() {
    document.body.classList.remove("force-landscape");
  }

  function syncForcedLandscape() {
    if (document.body.classList.contains("force-landscape") && window.matchMedia("(orientation: landscape)").matches) {
      disableForcedLandscape();
    }
  }

  try {
    if (sessionStorage.getItem("frankenstein-allow-portrait") === "1") {
      document.body.classList.add("allow-portrait");
    }
  } catch (error) {}
  portraitContinueButton.addEventListener("click", () => {
    disableForcedLandscape();
    document.body.classList.add("allow-portrait");
    try { sessionStorage.setItem("frankenstein-allow-portrait", "1"); } catch (error) {}
  });
  landscapeButton.addEventListener("click", async () => {
    rotateHint.textContent = "正在尝试切换为横屏…";
    try {
      const root = document.documentElement;
      if (!document.fullscreenElement && root.requestFullscreen) {
        await root.requestFullscreen();
      }
      if (screen.orientation && typeof screen.orientation.lock === "function") {
        await screen.orientation.lock("landscape");
        rotateHint.textContent = "横屏模式已启动。";
        return;
      }
      throw new Error("Orientation lock unavailable");
    } catch (error) {
      // 部分微信/QQ 内置浏览器和 iOS 浏览器不支持方向锁定，改用界面级旋转。
      enableForcedLandscape();
    }
  });
  exitLandscapeButton.addEventListener("click", async () => {
    disableForcedLandscape();
    if (document.fullscreenElement && document.exitFullscreen) {
      try { await document.exitFullscreen(); } catch (error) {}
    }
  });
  window.addEventListener("resize", syncForcedLandscape);
  window.addEventListener("orientationchange", () => setTimeout(syncForcedLandscape, 120));

  if ("serviceWorker" in navigator && (location.protocol === "https:" || ["localhost", "127.0.0.1"].includes(location.hostname))) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js", { scope: "./" }).catch(() => {});
    });
  }

})();
