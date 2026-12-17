/* 매거진용 가상 일러스트: 아이콘 타일, 인물 아바타, 표지, 본문 그림 (모두 코드로 그린 SVG) */
(function () {
  const KB = window.KB;
  let uid = 0;

  /* ---------- 아이콘 글리프 (48x48 기준, {c}는 타일 색) ---------- */
  const G = {
    store: '<path d="M8 21l3-11h26l3 11z" fill="#fff"/><path d="M10 23h28v15H10z" fill="#fff"/><rect x="20" y="28" width="8" height="10" fill="{c}"/>',
    dept: '<rect x="12" y="8" width="24" height="31" rx="2" fill="#fff"/><g fill="{c}"><rect x="16" y="13" width="5" height="5"/><rect x="27" y="13" width="5" height="5"/><rect x="16" y="22" width="5" height="5"/><rect x="27" y="22" width="5" height="5"/><rect x="21" y="31" width="6" height="8"/></g>',
    plane: '<path d="M41 8L7 22l12 4 3 12 6-8 9 6z" fill="#fff"/>',
    phone: '<rect x="15" y="7" width="18" height="34" rx="4" fill="#fff"/><circle cx="24" cy="24" r="5" fill="{c}"/><circle cx="31" cy="12" r="2.2" fill="#ff5a7e"/>',
    bag: '<path d="M12 18h24l2 22H10z" fill="#fff"/><path d="M18 18v-3a6 6 0 0 1 12 0v3" fill="none" stroke="#fff" stroke-width="3"/>',
    pharmacy: '<rect x="10" y="10" width="28" height="28" rx="7" fill="#fff"/><path d="M21 15h6v6h6v6h-6v6h-6v-6h-6v-6h6z" fill="{c}"/>',
    cart: '<path d="M6 9h6l4 20h20l4-14H14" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="19" cy="37" r="3" fill="#fff"/><circle cx="33" cy="37" r="3" fill="#fff"/>',
    globe: '<circle cx="24" cy="24" r="15" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="24" cy="24" rx="6.5" ry="15" fill="none" stroke="#fff" stroke-width="3"/><path d="M9 24h30" stroke="#fff" stroke-width="3"/>',
    chart: '<rect x="9" y="26" width="8" height="13" rx="2" fill="#fff"/><rect x="20" y="18" width="8" height="21" rx="2" fill="#fff"/><rect x="31" y="9" width="8" height="30" rx="2" fill="#fff"/>',
    rocket: '<path d="M24 6c8 5 10 14 8 22H16c-2-8 0-17 8-22z" fill="#fff"/><circle cx="24" cy="19" r="3.6" fill="{c}"/><path d="M16 28l-5 8 8-2zM32 28l5 8-8-2z" fill="#fff"/><path d="M21 31h6l-3 9z" fill="#ffd27f"/>',
    shield: '<path d="M24 7l14 5v10c0 9-6 15-14 19C16 37 10 31 10 22V12z" fill="#fff"/><path d="M17 24l5 5 9-10" fill="none" stroke="{c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',
    box: '<path d="M8 16l16-8 16 8v18l-16 8-16-8z" fill="#fff"/><path d="M8 16l16 8 16-8M24 24v18" fill="none" stroke="{c}" stroke-width="2.5"/>',
    heart: '<path d="M24 40S9 30.5 9 19.5C9 14 13 10.5 17.5 10.5c3 0 5 1.6 6.5 3.7 1.5-2.1 3.5-3.7 6.5-3.7C35 10.5 39 14 39 19.5 39 30.5 24 40 24 40z" fill="#fff"/>',
    drop: '<path d="M24 7c8 10 12 15 12 22a12 12 0 0 1-24 0c0-7 4-12 12-22z" fill="#fff"/><path d="M18 30a6 6 0 0 0 5 5" fill="none" stroke="{c}" stroke-width="2.5" stroke-linecap="round"/>',
    sun: '<circle cx="24" cy="24" r="8" fill="#fff"/><g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M24 7v5M24 36v5M7 24h5M36 24h5M12 12l3.5 3.5M32.5 32.5L36 36M36 12l-3.5 3.5M15.5 32.5L12 36"/></g>',
    leaf: '<path d="M10 38C8 20 20 9 40 8c1 20-9 32-26 31z" fill="#fff"/><path d="M12 36C20 26 26 20 34 15" stroke="{c}" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    star: '<path d="M24 7l5 11 12 1.4-9 8 2.6 12L24 33l-10.6 6.4L16 27.4l-9-8L19 18z" fill="#fff"/>',
    half: '<circle cx="24" cy="24" r="15" fill="none" stroke="#fff" stroke-width="3"/><path d="M24 9a15 15 0 0 1 0 30z" fill="#fff"/>',
    snow: '<g stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M24 8v32M10 16l28 16M38 16L10 32"/></g>',
    palette: '<path d="M24 8C14 8 7 15 7 24s7 16 15 16c4 0 4-3 3-5-1-3 1-5 4-5h6c4 0 6-3 6-6C41 14 34 8 24 8z" fill="#fff"/><g fill="{c}"><circle cx="16" cy="22" r="3"/><circle cx="22" cy="15" r="3"/><circle cx="31" cy="16" r="3"/></g>',
    search: '<circle cx="21" cy="21" r="10" fill="none" stroke="#fff" stroke-width="4"/><path d="M29 29l10 10" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>',
    tag: '<path d="M8 8h15l17 17-15 15L8 23z" fill="#fff"/><circle cx="16" cy="16" r="3" fill="{c}"/>',
    video: '<rect x="7" y="14" width="23" height="20" rx="5" fill="#fff"/><path d="M32 23l10-6v14l-10-6z" fill="#fff"/>',
    bottle: '<rect x="16" y="17" width="16" height="24" rx="5" fill="#fff"/><rect x="20" y="8" width="8" height="10" rx="2" fill="#fff"/><rect x="19" y="26" width="10" height="9" rx="2" fill="{c}" opacity=".35"/>',
    razor: '<rect x="8" y="20" width="26" height="8" rx="3" fill="#fff"/><rect x="31" y="12" width="9" height="24" rx="2.5" fill="#fff"/><path d="M34 16h3M34 21h3M34 26h3" stroke="{c}" stroke-width="2"/>',
  };

  function tileInner(name, hue) {
    const id = "t" + ++uid;
    const c1 = `hsl(${hue} 68% 62%)`, c2 = `hsl(${(hue + 28) % 360} 64% 48%)`;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="64" height="64" rx="18" fill="url(#${id})"/><g transform="translate(8 8)">${(G[name] || G.star).split("{c}").join(c2)}</g>`;
  }
  KB.tileSvg = (name, hue, cls) => `<svg class="${cls || ""}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${tileInner(name, hue)}</svg>`;

  /* ---------- 인물 아바타 (96x96) ---------- */
  const AV = [
    { skin: "#f7d5be", hair: "#3a2a22", style: "long", acc: "ring", outfit: "#ff7a98", bg: "#ffe3ea" },
    { skin: "#f3c9a8", hair: "#1f1a17", style: "bob", acc: "none", outfit: "#7a5af8", bg: "#ece6ff" },
    { skin: "#f7d5be", hair: "#2b2118", style: "short", acc: "glasses", outfit: "#25b79d", bg: "#dcf6f0" },
    { skin: "#e6b48f", hair: "#4a2c1a", style: "bun", acc: "headphones", outfit: "#ff9a3c", bg: "#ffedd6" },
    { skin: "#fbdcc8", hair: "#c98a4b", style: "long", acc: "none", outfit: "#4f9cf5", bg: "#e0efff" },
    { skin: "#8d5a3b", hair: "#17120f", style: "bun", acc: "none", outfit: "#e23c63", bg: "#ffe0e8" },
    { skin: "#d9a07a", hair: "#2a1b12", style: "bob", acc: "glasses", outfit: "#1f8f9e", bg: "#d9f1f4" },
    { skin: "#f1c7a6", hair: "#20201f", style: "buzz", acc: "none", outfit: "#3b4a6b", bg: "#e3e8f5" },
  ];
  function avatarInner(i, bgOverride) {
    const a = AV[i % AV.length];
    const back = {
      long: `<path d="M23 52C20 22 38 12 48 12s28 10 25 40v22H23z" fill="${a.hair}"/>`,
      bob: `<path d="M25 56C21 24 39 14 48 14s27 10 23 42z" fill="${a.hair}"/>`,
      short: "", bun: `<circle cx="48" cy="12" r="8.5" fill="${a.hair}"/>`, buzz: "",
    }[a.style];
    const front = {
      long: `<path d="M30 42C31 27 41 22 48 22s18 5 18 20c-6-9-30-9-36 0z" fill="${a.hair}"/>`,
      bob: `<path d="M30 42C31 27 41 22 48 22s18 5 18 20c-6-9-30-9-36 0z" fill="${a.hair}"/>`,
      short: `<path d="M30 44C28 26 40 19 48 19s20 7 18 25c-3-9-8-13-18-13s-15 4-18 13z" fill="${a.hair}"/>`,
      bun: `<path d="M30 42C31 27 41 22 48 22s18 5 18 20c-6-9-30-9-36 0z" fill="${a.hair}"/>`,
      buzz: `<path d="M31 40C31 28 41 24 48 24s17 4 17 16c-5-7-29-7-34 0z" fill="${a.hair}" opacity=".85"/>`,
    }[a.style];
    const acc = {
      ring: '<circle cx="48" cy="48" r="43" fill="none" stroke="#fff" stroke-width="3.5" opacity=".9"/>',
      glasses: '<g fill="none" stroke="#2a2a35" stroke-width="2"><circle cx="40" cy="45" r="6.5"/><circle cx="56" cy="45" r="6.5"/><path d="M46.5 45h3"/></g>',
      headphones: '<path d="M28 46c-1-18 8-26 20-26s21 8 20 26" fill="none" stroke="#2a2a35" stroke-width="3.5"/><rect x="23" y="42" width="8" height="14" rx="4" fill="#2a2a35"/><rect x="65" y="42" width="8" height="14" rx="4" fill="#2a2a35"/>',
      none: "",
    }[a.acc];
    return `<circle cx="48" cy="48" r="48" fill="${bgOverride || a.bg}"/>${a.acc === "ring" ? acc : ""}${back}<path d="M14 96c0-20 15-27 34-27s34 7 34 27z" fill="${a.outfit}"/><rect x="42" y="58" width="12" height="14" rx="5" fill="${a.skin}"/><ellipse cx="48" cy="45" rx="17" ry="20" fill="${a.skin}"/>${front}<circle cx="41" cy="46" r="1.8" fill="#2a2a35"/><circle cx="55" cy="46" r="1.8" fill="#2a2a35"/><circle cx="37" cy="52" r="3.2" fill="#ff7a98" opacity=".3"/><circle cx="59" cy="52" r="3.2" fill="#ff7a98" opacity=".3"/><path d="M43 55c2.5 3 7.5 3 10 0" fill="none" stroke="#b54a5e" stroke-width="2" stroke-linecap="round"/>${a.acc !== "ring" ? acc : ""}`;
  }
  KB.avatarSvg = (i, bg, cls) => `<svg class="${cls || ""}" viewBox="0 0 96 96" aria-hidden="true" focusable="false">${avatarInner(i, bg)}</svg>`;

  /* ---------- 글 표지 (600x240) ---------- */
  const COVER = {
    "kr-influencer": ["av:0", "av:1", "av:2"],
    "global-influencer": ["av:5", "g:globe", "av:6"],
    "kr-channels": ["g:store", "g:dept", "g:phone"],
    "global-channels": ["g:plane", "g:globe", "g:box"],
    "kr-consumer": ["g:bag", "g:search", "g:heart"],
    "global-consumer": ["g:globe", "g:chart", "g:heart"],
    "success-factors": ["g:chart", "g:rocket", "g:globe"],
    "channel-entry": ["g:shield", "g:store", "g:box"],
    "case-patterns": ["g:chart", "g:star", "g:tag"],
    "color-guide": ["g:palette", "av:4", "g:heart"],
    "skin-routine": ["g:drop", "g:bottle", "g:sun"],
    "men-guide": ["av:7", "g:razor", "av:2"],
    "scalp-guide": ["g:leaf", "g:drop", "g:snow"],
  };
  KB.cover = (a, small) => {
    const items = COVER[a.id] || ["g:star"];
    const h = a.hue, id = "c" + ++uid;
    const n = items.length;
    const parts = items.map((it, i) => {
      const mid = n % 2 === 1 && i === (n - 1) / 2;
      const size = mid ? 132 : 100;
      const cx = 300 + (i - (n - 1) / 2) * 150, cy = mid ? 118 : 130;
      const x = cx - size / 2, y = cy - size / 2;
      const [kind, name] = it.split(":");
      const inner = kind === "av"
        ? `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 96 96">${avatarInner(Number(name))}</svg>`
        : `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 64 64">${tileInner(name, (h + 40 + i * 70) % 360)}</svg>`;
      return `<ellipse cx="${cx}" cy="${y + size + 8}" rx="${size / 2.4}" ry="6" fill="#000" opacity=".12"/>${inner}`;
    }).join("");
    const vb = small ? "165 12 270 216" : "0 0 600 240";
    return `<svg class="cover-svg" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h} 70% 72%)"/><stop offset="1" stop-color="hsl(${(h + 38) % 360} 64% 56%)"/></linearGradient></defs><rect width="600" height="240" fill="url(#${id})"/><circle cx="70" cy="40" r="90" fill="#fff" opacity=".12"/><circle cx="540" cy="210" r="110" fill="#fff" opacity=".12"/><circle cx="500" cy="30" r="34" fill="#fff" opacity=".15"/><circle cx="110" cy="205" r="22" fill="#fff" opacity=".18"/>${parts}</svg>`;
  };

  /* ---------- 본문 그림 ---------- */
  const HUES = [345, 200, 150, 28, 262, 175, 45, 320];
  const fig = (label, inner) => `<figure class="fig" role="group" aria-label="${label}">${inner}<figcaption>가상 일러스트 · ${label}</figcaption></figure>`;
  const tile = (name, i, l, s) => `<div class="tile">${KB.tileSvg(name, HUES[i % HUES.length])}<b>${l}</b>${s ? `<small>${s}</small>` : ""}</div>`;
  const person = (av, l, s) => `<div class="tile">${KB.avatarSvg(av)}<b>${l}</b>${s ? `<small>${s}</small>` : ""}</div>`;
  const tiles = (arr, fn, cls) => `<div class="tiles ${cls || ""}">${arr.map(fn).join("")}</div>`;
  const numbered = (arr, hues, cls) => `<div class="tiles ${cls || ""}">${arr.map((x, i) => `<div class="tile"><span class="no">${i + 1}</span>${KB.tileSvg(x[0], hues[i % hues.length])}<b>${x[1]}</b><small>${x[2]}</small></div>`).join("")}</div>`;

  KB.FIG = {
    "types-kr": () => fig("국내 뷰티 인플루언서 5가지 유형", tiles([[0, "글로우 리뷰어", "피부 표현·루틴 후기"], [1, "메이크업 아티스트", "튜토리얼·기법"], [2, "성분 분석형", "전성분 해설"], [3, "숏폼 챌린지", "신제품 바이럴"], [4, "일상 브이로그", "루틴·파우치"]], (x) => person(x[0], x[1], x[2]))),
    "types-global": () => fig("해외 뷰티 크리에이터 유형", tiles([[5, "풀 메이크업", "쉐이드·컨투어"], [6, "전문가형", "성분·근거 설명"], [4, "클린뷰티", "성분 투명성"], [1, "현지 K-Beauty 리뷰어", "한국 루틴 소개"], [3, "숏폼 트렌드", "제품 바이럴"]], (x) => person(x[0], x[1], x[2]))),
    "channels-kr": () => fig("국내 유통채널", tiles([["store", "헬스&뷰티 스토어", "비교·체험"], ["dept", "백화점", "프리미엄·상담"], ["plane", "면세점", "관광객"], ["cart", "온라인몰", "리뷰·랭킹"], ["bag", "브랜드 자사몰", "팬덤"], ["phone", "라이브커머스", "시연·즉시구매"], ["pharmacy", "약국·더마", "전문성·신뢰"], ["tag", "편의점", "소용량"]], (x, i) => tile(x[0], i, x[1], x[2]))),
    "channels-global": () => fig("지역별 대표 채널 유형", tiles([["store", "북미", "뷰티 전문 매장·이커머스"], ["pharmacy", "일본", "드럭스토어·편집숍"], ["phone", "중국", "플랫폼·라이브"], ["cart", "동남아", "마켓플레이스"], ["dept", "유럽", "전문 체인·약국"]], (x, i) => tile(x[0], i, x[1], x[2]))),
    "consumer-kr": () => fig("국내 소비자 키워드", tiles([["search", "성분 확인", "전성분표 읽기"], ["tag", "가성비·가심비", "양극화 소비"], ["drop", "홈케어", "앰플·장벽 케어"], ["video", "리뷰·숏폼", "비슷한 피부 후기"]], (x, i) => tile(x[0], i, x[1], x[2]))),
    "consumer-global": () => fig("지역별 소비 키워드", tiles([["palette", "북미", "쉐이드·성분 투명성"], ["leaf", "일본", "순한 사용감"], ["phone", "중국", "소셜·라이브 구매"], ["sun", "동남아", "가벼운 제형·선케어"], ["shield", "유럽", "규제·지속가능성"]], (x, i) => tile(x[0], i, x[1], x[2]))),
    success: () => fig("성공 요인 6가지", numbered([["bottle", "혁신 제형", "쉽고 새로운 포맷"], ["tag", "가격·속도", "빠른 제품 주기"], ["globe", "현지화", "톤·기후 맞춤"], ["video", "소셜 확산", "리뷰·숏폼"], ["store", "채널 전략", "온라인→오프라인"], ["shield", "규제 대응", "인증 선준비"]], HUES)),
    entry: () => fig("입점 전·중·후", numbered([["shield", "입점 전", "규제·서류·채널 선정"], ["box", "입점 중", "테스트·조건 협상"], ["chart", "입점 후", "프로모션·재고·리뷰"]], [200, 150, 28], "three")),
    cases: () => {
      const up = '<svg viewBox="0 0 160 80" aria-hidden="true"><path d="M8 66L40 54 72 58 104 32 152 12V76H8z" fill="#25b79d" opacity=".15"/><path d="M8 66L40 54 72 58 104 32 152 12" fill="none" stroke="#25b79d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="152" cy="12" r="6" fill="#25b79d"/></svg>';
      const down = '<svg viewBox="0 0 160 80" aria-hidden="true"><path d="M8 14L40 22 72 20 104 50 152 68V76H8z" fill="#e23c63" opacity=".12"/><path d="M8 14L40 22 72 20 104 50 152 68" fill="none" stroke="#e23c63" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="152" cy="68" r="6" fill="#e23c63"/></svg>';
      return fig("성공과 실패 패턴", `<div class="cases"><div class="case ok">${up}<b>성공 패턴</b><small>포맷·현지화·신뢰 채널·재구매</small></div><div class="case bad">${down}<b>실패 패턴</b><small>규제 누락·쉐이드 부족·방치</small></div></div>`);
    },
    seasons: () => fig("퍼스널컬러 4계절", `<div class="tiles four">${[["spring", 4], ["summer", 1], ["autumn", 3], ["winter", 7]].map(([k, av]) => {
      const R = KB.COLOR_RES[k];
      return `<div class="tile season">${KB.avatarSvg(av, R.best[0] + "66")}<b>${KB.SEASON[k]}</b><div class="sw-row">${R.best.slice(0, 5).map((c) => `<i style="background:${c}"></i>`).join("")}</div></div>`;
    }).join("")}</div>`),
    "skin-types": () => fig("피부 타입 5가지", tiles([["sun", "건성", "당김·각질"], ["drop", "지성", "번들·모공"], ["half", "복합성", "T존 번들·볼 건조"], ["heart", "민감성", "붉어짐·따가움"], ["leaf", "중성", "균형 잡힌 상태"]], (x, i) => tile(x[0], i, x[1], x[2]))),
    "scalp-types": () => fig("두피 타입 6가지", tiles([["drop", "지성", "기름짐"], ["sun", "건성", "푸석·당김"], ["heart", "민감성", "붉어짐·가려움"], ["snow", "비듬성", "각질·가려움"], ["leaf", "모발 약화", "가늘어짐"], ["star", "중성", "안정적"]], (x, i) => tile(x[0], i + 2, x[1], x[2]))),
    "men-steps": () => fig("남성 기본 루틴", numbered([["drop", "세안", "폼클렌저"], ["bottle", "보습", "올인원"], ["sun", "선케어", "아침 마무리"], ["razor", "면도 후", "진정 케어"]], [215, 190, 45, 205], "four")),
  };
})();
