(() => {
  "use strict";

  const SAVE_KEY = "frankenstein-creature-testimony-v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const BACKGROUNDS = {
    road() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="srsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#385751"/><stop offset=".55" stop-color="#a8b7a7"/><stop offset="1" stop-color="#152a25"/></linearGradient><radialGradient id="srsun"><stop stop-color="#f4e8b8" stop-opacity=".7"/><stop offset="1" stop-color="#f4e8b8" stop-opacity="0"/></radialGradient></defs>
        <rect width="1600" height="900" fill="url(#srsky)"/><circle cx="1210" cy="180" r="240" fill="url(#srsun)"/><circle cx="1210" cy="180" r="72" fill="#e5dfbd" opacity=".55"/>
        <path d="M0 510L180 370L330 470L520 290L710 500L870 380L1050 490L1260 310L1450 480L1600 390V900H0Z" fill="#607973" opacity=".78"/>
        <path d="M0 585C280 500 520 560 780 620S1260 510 1600 590V900H0Z" fill="#17342f"/>
        <path d="M690 900C760 720 840 640 920 570C870 700 780 790 730 900Z" fill="#c1ad7b" opacity=".44"/>
        <g opacity=".82"><path d="M180 600L250 290L320 600Z" fill="#10241f"/><path d="M280 615L330 360L385 615Z" fill="#16342d"/><path d="M1300 590L1380 250L1460 590Z" fill="#10241f"/></g>
      </svg>`;
    },
    hovel() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="hvWarm"><stop stop-color="#ffd98d" stop-opacity=".64"/><stop offset="1" stop-color="#9f5b28" stop-opacity=".04"/></linearGradient><linearGradient id="hvDark" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#040b0a"/><stop offset=".5" stop-color="#0c1d18"/><stop offset="1" stop-color="#281f13"/></linearGradient></defs>
        <rect width="1600" height="900" fill="#07120f"/>
        <g fill="#0d1c18" stroke="#31463d" stroke-width="5"><rect x="0" y="0" width="240" height="900"/><rect x="250" y="0" width="245" height="900"/><rect x="505" y="0" width="250" height="900"/><rect x="770" y="0" width="255" height="900"/><rect x="1040" y="0" width="260" height="900"/><rect x="1315" y="0" width="285" height="900"/></g>
        <g fill="url(#hvWarm)"><path d="M205 220Q450 120 640 260L630 760Q420 830 205 710Z"/><path d="M995 250Q1220 110 1430 220L1430 720Q1230 830 990 710Z"/></g>
        <g opacity=".78"><circle cx="1130" cy="450" r="62" fill="#0b1612"/><path d="M1060 500C1010 600 1020 760 990 900H1290C1260 745 1260 590 1200 500Z" fill="#0d1814"/><circle cx="1260" cy="500" r="50" fill="#1f2820"/><path d="M1210 545C1175 640 1180 750 1155 900H1370C1350 730 1345 610 1305 545Z" fill="#30271c"/></g>
        <g fill="#c6a55e" opacity=".7"><rect x="865" y="520" width="72" height="190" rx="12"/><path d="M902 408C866 474 876 525 902 550C932 516 942 470 902 408Z" fill="#ffda83"/></g>
        <path d="M0 0H1600V900H0Z" fill="url(#hvDark)" opacity=".28"/>
      </svg>`;
    },
    cottage() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="ctwall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#433b2c"/><stop offset="1" stop-color="#141712"/></linearGradient><radialGradient id="ctfire"><stop stop-color="#ffe39a" stop-opacity=".85"/><stop offset=".4" stop-color="#d07c37" stop-opacity=".35"/><stop offset="1" stop-color="#5c2a1e" stop-opacity="0"/></radialGradient></defs>
        <rect width="1600" height="900" fill="url(#ctwall)"/><path d="M0 660L230 515H1370L1600 660V900H0Z" fill="#111b17"/>
        <g transform="translate(660 90)"><rect width="280" height="390" fill="#0c1614" stroke="#77674a" stroke-width="18"/><path d="M140 0V390M0 180H280" stroke="#77674a" stroke-width="12"/><rect x="18" y="18" width="112" height="145" fill="#263c37"/><rect x="150" y="18" width="112" height="145" fill="#263c37"/></g>
        <circle cx="800" cy="700" r="410" fill="url(#ctfire)" opacity=".36"/>
        <g transform="translate(280 410)"><circle cx="95" cy="80" r="62" fill="#9f9781"/><path d="M32 90C35 15 155 15 160 90" fill="#d7d0b7"/><path d="M22 120C50 70 143 70 174 120L220 360H-20Z" fill="#4c5549"/><path d="M68 86h20M115 86h20M87 114c12 8 25 8 37 0" fill="none" stroke="#26332d" stroke-width="5"/></g>
        <g transform="translate(1020 480)"><rect x="0" y="0" width="300" height="235" fill="#30271d" stroke="#8a7654" stroke-width="7"/><path d="M25 30H275M25 98H275M25 165H275" stroke="#8a7654" stroke-width="5"/><g fill="#233f37"><rect x="45" y="42" width="30" height="55"/><rect x="88" y="35" width="36" height="62"/></g><g fill="#76372e"><rect x="158" y="40" width="34" height="57"/><rect x="205" y="33" width="32" height="64"/></g></g>
      </svg>`;
    },
    fire() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><radialGradient id="bfire"><stop stop-color="#ffcf69" stop-opacity=".92"/><stop offset=".35" stop-color="#c74628" stop-opacity=".58"/><stop offset="1" stop-color="#1e1110" stop-opacity="0"/></radialGradient></defs>
        <rect width="1600" height="900" fill="#091311"/><circle cx="800" cy="590" r="510" fill="url(#bfire)" opacity=".62"/>
        <path d="M170 730L300 430L500 560L690 310L910 560L1100 390L1430 730Z" fill="#0b1714"/>
        <g fill="#e78036" opacity=".82"><path d="M650 720C590 620 670 560 690 460C745 555 800 590 770 720Z"/><path d="M800 720C770 600 870 530 900 420C965 540 1010 610 940 720Z"/><path d="M910 720C940 640 1020 620 1045 530C1100 625 1090 690 1035 730Z"/></g>
        <g fill="#ffd47d" opacity=".78"><path d="M700 720C665 665 720 620 730 570C770 635 790 670 765 720Z"/><path d="M885 720C855 650 910 610 925 555C965 625 980 670 940 720Z"/></g>
      </svg>`;
    },
    river() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="rvsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#17292c"/><stop offset="1" stop-color="#718580"/></linearGradient><linearGradient id="rvwater" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#29494b"/><stop offset="1" stop-color="#09191b"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#rvsky)"/><g fill="#1b3230" opacity=".8"><path d="M0 360L180 200L360 350L520 170L720 380L900 210L1100 360L1300 180L1600 390V520H0Z"/></g>
        <path d="M0 455H1600V900H0Z" fill="url(#rvwater)"/><g fill="none" stroke="#9bc0b6" stroke-opacity=".24" stroke-width="5"><path d="M0 545C230 490 420 580 620 530S1020 480 1240 550S1460 540 1600 500"/><path d="M0 660C280 600 440 710 730 640S1190 610 1600 680"/><path d="M0 780C280 710 560 800 850 740S1350 730 1600 790"/></g>
        <g transform="translate(710 545)"><circle cx="58" cy="44" r="34" fill="#bdb49e"/><path d="M25 56C24 2 92 0 97 56" fill="#4b4134"/><path d="M18 128C28 72 92 68 106 128L130 270H-5Z" fill="#7b6e5a"/><path d="M0 120C65 105 115 130 145 160" fill="none" stroke="#a49a80" stroke-width="18"/></g>
      </svg>`;
    },
    glacier() {
      return BACKGROUNDS.road().replace("id=\"srsky\"", "id=\"glsky\"").replaceAll("url(#srsky)", "url(#glsky)");
    },
    study() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="stwallx" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1c352f"/><stop offset="1" stop-color="#091310"/></linearGradient><radialGradient id="stlamp"><stop stop-color="#ffe0a0" stop-opacity=".75"/><stop offset="1" stop-color="#d39248" stop-opacity="0"/></radialGradient></defs>
        <rect width="1600" height="900" fill="url(#stwallx)"/><rect y="640" width="1600" height="260" fill="#101713"/>
        <g transform="translate(480 90)"><rect width="660" height="475" fill="#101a17" stroke="#7d6a48" stroke-width="16"/><path d="M50 80H610V390H50Z" fill="#b89f73"/><path d="M90 340C220 250 340 370 480 260S570 260 590 300V390H90Z" fill="#3d604f"/><circle cx="515" cy="145" r="48" fill="#923c31"/><path d="M250 160C350 120 430 170 520 140" fill="none" stroke="#6f4933" stroke-width="6" stroke-dasharray="16 10"/></g>
        <circle cx="1180" cy="490" r="290" fill="url(#stlamp)" opacity=".5"/>
        <g transform="translate(1085 430)"><rect x="45" y="180" width="100" height="250" fill="#17251f" stroke="#7d6a48" stroke-width="5"/><rect x="85" y="70" width="18" height="120" fill="#b7a37a"/><path d="M94 70C70 42 84 24 94 3C112 28 118 48 94 70Z" fill="#ffd987"/></g>
        <g transform="translate(160 470)"><rect width="330" height="205" fill="#26342c" stroke="#7a735b" stroke-width="6"/><path d="M30 28H290L310 54H20Z" fill="#bdaa80"/></g>
      </svg>`;
    },
    orkney() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="orwall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#263a38"/><stop offset="1" stop-color="#080e0e"/></linearGradient><radialGradient id="orglow"><stop stop-color="#9ee3d6" stop-opacity=".48"/><stop offset="1" stop-color="#367b78" stop-opacity="0"/></radialGradient></defs>
        <rect width="1600" height="900" fill="#102120"/><rect width="1600" height="900" fill="url(#orwall)" opacity=".7"/>
        <path d="M0 0H1600V900H0Z" fill="none" stroke="#4c625d" stroke-width="18"/>
        <g transform="translate(1150 90)"><path d="M0 340V110C0 25 130 0 130 0S260 25 260 110V340Z" fill="#091414" stroke="#67807b" stroke-width="10"/><rect x="18" y="25" width="224" height="300" fill="#183638"/><path d="M130 25V325M18 143H242" stroke="#07100f" stroke-width="10"/></g>
        <circle cx="770" cy="475" r="380" fill="url(#orglow)" opacity=".46"/>
        <g transform="translate(470 355)"><path d="M0 220C90 95 225 68 340 80C455 48 590 110 700 220Z" fill="#7e8c83" stroke="#c2c7b8" stroke-opacity=".5" stroke-width="5"/><path d="M0 220H700V310H0Z" fill="#172724" stroke="#63736d" stroke-width="5"/></g>
        <g fill="#111e1c" stroke="#60706b" stroke-width="4"><rect x="230" y="500" width="240" height="160"/><circle cx="350" cy="480" r="68"/><rect x="790" y="490" width="220" height="170"/></g>
      </svg>`;
    },
    wedding() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="wdsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#0f2025"/><stop offset=".55" stop-color="#314a4d"/><stop offset="1" stop-color="#071112"/></linearGradient><radialGradient id="wdmoon"><stop stop-color="#d9d9b8" stop-opacity=".68"/><stop offset="1" stop-color="#788e89" stop-opacity="0"/></radialGradient></defs>
        <rect width="1600" height="900" fill="url(#wdsky)"/><circle cx="1230" cy="180" r="250" fill="url(#wdmoon)"/><circle cx="1230" cy="180" r="78" fill="#d1d0b0" opacity=".38"/>
        <g fill="none" stroke="#d2a94f" stroke-opacity=".62" stroke-width="5"><path d="M250 100L410 35L350 150L520 70L450 190L610 130"/><path d="M900 80L1040 130L980 145L1120 210"/></g>
        <path d="M0 500C270 430 500 520 760 470S1260 420 1600 500V900H0Z" fill="#0a1818"/>
        <g transform="translate(190 335)"><path d="M0 330L90 70H400L510 330Z" fill="#101d1b" stroke="#68746d" stroke-width="6"/><rect x="120" y="155" width="120" height="160" fill="#263b38" stroke="#9a8258" stroke-width="5"/><path d="M230 300H445V410H230Z" fill="#14221f" stroke="#68746d" stroke-width="4"/></g>
        <g transform="translate(1020 430)" fill="#050b0a"><circle cx="56" cy="44" r="45"/><path d="M34 82C-16 110-28 200-8 310H128C146 205 128 108 74 80Z"/><circle cx="42" cy="42" r="5" fill="#e1bd63"/><circle cx="67" cy="42" r="5" fill="#e1bd63"/><path d="M35 63C48 72 63 72 76 63" fill="none" stroke="#b34033" stroke-width="6"/></g>
      </svg>`;
    },
    ship() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="shsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a9bfba"/><stop offset=".5" stop-color="#d4d7ca"/><stop offset="1" stop-color="#6d8885"/></linearGradient><linearGradient id="shsea"><stop stop-color="#486b70"/><stop offset="1" stop-color="#0c2226"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#shsky)"/><circle cx="1240" cy="150" r="230" fill="#eee6c5" opacity=".22"/><path d="M0 480C300 410 570 510 820 460S1300 420 1600 490V900H0Z" fill="url(#shsea)"/>
        <g fill="none" stroke="#c2d1c8" stroke-opacity=".32" stroke-width="5"><path d="M0 600C230 540 430 650 680 580S1120 560 1600 620"/><path d="M0 730C300 660 560 770 850 700S1330 680 1600 740"/></g>
        <path d="M190 545H1250L1100 760H350Z" fill="#1a2927" stroke="#70827b" stroke-width="8"/><path d="M310 545V210M1020 545V170" stroke="#5b6d67" stroke-width="14"/><path d="M325 220L760 370L325 440Z" fill="#cad0c4" opacity=".46"/><path d="M1005 180L710 365L1005 440Z" fill="#bcc6bb" opacity=".35"/>
        <g transform="translate(420 625)"><rect x="0" y="0" width="230" height="145" fill="#0c1816" stroke="#73827b" stroke-width="5"/><path d="M25 95H205M50 95V130M180 95V130" stroke="#6e7d76" stroke-width="8"/></g>
      </svg>`;
    },
    arctic() {
      return `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="arsky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#13272c"/><stop offset=".6" stop-color="#809893"/><stop offset="1" stop-color="#d0d3c7"/></linearGradient></defs>
        <rect width="1600" height="900" fill="url(#arsky)"/><circle cx="1180" cy="180" r="180" fill="#d8dfd0" opacity=".18"/>
        <path d="M0 500L210 360L360 450L570 250L780 455L980 320L1190 440L1400 270L1600 470V900H0Z" fill="#5c7774" opacity=".78"/>
        <path d="M0 590L260 460L470 590L720 420L980 605L1230 470L1600 610V900H0Z" fill="#c8cdc1" opacity=".82"/>
        <g transform="translate(570 430)"><circle cx="52" cy="42" r="40" fill="#050b0a"/><path d="M30 78C-10 112-10 190 2 270H108C124 188 118 108 72 78Z" fill="#050b0a"/><circle cx="40" cy="40" r="5" fill="#dfbd67"/><circle cx="64" cy="40" r="5" fill="#dfbd67"/><path d="M34 60C47 67 58 67 70 60" fill="none" stroke="#a93b30" stroke-width="5"/></g>
      </svg>`;
    }
  };

  const PEOPLE = {
    victor: { name: "维克多", role: "创造者", colors: ["#d4c8a9", "#1d2823", "#506359"], hair: "#302e2a", eye: "#73867c", long: false, coat: "#263f37" },
    creature: { name: "造物", role: "无名的新生者", colors: ["#b6ae96", "#222c29", "#687368"], hair: "#0b1210", eye: "#dfbd67", long: true, coat: "#15231f", stitch: true },
    oldman: { name: "德拉西", role: "失明的父亲", colors: ["#b8ad93", "#30342e", "#727362"], hair: "#d9d3c0", eye: "#aaa68f", long: false, coat: "#4d5145", old: true },
    felix: { name: "菲利克斯", role: "农舍的长子", colors: ["#cdb99a", "#2b352d", "#526552"], hair: "#6a4a31", eye: "#516d5f", long: false, coat: "#314f42" },
    agatha: { name: "阿加莎", role: "农舍的女儿", colors: ["#ddc8ae", "#453a32", "#806b57"], hair: "#8b6845", eye: "#7f694c", long: true, coat: "#6b4b42" },
    safie: { name: "萨菲", role: "来自东方的旅人", colors: ["#e1c6a9", "#302c2b", "#7d5948"], hair: "#171a19", eye: "#66766a", long: true, coat: "#6f3e42", scarf: true },
    henry: { name: "亨利·克莱瓦尔", role: "维克多的挚友", colors: ["#d9c8ad", "#30382f", "#6b7b61"], hair: "#7c5b38", eye: "#63806c", long: false, coat: "#405c4c" },
    elizabeth: { name: "伊丽莎白", role: "维克多的未婚妻", colors: ["#e4ceb4", "#3f3a35", "#897367"], hair: "#b48850", eye: "#687e69", long: true, coat: "#6c8674" },
    walton: { name: "罗伯特·沃尔顿", role: "极地探险者", colors: ["#d6c5aa", "#283331", "#60716c"], hair: "#5c4632", eye: "#607c75", long: false, coat: "#273f49", scarf: true },
    magistrate: { name: "地方官", role: "日内瓦治安官", colors: ["#c9b99e", "#343530", "#686657"], hair: "#77705f", eye: "#6c6b5a", long: false, coat: "#3f4039", old: true }
  };

  function portraitSvg(id, mood = "neutral") {
    const p = PEOPLE[id];
    if (!p) return "";
    const [skin, shade, mid] = p.colors;
    const sad = ["sad", "afraid", "guilty", "tender"].includes(mood);
    const angry = ["angry", "fierce", "accusing"].includes(mood);
    const gentle = ["gentle", "tender", "calm"].includes(mood);
    const browTilt = sad ? -7 : angry ? 9 : 0;
    const mouth = angry
      ? "M204 242 Q230 228 258 242"
      : gentle
        ? "M204 236 Q232 250 260 234"
        : "M207 240 Q231 247 256 240";
    const hairLong = p.long
      ? `<path d="M126 170C108 282 133 403 164 524L232 492L188 248L311 248L272 500L343 530C371 395 372 261 344 165Z" fill="${p.hair}"/>`
      : "";
    const oldLines = p.old
      ? '<path d="M183 194L198 200M263 194L278 188M219 250L210 278M242 250L253 278" fill="none" stroke="#6d6859" stroke-opacity=".55" stroke-width="4"/>'
      : "";
    const scarf = p.scarf ? `<path d="M147 442C214 508 294 513 356 433L326 655H164Z" fill="#8c4038" opacity=".92"/>` : "";
    const stitch = p.stitch
      ? '<path d="M168 220C157 260 161 316 178 344M292 220C304 260 303 321 284 350M183 176L179 157M211 158L209 139M246 158L248 139M274 177L281 157" fill="none" stroke="#5d5148" stroke-width="4" stroke-dasharray="10 8"/>'
      : "";
    return `<svg viewBox="0 0 480 680" aria-hidden="true">
      <defs>
        <linearGradient id="coat-${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${p.coat}"/><stop offset="1" stop-color="${shade}"/></linearGradient>
        <radialGradient id="face-${id}" cx="48%" cy="38%" r="62%"><stop stop-color="${skin}"/><stop offset=".72" stop-color="${mid}"/><stop offset="1" stop-color="${shade}"/></radialGradient>
      </defs>
      <ellipse cx="238" cy="654" rx="175" ry="28" fill="#020605" opacity=".45"/>
      <path d="M84 680C77 553 101 450 159 398C187 373 198 354 199 325H283C284 356 298 375 326 399C382 447 407 554 399 680Z" fill="url(#coat-${id})" stroke="#b5aa88" stroke-opacity=".34" stroke-width="4"/>
      <path d="M198 327C212 372 267 379 284 327L301 429L237 482L174 429Z" fill="${skin}" opacity=".92"/>
      <path d="M149 180C150 104 190 68 241 68C296 68 334 108 333 181C332 264 290 336 238 348C187 336 148 263 149 180Z" fill="url(#face-${id})" stroke="#e7dcc2" stroke-opacity=".25" stroke-width="3"/>
      ${hairLong}
      <path d="M137 185C121 110 169 43 237 43C307 43 357 107 342 193C324 150 296 119 239 115C184 116 154 143 137 185Z" fill="${p.hair}"/>
      <path d="M168 191Q192 176 216 190" fill="none" stroke="${p.hair}" stroke-width="9" stroke-linecap="round" transform="rotate(${browTilt} 192 185)"/>
      <path d="M259 190Q284 176 307 191" fill="none" stroke="${p.hair}" stroke-width="9" stroke-linecap="round" transform="rotate(${-browTilt} 283 185)"/>
      <ellipse cx="192" cy="208" rx="30" ry="19" fill="#f0ead7" opacity=".66"/><ellipse cx="285" cy="208" rx="30" ry="19" fill="#f0ead7" opacity=".66"/>
      <circle cx="195" cy="209" r="12" fill="${p.eye}"/><circle cx="282" cy="209" r="12" fill="${p.eye}"/>
      <circle cx="198" cy="205" r="4" fill="#f5efd8" opacity=".8"/><circle cx="285" cy="205" r="4" fill="#f5efd8" opacity=".8"/>
      <path d="M238 210L229 247L242 251" fill="none" stroke="${shade}" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>
      <path d="${mouth}" fill="none" stroke="${p.stitch ? "#713832" : "#6d4e49"}" stroke-width="6" stroke-linecap="round"/>
      ${oldLines}${stitch}${scarf}
    </svg>`;
  }

  const CHAPTERS = [
    {
      id: "hut",
      kicker: "第二章 · 造物的证词",
      title: "棚屋里的眼睛",
      card: "“先听我说完。”造物在雪地里坐下。他讲述的第一年，不是杀戮，而是饥饿、火焰，以及一堵墙后温暖的声音。",
      bg: "road",
      beats: [
        { bg: "road", speaker: "造物", role: "雪山上的证词", portrait: "creature", mood: "sad", text: "“我离开你的实验室时，什么也不懂。阳光让我睁不开眼，雨水让我发抖，饥饿像一只手从里面抓住我。”" },
        { bg: "road", speaker: "造物", role: "第一次接触人类世界", portrait: "creature", mood: "neutral", text: "“我走进森林，找到一堆旅人留下的火。我伸手去摸——第一次知道火焰会痛。可我也学会了：干柴能让它继续活着。”" },
        { bg: "hovel", speaker: "旁白", text: "造物在一间农舍旁发现低矮的棚屋。木板之间有一道细缝，刚好能看见屋里的炉火和三个人。" },
        { bg: "hovel", speaker: "造物", role: "棚屋里的观察者", portrait: "creature", mood: "gentle", text: "“年轻的菲利克斯每天搬运木柴；阿加莎准备食物；失明的父亲坐在火边。他们很穷，却把仅有的面包分成三份。”" },
        { bg: "hovel", speaker: "维克多", role: "造物转述", thought: true, text: "棚屋里的黑暗没有声音。可我能想象，他第一次看见炉火时，把那里当成了世界唯一安全的地方。" },
        { type: "choice", prompt: "你怎样理解菲利克斯一家？", options: [
          { label: "“他们只是几个普通而贫穷的人。”", sub: "把善意看作偶然。", reply: "“普通。”造物重复了一遍，“对我来说，那是我见过最完整的幸福。”", bond: 1, duty: 0 },
          { label: "“他们在困境里仍愿意分享。”", sub: "承认苦难中的善意。", reply: "“是的。正因为看见他们分享，我才相信世上也许有一个地方，会容得下我。”", bond: 6, duty: 2 },
          { label: "“你当时更应该远离他们。”", sub: "把孤独当作安全。", reply: "“我已经远离所有火光。可人不能只靠不靠近别人活着。”", bond: -2, duty: 1 }
        ] },
        { bg: "hovel", speaker: "造物", role: "学习语言", portrait: "creature", mood: "gentle", text: "“他们开始教一位新来的女子说话。她叫萨菲，来自遥远的土耳其。她指着炉火说‘火’，指着面包说‘面包’，我也在墙缝后无声地重复。”" },
        { bg: "cottage", speaker: "旁白", text: "萨菲的父亲是阿拉伯基督徒，长期受到土耳其政府迫害。菲利克斯偶然遇见他，设法帮他越狱；事情败露后，德拉西一家被剥夺财产，流亡到这里。" },
        { bg: "cottage", speaker: "造物", role: "理解萨菲", portrait: "creature", mood: "sad", text: "“萨菲的母亲原是基督徒，后来被掳为奴。萨菲带着母亲留下的信来到农舍。我终于明白：他们每个人也都在失去故乡、亲人和过去。”" },
        { bg: "cottage", speaker: "造物", role: "书里的世界", portrait: "creature", mood: "neutral", text: "“我借着他们丢弃的书学会阅读。《失乐园》《普鲁塔克名人传》《维特之烦恼》，还有《帝国废墟》。书里有人类的高贵，也有我对自己的疑问。”" },
        { type: "choice", prompt: "读到《失乐园》时，你想到什么？", options: [
          { label: "“亚当和撒旦都不是你。”", sub: "拒绝让他用虚构解释现实。", reply: "“可亚当至少还有创造他的人陪他说话。撒旦至少还有同类。我两样都没有。”", bond: 2, duty: 3 },
          { label: "“你更像亚当：被迫承担别人的选择。”", sub: "看见他无辜的一面。", reply: "“也许。但亚当从未因为相貌被所有人赶走。”", bond: 6, duty: 3 },
          { label: "“你也可能成为撒旦。”", sub: "害怕恨意已经在他心里生根。", reply: "“我曾经这样害怕过。越没有人回答我，那个念头就越像真的。”", bond: 0, duty: 4 }
        ] },
        { bg: "hovel", speaker: "造物", role: "发现来历", portrait: "creature", mood: "afraid", text: "“我在衣服口袋里找到你的实验手记。看到‘父亲’这个字时，我几乎高兴得发抖——我是你的造物，我应该属于你。可你写下我的名字时，只写了‘实验’。”" },
        { bg: "cottage", speaker: "旁白", text: "一个午后，菲利克斯、阿加莎和萨菲都出了门。农舍里只剩失明的老德拉西。造物敲开了门。" },
        { bg: "cottage", speaker: "德拉西", role: "看不见的聆听者", portrait: "oldman", mood: "gentle", text: "“进来吧，旅人。我听得出你的脚步很疲惫。我不凭眼睛判断一个人，你坐下，我们谈谈。”" },
        { bg: "cottage", speaker: "造物", role: "第一次被温柔对待", portrait: "creature", mood: "tender", text: "“他听我说话，没有尖叫。我告诉他，我有一个创造者，却没有父亲；有一具会痛的身体，却没有名字。”" },
        { bg: "cottage", speaker: "维克多", role: "造物转述", thought: true, text: "我几乎忘了呼吸。一个素不相识的盲人，比我更早听懂了他说的“父亲”意味着什么。" },
        { bg: "cottage", speaker: "旁白", text: "门突然被推开。菲利克斯看见一个巨大身影跪在父亲脚边，抄起木棍就打。阿加莎和萨菲尖叫着逃出屋外。" },
        { bg: "fire", speaker: "菲利克斯", role: "恐惧化为暴力", portrait: "felix", mood: "angry", text: "“滚出去！你竟敢碰我父亲——怪物！”" },
        { bg: "fire", speaker: "造物", role: "被再次驱逐", portrait: "creature", mood: "sad", text: "“我没有还手。我只要抓住老人，他们会立刻停下。可我听见他也在喊：‘别伤害他，他是个可怜人。’那一刻我明白，连他也无法让我留下。”" },
        { bg: "fire", speaker: "旁白", text: "造物逃进夜色。他看着那间棚屋——那是他唯一见过的家。天亮前，他用枯枝点燃了农舍旁的空屋；火焰映在他眼睛里，像第一次触碰火时的疼痛。" },
        { bg: "river", speaker: "造物", role: "仍想救人", portrait: "creature", mood: "sad", text: "“后来我在河边看见一个女孩落水。我跳下去把她拖上岸。她的父亲却远远朝我开枪。我没有回头，只带着肩上的铅弹继续往山里走。”" },
        { type: "choice", prompt: "被他救起的女孩呢？", options: [
          { label: "“至少你救了她。”", sub: "在罪行之外保留这件事。", reply: "“我救了她。可那份善意没有留下任何东西，除了我肩上的伤口。”", bond: 5, duty: 2 },
          { label: "“你也烧了棚屋。”", sub: "不回避他的报复。", reply: "“我没有忘记。火是我点的。那一晚，我决定不再请求人类允许我靠近。”", bond: 0, duty: 5 }
        ] },
        { bg: "river", speaker: "造物", role: "遇见威廉", portrait: "creature", mood: "dark", text: "“在日内瓦郊外，我遇见一个金发孩子。他跑向我，嘴里喊‘怪物、丑八怪’。他的脸和你的家人很像。我抓住他的时候，知道自己只想让某个人永远闭嘴。”" },
        { bg: "river", speaker: "旁白", text: "造物从威廉脖子上取下卡罗琳的肖像。夜色里，他看见一个年轻女子在谷仓睡着——贾斯汀。他把肖像塞进她的围裙口袋，然后躲到窗外，看着她醒来、被抓住、哭喊。" },
        { bg: "river", speaker: "造物", role: "罪行的承担者", portrait: "creature", mood: "guilty", text: "“杀死威廉的人是我。让贾斯汀被处死的人，也是我。可如果那天湖边站的是一个愿意听我说话的人，我还会不会伸出那双手？”" },
        { bg: "glacier", speaker: "造物", role: "提出要求", portrait: "creature", mood: "tender", text: "“我不想再独自活着。你是唯一能造出像我一样的生命的人。给我一个女伴——一个愿意和我说话、和我一起离开人类的同类。”" },
        { bg: "glacier", speaker: "造物", role: "约定", portrait: "creature", mood: "neutral", text: "“只要她存在，我会带她去南美洲的荒野，永远不再伤害人类。如果你拒绝，我会把威廉、亨利、伊丽莎白……一个接一个带走。”" },
        { type: "choice", prompt: "你如何回应他？", options: [
          { label: "“先别伤害任何人。我答应你。”", sub: "用承诺换取时间。", reply: "“我听见了。你第一次没有叫我怪物。”", bond: 7, duty: 2, key: "promised" },
          { label: "“你杀了人，却还想得到陪伴？”", sub: "愤怒与恐惧占据上风。", reply: "“我杀了人，也拆解过自己的罪。你创造了我，却没有给过我别的活法。”", bond: 1, duty: 4 },
          { label: "“女伴不能改变你已经做过的事。”", sub: "保持清醒，也不否认责任。", reply: "“不能。但我或许能从今晚开始，不再增加它。”", bond: 5, duty: 6 }
        ] },
        { bg: "glacier", speaker: "维克多", role: "内心", thought: true, text: "他说的每句话都让我发抖。可最可怕的是，他要求的东西并非要我的命，而是另一个像他一样被创造、却没有人愿意回应的生命。" },
        { bg: "glacier", speaker: "旁白", text: "维克多答应回到实验室研究。造物警告他：自己会一路跟随。下山的路上，维克多没有回头；身后雪地里，一双浅黄色的眼睛始终与他保持同样的距离。" }
      ]
    },
    {
      id: "orkney",
      kicker: "第三章 · 被推迟的承诺",
      title: "奥克尼的新娘",
      card: "从阿尔卑斯到英格兰，再到苏格兰北方的孤岛。维克多不断问自己：一个被创造出来的生命，是否也有权要求另一个生命为他而降生？",
      bg: "rain",
      beats: [
        { bg: "study", speaker: "维克多", role: "迟迟无法开始", thought: true, text: "回到日内瓦后，我每天看着实验器具发呆。造物的女伴还没有身体，却已经站在我和每一个亲人之间。" },
        { bg: "study", speaker: "旁白", text: "父亲催促维克多与伊丽莎白结婚。伊丽莎白来信问他为何总像在躲避什么；亨利则兴高采烈地邀他一起去英国旅行。维克多答应了，却把制造女造物的工具悄悄装进了行李。" },
        { bg: "study", speaker: "亨利", role: "不知情的同行者", portrait: "henry", mood: "gentle", text: "“维克多，你终于肯离开房间了。温莎、牛津、爱丁堡……等我们回来，你就该和伊丽莎白举行婚礼。”" },
        { bg: "study", speaker: "维克多", role: "无法回答", thought: true, text: "婚礼这个词让我想起造物在山上的原话：“我会在你婚礼之夜来找你。”我不知道他是在威胁，还是在陈述一件他早已决定的事。" },
        { bg: "orkney", speaker: "旁白", text: "他们在苏格兰北部找到了奥克尼群岛。荒凉的石岛上只有几间渔屋，海浪日夜拍打。维克多把亨利留在镇上，独自租下一间废弃小屋。" },
        { bg: "orkney", speaker: "造物", role: "窗外的守望者", portrait: "creature", mood: "dark", text: "“你每天在做什么，我都知道。你答应过我的期限已经过去。你是在拖延，还是在等我自己消失？”" },
        { bg: "orkney", speaker: "维克多", role: "面对半成品", thought: true, text: "石台上的女性身体已经成形。我看着她尚未睁开的眼睛，却不断想到：她会不会有自己的意志？她会不会拒绝造物？他们若生下后代，人类又将面对什么？" },
        { type: "choice", prompt: "你最害怕哪一种后果？", options: [
          { label: "“她可能并不想成为他的伴侣。”", sub: "看见另一个尚未出生者的自由。", reply: "如果她有选择，那么这场“礼物”从一开始就不公平。", bond: 5, duty: 6 },
          { label: "“他们可能繁殖出一个种族。”", sub: "害怕人类无法承受的后果。", reply: "我把未来的无数生命压在她紧闭的眼睛上，仿佛那已经是事实。", bond: 0, duty: 4 },
          { label: "“他们也许会恨创造者。”", sub: "把自己的恐惧投射给他们。", reply: "造物已经恨我；若再有一个生命因我而不幸，我将永远失去退路。", bond: 1, duty: 3 }
        ] },
        { bg: "orkney", speaker: "维克多", role: "决定", thought: true, text: "我告诉自己：承诺不能凌驾于人类的安危之上。可我也知道，造物就藏在窗外；我真正害怕的，是再出现一个因我而受苦、却无法被世界容纳的人。" },
        { bg: "orkney", speaker: "旁白", text: "维克多毁掉了尚未完成的女造物。石块落下的声音惊动了海鸟。窗外的身影发出一声不似人的哀号，随后闯进门来。" },
        { bg: "orkney", speaker: "造物", role: "被再次背弃", portrait: "creature", mood: "fierce", text: "“你毁掉了我的希望。你承诺过，却从未打算兑现。从今晚开始，你的新婚之夜将属于我。”" },
        { type: "choice", prompt: "你相信他的威胁吗？", options: [
          { label: "“他说的是婚礼，不是死亡。”", sub: "用理性安慰自己。", reply: "我把这句话解释成一种隐喻。人总愿意相信坏消息不会按字面发生。", bond: 0, duty: 2 },
          { label: "“他一定会来。”", sub: "承认威胁真实存在。", reply: "我决定把它当作谋杀预告。但我没有告诉任何人，包括伊丽莎白。", bond: 2, duty: 7 },
          { label: "“先离开这里，再想保护谁。”", sub: "恐惧先于判断。", reply: "我把毁掉的实验材料装进篮子，连夜驶向海中。造物的笑声留在岸上。", bond: 0, duty: 4 }
        ] },
        { bg: "ship", speaker: "旁白", text: "第二天清晨，奥克尼的渔夫发现一艘小船漂回岸边。维克多躺在船上，怀里抱着一堆石头和工具；他的钱袋和罗盘不见了，显然是造物把船推向外海。" },
        { bg: "rain", speaker: "旁白", text: "维克多被冲到爱尔兰海岸。人们告诉他：昨夜有一个年轻人被勒死在镇上，死者身上带着亨利·克莱瓦尔的信。" },
        { bg: "rain", speaker: "维克多", role: "最害怕的事发生了", thought: true, text: "不是伊丽莎白。那晚被造物杀死的，是亨利。" },
        { bg: "court", speaker: "旁白", text: "维克多被当作凶手关进监狱。狱卒带着他看亨利的遗体：熟悉的蓝眼睛已经闭上，脖子上留着巨大指印。维克多当场崩溃，高烧数日。" },
        { bg: "study", speaker: "阿尔方斯", role: "维克多的父亲", text: "“孩子，我来接你回家。证人已经证明你案发时不在镇上；真正的凶手还在外面。”父亲并不知道，他口中的“真正凶手”正是自己的儿子亲手造出来的生命。" },
        { bg: "study", speaker: "维克多", role: "重新面对家人", thought: true, text: "父亲更老了。伊丽莎白每天写信。造物给了我一个警告，却先拿走了亨利，让我活着看见自己把最好的朋友带进了坟墓。" }
      ]
    },
    {
      id: "wedding",
      kicker: "第四章 · 婚礼之夜",
      title: "没有发生的幸福",
      card: "维克多回到日内瓦，答应伊丽莎白尽快成婚。他以为幸福可以让自己忘记湖上的手印、爱尔兰停尸间和奥克尼的哭声。",
      bg: "wedding",
      beats: [
        { bg: "wedding", speaker: "伊丽莎白", role: "她一直在等", portrait: "elizabeth", mood: "sad", text: "“维克多，你回来以后总在看窗外。我们即将结婚，可你好像随时准备离开我。告诉我，究竟是谁在追你？”" },
        { type: "choice", prompt: "你要告诉伊丽莎白真相吗？", options: [
          { label: "“我创造过一个生命，他正威胁我们。”", sub: "把恐惧交给她共同承担。", reply: "伊丽莎白握住我的手。她没有把我当疯子，只说：“那么我们不要独自面对他。”", bond: 3, duty: 8, key: "toldElizabeth" },
          { label: "“等婚礼结束，我会处理一切。”", sub: "把秘密留到自己“解决”之后。", reply: "她看了我很久，最终松开手。那也许是我们之间最后一次真正交谈。", bond: 0, duty: 3 },
          { label: "“我只是太累了。”", sub: "用谎言保护表面的平静。", reply: "伊丽莎白没有再问。可我看见她把手帕折了一次又一次。", bond: 0, duty: 1 }
        ] },
        { bg: "wedding", speaker: "旁白", text: "婚礼在日内瓦举行。仪式很短，伊丽莎白脸上却一直带着担忧。父亲把她的手交给维克多，像多年前把家族的希望交给他一样。" },
        { bg: "wedding", speaker: "维克多", role: "在幸福面前", thought: true, text: "我决定带她去莱芒湖畔的旅馆度过第一夜。我告诉自己：只要今晚平安过去，造物的威胁就只是疯子在雪地里的空话。" },
        { bg: "wedding", speaker: "伊丽莎白", role: "新婚之夜", portrait: "elizabeth", mood: "tender", text: "“外面的风很大。你一直站在窗边，连披风都没有脱。维克多，过来坐一会儿，好吗？”" },
        { bg: "wedding", speaker: "旁白", text: "维克多让伊丽莎白先睡，自己举着灯在走廊和楼梯间搜索。每一扇窗都关着，每一条走廊都安静。他听见钟声，却听不见任何脚步。" },
        { bg: "wedding", speaker: "旁白", text: "楼上突然传来伊丽莎白的尖叫。灯落在楼梯上，玻璃碎裂。维克多冲进房间时，只看见窗口那抹巨大黑影，以及床上再也不会醒来的妻子。" },
        { type: "choice", prompt: "造物兑现了他的威胁，你要追上他吗？", options: [
          { label: "“伊丽莎白——！”", sub: "让悲痛先于一切爆发。", reply: "维克多追出窗外，却只看见黑影消失在风暴中。他跌回房间，握住她冰冷的手。", bond: 0, duty: 3 },
          { label: "“他毁掉了所有我爱的人。”", sub: "把这一刻记为仇恨的起点。", reply: "他想起造物在雪山说过的话。原来那不是威胁，而是对维克多每一个选择的预告。", bond: 0, duty: 5 },
          { label: "“是我把他带回这里。”", sub: "终于看向自己的责任。", reply: "他跪在床边，第一次没有把一切归咎于造物。可这迟来的承认，已经无法让伊丽莎白睁开眼睛。", bond: 5, duty: 8 }
        ] },
        { bg: "wedding", speaker: "旁白", text: "伊丽莎白死后，父亲阿尔方斯也在几天内病逝。维克多的弟弟、父亲、妻子和最好的朋友全部离开。他找到治安官，要求追捕“一个超过两米高的怪物”。" },
        { bg: "court", speaker: "地方官", role: "日内瓦治安官", portrait: "magistrate", mood: "neutral", text: "“先生，我相信你的悲痛。但一个没有姓名、没有住址、没有人见过的高大人影，不可能凭一张嘴就出动警力。你需要证据，而不是噩梦。”" },
        { bg: "wedding", speaker: "维克多", role: "无人可以证明", thought: true, text: "我再一次看见法庭的模样：在日内瓦，贾斯汀因一张肖像被定罪；如今我说出真凶，却因为没有任何人能看见他而得不到帮助。" },
        { bg: "wedding", speaker: "维克多", role: "墓碑前", thought: true, text: "我在母亲、威廉、贾斯汀、亨利、父亲和伊丽莎白的墓前发誓：如果法律不能找到造物，我就自己找。仇恨终于给了我一个清晰的去处。" },
        { bg: "glacier", speaker: "旁白", text: "维克多离开日内瓦，独自向北。他追着造物留下的记号穿过山林、平原和河流。每当他还差一步，雪地上就会出现下一串脚印。" },
        { bg: "arctic", speaker: "旁白", text: "数月后，欧洲最北端的冰海吞没了他的食物、马匹和地图。维克多虚弱地倒下，直到一艘被冰困住的探险船出现在风雪里。" }
      ]
    },
    {
      id: "walton",
      kicker: "第五章 · 白昼尽头",
      title: "冰海上的证词",
      card: "罗伯特·沃尔顿的船被困在北极冰海中。他救起一个几乎冻死的陌生人——维克多·弗兰肯斯坦。沃尔顿原本想问：人的野心能把世界带到多远？",
      bg: "ship",
      beats: [
        { bg: "ship", speaker: "罗伯特·沃尔顿", role: "极地探险者", portrait: "walton", mood: "neutral", text: "“我们在冰原上看见一架雪橇和一个半死的人。他醒来后问我：你们有没有看见一个巨大的人影向北去？”" },
        { bg: "ship", speaker: "维克多", role: "临终叙述", portrait: "victor", mood: "sad", text: "“船长，请听我的故事。我叫维克多·弗兰肯斯坦。我创造的不仅是一场实验，也是我自己的噩梦。”" },
        { bg: "ship", speaker: "沃尔顿", role: "年轻时的野心", thought: true, text: "他讲述时，船员们围在舱门外。有人同情，有人恐惧。我却在他身上看见自己：为了抵达无人到过的地方，我也曾愿意牺牲船员的平安。" },
        { bg: "arctic", speaker: "旁白", text: "白昼越来越短。船员们写信要求沃尔顿掉头南返：如果船继续前进，所有人都可能困死在冰里。沃尔顿第一次产生了犹豫。" },
        { type: "choice", prompt: "维克多听说船员要求返航后，会说：", options: [
          { label: "“让他们回去。他们的生命不是探险的燃料。”", sub: "用自己失败的代价劝告沃尔顿。", reply: "“我曾以为少数人的牺牲能换来实现伟大的目标。后来我发现，伟大只是我给自己找的名字。”", bond: 3, duty: 10 },
          { label: "“如果你有勇气，就继续向北。”", sub: "仍把目标放在人的平安之前。", reply: "沃尔顿望着他，许久没有回答。因为这句话太像自己心里那个危险的声音。", bond: 0, duty: 2 },
          { label: "“我不知道。我只知道造物还在冰上等我。”", sub: "承认自己已经无法放下仇恨。", reply: "“如果你是我，你也会追下去。可我希望你不要成为我。”", bond: 2, duty: 5 }
        ] },
        { bg: "ship", speaker: "旁白", text: "沃尔顿最终听取了船员的请求。他向南方转舵，同时记录下维克多留下的手记。船被困在冰中，只能等待风向改变。" },
        { bg: "ship", speaker: "维克多", role: "临终前", portrait: "victor", mood: "tender", text: "“沃尔顿，追求知识本身没有罪。我的罪，是在看见自己造出的生命需要什么时，选择了逃跑。不要用别人的苦难证明自己的勇敢。”" },
        { bg: "ship", speaker: "旁白", text: "当天深夜，维克多·弗兰肯斯坦在睡梦中死去。沃尔顿走进舱房，发现床边站着一个比他见过的任何人都高大的身影。" },
        { bg: "arctic", speaker: "造物", role: "站在创造者遗体旁", portrait: "creature", mood: "sad", text: "“他也死了。现在，最后一个还能对我说‘是我造了你’的人也消失了。”" },
        { bg: "arctic", speaker: "沃尔顿", role: "第一次直面造物", portrait: "walton", mood: "afraid", text: "“你杀了那么多人，为什么还要哭？”" },
        { bg: "arctic", speaker: "造物", role: "罪人与造物", portrait: "creature", mood: "guilty", text: "“我哭的是我唯一有过的父亲。我杀死了他的弟弟、朋友、妻子，也杀死了所有可能爱我的人。可我仍旧不知道，如果最初有人肯听我说话，我会不会变成另一个我。”" },
        { type: "choice", prompt: "沃尔顿最后问：你为什么不毁掉自己？", options: [
          { label: "“因为你还在替他寻找答案。”", sub: "把问题留给活着的人。", reply: "造物看着维克多的遗体，没有回答。他把手放在胸前，像在按住一处永远无法愈合的伤口。", bond: 4, duty: 6 },
          { label: "“因为死亡也不能让我被爱。”", sub: "承认惩罚无法弥补关系。", reply: "“死亡会结束我的痛苦，却不会让威廉、贾斯汀、亨利或伊丽莎白回来。”", bond: 6, duty: 6 },
          { label: "“因为你仍然害怕被审判。”", sub: "不给他任何安慰。", reply: "“也许。被创造者审判，比被自己审判要容易。”", bond: 1, duty: 6 }
        ] },
        { bg: "arctic", speaker: "造物", role: "最后的告别", portrait: "creature", mood: "tender", text: "“我会在北极点堆起一座柴堆。我要躺上去，让火把我的身体还给空气。没有人会再看我的脸，也没有人会再因我的样子而恐惧。”" },
        { bg: "arctic", speaker: "造物", role: "消失在冰原", portrait: "creature", mood: "sad", text: "“再见了，沃尔顿。替我告诉活着的人：我曾想要善良。只是没有人愿意在我说第一句话时留下。”" },
        { bg: "arctic", speaker: "旁白", text: "造物越过冰面，消失在风雪和白昼尽头。船员们很快会在南方找到港口，沃尔顿却一生都保存着这份手记。" },
        { bg: "arctic", speaker: "沃尔顿", role: "手记的最后一行", thought: true, text: "我不知道他向北方走去时，究竟是一个怪物，还是一个终于被允许以自己的名字死去的儿子。" }
      ]
    }
  ];

  const els = {
    screen: $("#storyScreen"),
    bg: $("#storyBg"),
    portrait: $("#storyPortrait"),
    headerKicker: $("#storyChapterKicker"),
    headerTitle: $("#storyChapterTitle"),
    bondMeter: $("#bondMeter"),
    bondValue: $("#bondValue"),
    dutyMeter: $("#dutyMeter"),
    dutyValue: $("#dutyValue"),
    exit: $("#storyExitButton"),
    card: $("#storyChapterCard"),
    cardKicker: $("#storyCardKicker"),
    cardTitle: $("#storyCardTitle"),
    cardText: $("#storyCardText"),
    cardNext: $("#storyCardNext"),
    choices: $("#storyChoices"),
    dialogue: $("#storyDialogue"),
    speaker: $("#storySpeaker"),
    role: $("#storySpeakerRole"),
    text: $("#storyText"),
    advance: $("#storyAdvance"),
    advanceLabel: $("#storyAdvanceLabel"),
    ending: $("#storyEnding")
  };

  let save = null;
  let active = false;
  let typingTimer = null;
  let fullText = "";
  let revealed = 0;
  let callbacks = {};

  function freshSave() {
    return {
      version: 1,
      chapter: 0,
      index: 0,
      bond: 30,
      duty: 30,
      pending: null,
      choices: {},
      completed: false,
      log: []
    };
  }

  function loadSave() {
    try {
      const parsed = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
      if (parsed && parsed.version === 1) return { ...freshSave(), ...parsed };
    } catch (error) {}
    return freshSave();
  }

  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (error) {}
  }

  function currentChapter() {
    return CHAPTERS[save.chapter];
  }

  function currentBeat() {
    return currentChapter().beats[save.index];
  }

  function setBackground(name) {
    const render = BACKGROUNDS[name] || BACKGROUNDS.road;
    els.bg.innerHTML = render();
  }

  function updateStats() {
    els.bondMeter.style.width = `${save.bond}%`;
    els.dutyMeter.style.width = `${save.duty}%`;
    els.bondValue.textContent = String(save.bond);
    els.dutyValue.textContent = String(save.duty);
  }

  function updateHeader() {
    const chapter = currentChapter();
    els.headerKicker.textContent = chapter.kicker;
    els.headerTitle.textContent = chapter.title;
    updateStats();
  }

  function showPortrait(id, mood) {
    if (!id) {
      els.portrait.classList.remove("is-visible");
      setTimeout(() => {
        if (!els.portrait.classList.contains("is-visible")) els.portrait.innerHTML = "";
      }, 430);
      return;
    }
    els.portrait.innerHTML = portraitSvg(id, mood);
    requestAnimationFrame(() => els.portrait.classList.add("is-visible"));
  }

  function typeText(text) {
    clearInterval(typingTimer);
    fullText = text;
    revealed = 0;
    els.text.textContent = "";
    els.advanceLabel.textContent = "点击显示全文";
    typingTimer = setInterval(() => {
      revealed += 2;
      els.text.textContent = fullText.slice(0, revealed);
      if (revealed >= fullText.length) finishTyping();
    }, 24);
  }

  function finishTyping() {
    clearInterval(typingTimer);
    revealed = fullText.length;
    els.text.textContent = fullText;
    els.advanceLabel.textContent = "点击继续";
  }

  function renderDialogue(beat) {
    els.card.hidden = true;
    els.ending.hidden = true;
    els.choices.hidden = true;
    els.dialogue.hidden = false;
    els.dialogue.classList.toggle("is-thought", !!beat.thought);
    els.speaker.textContent = beat.speaker || "旁白";
    els.role.textContent = beat.thought ? "内心独白" : (beat.role || "");
    setBackground(beat.bg || currentChapter().bg);
    showPortrait(beat.portrait, beat.mood);
    typeText(beat.text || "");
  }

  function showChapterCard() {
    const chapter = currentChapter();
    els.dialogue.hidden = true;
    els.choices.hidden = true;
    els.ending.hidden = true;
    els.card.hidden = false;
    els.cardKicker.textContent = chapter.kicker;
    els.cardTitle.textContent = chapter.title;
    els.cardText.textContent = chapter.card;
    els.cardNext.querySelector("span").textContent = save.chapter === 0 ? "进入证词" : "继续故事";
    setBackground(chapter.bg);
    showPortrait(null);
    updateHeader();
  }

  function renderBeat() {
    const beat = currentBeat();
    if (!beat) {
      if (save.chapter >= CHAPTERS.length - 1) {
        showEnding();
      } else {
        save.chapter++;
        save.index = 0;
        save.pending = null;
        persist();
        showChapterCard();
      }
      return;
    }
    if (beat.type === "choice") {
      renderChoice(beat);
      return;
    }
    renderDialogue(beat);
  }

  function renderChoice(beat) {
    const chapter = currentChapter();
    const previous = chapter.beats[save.index - 1];
    setBackground(previous && previous.bg || chapter.bg);
    showPortrait(previous && previous.portrait, previous && previous.mood);
    els.dialogue.hidden = true;
    els.card.hidden = true;
    els.choices.hidden = false;
    els.choices.innerHTML = `
      <div class="overline">${beat.prompt}</div>
      ${beat.options.map((option, index) => `
        <button class="story-choice" type="button" data-option="${index}">
          ${option.label}<small>${option.sub || ""}</small>
        </button>
      `).join("")}
    `;
    $$(".story-choice", els.choices).forEach(button => {
      button.addEventListener("click", () => chooseOption(Number(button.dataset.option)));
    });
    updateHeader();
  }

  function chooseOption(optionIndex) {
    const beat = currentBeat();
    const option = beat.options[optionIndex];
    if (!option) return;
    save.bond = clamp(save.bond + (option.bond || 0), 0, 100);
    save.duty = clamp(save.duty + (option.duty || 0), 0, 100);
    if (option.key) save.choices[option.key] = option.label;
    save.log.push({ chapter: save.chapter, choice: option.label });
    save.pending = {
      speaker: option.replySpeaker || "造物",
      role: option.replyRole || "回应",
      portrait: option.replyPortrait || "creature",
      mood: option.replyMood || "neutral",
      text: option.reply,
      bg: beat.bg || currentChapter().bg
    };
    persist();
    updateStats();
    renderDialogue(save.pending);
  }

  function advance() {
    if (!active || !els.choices.hidden) return;
    if (revealed < fullText.length) {
      finishTyping();
      return;
    }
    if (save.pending) {
      save.pending = null;
      save.index++;
    } else {
      save.index++;
    }
    persist();
    renderBeat();
  }

  function startChapterFromCard() {
    els.card.hidden = true;
    renderBeat();
  }

  function endingProfile() {
    if (save.bond >= 68 && save.duty >= 68) {
      return {
        title: "《迟到的承认》",
        text: "你听完了造物的全部证词，也承认自己的创造与抛弃贯穿了每一场死亡。承认没有让任何人复活，但它拒绝了最简单也最危险的答案——把一切叫作“怪物”。"
      };
    }
    if (save.duty >= 62) {
      return {
        title: "《创造者的责任》",
        text: "你未必能与造物共鸣，却逐渐明白：他的暴力、你的沉默、法庭的偏见和人类的恐惧共同制造了悲剧。责任不等于开脱，而是承认每个选择都留下了后果。"
      };
    }
    if (save.bond >= 58) {
      return {
        title: "《无法成为朋友的生命》",
        text: "你看见了造物渴望陪伴的一面，也看见他手上的血。理解没有消除恐惧，但你不再能把他只当作实验室里醒来的意外。"
      };
    }
    return {
      title: "《冰原上的回声》",
      text: "你仍有太多没有说出口。造物消失在白昼尽头，只留下一个无法被法庭采纳的故事：被创造者抛弃的生命，究竟还能向谁要求一个名字？"
    };
  }

  function showEnding() {
    save.completed = true;
    persist();
    els.dialogue.hidden = true;
    els.choices.hidden = true;
    els.card.hidden = true;
    els.ending.hidden = false;
    const profile = endingProfile();
    els.ending.innerHTML = `
      <div class="story-ending-card">
        <p class="overline">玛丽·雪莱《弗兰肯斯坦》· 故事终章</p>
        <h2>${profile.title}</h2>
        <p>${profile.text}</p>
        <blockquote>“他曾想要善良。只是没有人愿意在他说第一句话时留下。”</blockquote>
        <p>《弗兰肯斯坦》的悲剧并不只来自一具被造出的身体，而来自每一次可能的回应：创造者转身逃走，家人把他拒之门外，法庭只接受能被社会理解的语言，而造物把被拒绝的痛苦变成了对他人的伤害。</p>
        <div class="result-grid">
          <div><b>${save.bond}</b><span>与造物的共鸣</span></div>
          <div><b>${save.duty}</b><span>承担责任的勇气</span></div>
          <div><b>${save.log.length}</b><span>关键回应</span></div>
          <div><b>5</b><span>完整章节</span></div>
        </div>
        <div class="story-ending-actions">
          <button id="storyFinishTitle" class="btn btn-primary" type="button"><span>返回标题</span><b>→</b></button>
          <button id="storyReplay" class="btn btn-secondary" type="button"><span>从证词开头重读</span><b>↻</b></button>
        </div>
      </div>
    `;
    $("#storyFinishTitle", els.ending).addEventListener("click", closeToTitle);
    $("#storyReplay", els.ending).addEventListener("click", () => {
      save = freshSave();
      persist();
      els.ending.hidden = true;
      showChapterCard();
    });
    if (typeof callbacks.onComplete === "function") callbacks.onComplete({ bond: save.bond, duty: save.duty, choices: save.choices });
  }

  function closeToTitle() {
    persist();
    active = false;
    clearInterval(typingTimer);
    els.screen.classList.remove("is-active");
    const title = $("#titleScreen");
    $$(".screen").forEach(item => item.classList.toggle("is-active", item === title));
    if (typeof callbacks.onExit === "function") callbacks.onExit();
  }

  function open(options = {}) {
    callbacks = options;
    save = options.restart ? freshSave() : loadSave();
    if (options.resume === false && !save.completed) save = save || freshSave();
    active = true;
    switchToStory();
    updateHeader();
    save.index = save.index >= 0 ? save.index : 0;
    persist();
    if (save.completed) {
      showEnding();
    } else if (save.pending) {
      renderDialogue(save.pending);
    } else if (save.index === 0) {
      showChapterCard();
    } else {
      renderBeat();
    }
  }

  function switchToStory() {
    $$(".screen").forEach(item => item.classList.toggle("is-active", item === els.screen));
    const titleScreen = $("#titleScreen");
    if (titleScreen) titleScreen.classList.remove("is-active");
  }

  els.cardNext.addEventListener("click", startChapterFromCard);
  els.advance.addEventListener("click", advance);
  els.dialogue.addEventListener("click", event => {
    if (event.target.closest("button")) return;
    advance();
  });
  els.exit.addEventListener("click", closeToTitle);
  document.addEventListener("keydown", event => {
    if (!active) return;
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      if (!els.card.hidden) startChapterFromCard();
      else advance();
    } else if (event.key === "Escape") {
      closeToTitle();
    }
  });

  window.FrankensteinStory = {
    open,
    hasProgress() {
      const data = loadSave();
      return data.chapter > 0 || data.index > 0 || data.completed;
    },
    isComplete() {
      return !!loadSave().completed;
    },
    resumeOrOpen(options) {
      open(options);
    },
    reset() {
      save = freshSave();
      persist();
    }
  };
})();
