/* 화면(뷰): 각 함수는 { title, nav, html, after? } 를 돌려줍니다. */
(function () {
  const KB = window.KB;
  const e = KB.esc, won = KB.won;

  const heartSvg = '<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.6-9.3-9.2C1.2 8.6 3 5 6.4 5c2 0 3.6 1.1 5.6 3.2C14 6.1 15.6 5 17.6 5 21 5 22.8 8.6 21.3 11.8 19 16.4 12 21 12 21z"/></svg>';

  /* ---------- 공통 조각 ---------- */
  function priceHtml(p) {
    if (p.orig) {
      const off = Math.round((1 - p.price / p.orig) * 100);
      return `<div class="pprice"><em>${off}%</em>${won(p.price)}<s>${won(p.orig)}</s></div>`;
    }
    return `<div class="pprice">${won(p.price)}</div>`;
  }
  function card(p, opt) {
    opt = opt || {};
    const m = KB.match(p);
    const badges = [];
    if (m.length) badges.push(`<span class="tag mint">${e(m[0].t)}</span>`);
    if (p.flag === "new") badges.push('<span class="tag">NEW</span>');
    else if (p.flag === "best" && !m.length) badges.push('<span class="tag gray">BEST</span>');
    const on = KB.isWish(p.id);
    return `<div class="pcard">
      <a class="plink" href="#/product/${p.id}" aria-label="${e(p.name)} 상세">
        <div class="pimg">${KB.art(p)}${opt.rank ? `<span class="rank-no ${opt.rank <= 3 ? "top" : ""}">${opt.rank}</span>` : ""}<div class="pbadges">${badges.join("")}</div></div>
        <div class="pbrand">${e(p.brandName)}</div>
        <div class="pname">${e(p.name)}</div>
      </a>
      ${priceHtml(p)}
      <div class="prate"><b>★</b> ${p.rating.toFixed(1)} (${p.reviews.toLocaleString()})</div>
      <button class="heart ${on ? "on" : ""}" data-act="wish" data-id="${p.id}" aria-label="찜하기" aria-pressed="${on}">${heartSvg}</button>
    </div>`;
  }
  function grid(list, opt) { return `<div class="pgrid">${list.map((p) => card(p, opt)).join("")}</div>`; }
  function hrow(list) { return `<div class="hscroll">${list.map((p) => card(p)).join("")}</div>`; }
  function secHead(title, sub, href, more) {
    return `<div class="sec-h"><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div>${href ? `<a class="more" href="${href}">${more || "더보기"} ›</a>` : ""}</div>`;
  }
  function empty(icon, text, btn) {
    return `<div class="empty"><div class="big">${icon}</div><p>${text}</p>${btn || ""}</div>`;
  }
  function footer() {
    return `<footer class="foot"><b>GLOWLAB 프로토타입</b><br>이 사이트의 상품·브랜드·가격·리뷰·사례는 모두 설명을 위해 만든 가상 샘플이며 실존 브랜드·제품과 무관합니다. 결제는 모의로 진행되고 실제 청구되지 않습니다. 뷰티 진단 결과는 참고용이며 의학적 진단이 아닙니다. 모든 정보는 이 기기의 브라우저에만 저장됩니다.</footer>`;
  }
  function profileChips() {
    const pr = KB.S.profile, c = [];
    if (pr.color) c.push(`<span class="chip pk">🎨 ${KB.SEASON[pr.color.season]}</span>`);
    if (pr.skin) c.push(`<span class="chip pk">🧴 ${KB.SKIN[pr.skin.type]} 피부</span>`);
    if (pr.scalp) c.push(`<span class="chip pk">💆 ${KB.SCALP[pr.scalp.type]} 두피</span>`);
    return c.join("");
  }
  function recommend(filterFn, n) {
    return KB.products.filter(filterFn).map((p) => ({ p, s: KB.score(p) })).sort((a, b) => b.s - a.s).slice(0, n).map((x) => x.p);
  }

  /* ---------- 홈 ---------- */
  function home() {
    const hasP = KB.hasProfile();
    const slides = KB.BANNERS.map((b) => `<div class="slide" style="background:${b.bg}"><h2>${b.t}</h2><p>${b.p}</p><a class="btn" href="${b.href}">${b.cta}</a></div>`).join("");
    const quick = [
      ["🧴", "스킨케어", "#/shop?cat=skin"], ["💄", "메이크업", "#/shop?cat=makeup"], ["💆", "헤어·두피", "#/shop?cat=hair"], ["🛁", "바디", "#/shop?cat=body"],
      ["☀️", "선케어", "#/shop?cat=skin&sub=sun"], ["🏆", "랭킹", "#/ranking"], ["📖", "매거진", "#/magazine"], ["🧔", "남성", "#/shop?cat=men"],
    ].map((q) => `<a href="${q[2]}"><i>${q[0]}</i>${q[1]}</a>`).join("");

    const meCard = hasP
      ? `<div class="me-card"><h3>내 뷰티 프로필 기반 추천</h3><div class="me-row">${profileChips()}</div><p>아래 상품은 내 진단 결과에 맞춰 정렬됐어요.</p></div>`
      : `<div class="me-card"><h3>3분 진단으로 '나 맞춤' 쇼핑 시작 ✨</h3><p>퍼스널컬러·피부·두피를 알려주면 추천·랭킹·검색 결과가 나에게 맞춰져요. 가입은 필요 없어요.</p><a class="btn" href="#/diagnose">무료 진단 시작하기</a></div>`;

    const rec = hasP ? recommend(() => true, 10) : KB.products.slice().sort((a, b) => b.pop.kr - a.pop.kr).slice(0, 10);
    const top5 = KB.products.slice().sort((a, b) => b.pop.kr - a.pop.kr).slice(0, 5);
    const trends = KB.TRENDS.map((t) => `<a class="acard" href="${t.href}"><div class="cover" style="background:hsl(${t.hue} 60% 62%);width:64px;min-height:64px;font-size:28px">${t.icon}</div><div class="tx"><h3>${t.title}</h3><p>${t.sum}</p></div></a>`).join("");
    const arts = KB.ARTICLES.slice(0, 4).map(articleCard).join("");
    const brands = KB.BRANDS.map((b) => `<a class="chip" href="#/brand/${b.id}">${b.name}</a>`).join("");

    return {
      title: "홈", nav: "home",
      html: `<div class="page">
        <div class="banner-wrap"><div class="banner" id="banner">${slides}</div><div class="dots" id="dots">${KB.BANNERS.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}</div></div>
        <div class="quick">${quick}</div>
        ${meCard}
        <section class="sec">${secHead(hasP ? "나를 위한 추천" : "지금 인기 있는 상품", hasP ? "진단 결과 기반" : "한국 기준 인기순", hasP ? "#/shop?me=1" : "#/ranking")}${hrow(rec)}</section>
        <section class="sec">${secHead("이번 달 트렌드", "샘플 콘텐츠")}<div class="mag-grid">${trends}</div></section>
        <section class="sec">${secHead("오늘의 랭킹 TOP 5", "한국 · 전체", "#/ranking")}${grid(top5, {}).replace(/class="pcard"/g, 'class="pcard"')}</section>
        <section class="sec">${secHead("남성 뷰티 🧔", "간단한 단계로 끝내는 그루밍", "#/shop?cat=men")}${hrow(KB.products.filter((p) => p.cat === "men").sort((a, b) => KB.score(b) - KB.score(a)).slice(0, 8))}</section>
        <section class="sec">${secHead("매거진", "트렌드·채널·성공 요인 한눈에", "#/magazine")}<div class="mag-grid">${arts}</div></section>
        <section class="sec">${secHead("브랜드관", "가상 브랜드", "#/brands")}<div class="chips" style="flex-wrap:wrap">${brands}</div></section>
        ${footer()}
      </div>`,
      after() {
        const b = KB.$("#banner"), dots = KB.$$("#dots i");
        if (!b) return;
        let i = 0;
        const w = () => b.clientWidth;
        b.addEventListener("scroll", () => {
          const k = Math.round(b.scrollLeft / (w() || 1));
          dots.forEach((d, j) => d.classList.toggle("on", j === k));
          i = k;
        }, { passive: true });
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (!reduce) {
          const t = setInterval(() => { i = (i + 1) % dots.length; b.scrollTo({ left: i * w(), behavior: "smooth" }); }, 4500);
          KB.cleanups.push(() => clearInterval(t));
        }
      },
    };
  }

  /* ---------- 검색 ---------- */
  function search() {
    const rec = KB.S.searches.map((s) => `<a class="chip x" href="${KB.href("/shop", { q: s })}">${e(s)}</a>`).join("");
    const pop = ["센텔라", "나이아신아마이드", "선크림", "두피", "쿠션", "히알루론산", "레티놀", "립"].map((s) => `<a class="chip" href="${KB.href("/shop", { q: s })}">${s}</a>`).join("");
    return {
      title: "검색", nav: "shop",
      html: `<div class="page">
        <form class="search-top" data-form="search" role="search"><input id="sq" type="search" placeholder="성분, 상품, 브랜드를 검색해 보세요" autocomplete="off" aria-label="검색어"><button class="btn" type="submit">검색</button></form>
        <div id="sug"></div>
        ${KB.S.searches.length ? `<div class="sec">${secHead("최근 검색어")}<div class="chips" style="flex-wrap:wrap">${rec}</div><div class="pad"><button class="more" data-act="clear-search">전체 삭제</button></div></div>` : ""}
        <div class="sec">${secHead("인기 검색어")}<div class="chips" style="flex-wrap:wrap">${pop}</div></div>
      </div>`,
      after() {
        const inp = KB.$("#sq");
        inp.focus();
        inp.addEventListener("input", () => {
          const k = inp.value.trim().toLowerCase();
          const box = KB.$("#sug");
          if (!k) { box.innerHTML = ""; return; }
          const r = KB.products.filter((p) => (p.name + p.brandName + p.ings.join(" ")).toLowerCase().includes(k)).slice(0, 8);
          box.innerHTML = r.length
            ? `<div class="sug">${r.map((p) => `<a href="#/product/${p.id}"><span class="t">${KB.art(p)}</span><span>${e(p.name)}</span><small>${e(p.brandName)}</small></a>`).join("")}</div>`
            : `<div class="sug"><a href="${KB.href("/shop", { q: inp.value.trim() })}">'${e(inp.value.trim())}' 검색 결과 보기</a></div>`;
        });
      },
    };
  }

  /* ---------- 카테고리/상품 목록 ---------- */
  const SORTS = [["rec", "추천순"], ["rank", "인기순"], ["low", "낮은 가격순"], ["high", "높은 가격순"], ["rating", "평점순"]];
  function filterList(q) {
    let list = KB.products.slice();
    if (q.cat) list = list.filter((p) => p.cat === q.cat);
    if (q.sub) list = list.filter((p) => p.sub === q.sub);
    if (q.brand) list = list.filter((p) => p.brand === q.brand);
    if (q.q) {
      const k = q.q.toLowerCase().trim();
      list = list.filter((p) => (p.name + p.brandName + p.subName + p.ings.join(" ")).toLowerCase().includes(k));
    }
    if (q.skin) list = list.filter((p) => p.skin.includes(q.skin));
    if (q.tone) list = list.filter((p) => p.tone.includes(q.tone));
    if (q.scalp) list = list.filter((p) => p.scalp.includes(q.scalp));
    if (q.price === "1") list = list.filter((p) => p.price < 15000);
    if (q.price === "2") list = list.filter((p) => p.price >= 15000 && p.price < 25000);
    if (q.price === "3") list = list.filter((p) => p.price >= 25000);
    if (q.me === "1") list = list.filter((p) => KB.match(p).length);
    const s = q.sort || "rec";
    if (s === "rec") list.sort((a, b) => KB.score(b) - KB.score(a));
    else if (s === "rank") list.sort((a, b) => b.pop.kr - a.pop.kr);
    else if (s === "low") list.sort((a, b) => a.price - b.price);
    else if (s === "high") list.sort((a, b) => b.price - a.price);
    else if (s === "rating") list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    return list;
  }
  function shop(q) {
    const chip = (label, key, val, extra) => {
      const on = q[key] === val;
      const nq = Object.assign({}, q, { [key]: on ? "" : val }, extra || {});
      return `<a class="chip ${on ? "on" : ""}" href="${KB.href("/shop", nq)}">${label}</a>`;
    };
    const list = filterList(q);
    const catChips = `<a class="chip ${!q.cat ? "on" : ""}" href="${KB.href("/shop", Object.assign({}, q, { cat: "", sub: "" }))}">전체</a>` +
      KB.CATS.map((c) => chip(`${c.icon} ${c.name}`, "cat", c.id, { sub: "" })).join("");
    const subChips = q.cat ? KB.SUBS[q.cat].map(([id, n]) => chip(n, "sub", id)).join("") : "";
    const skinChips = Object.keys(KB.SKIN).map((k) => chip(KB.SKIN[k], "skin", k)).join("");
    const toneChips = Object.keys(KB.SEASON).map((k) => chip(KB.SEASON[k], "tone", k)).join("");
    const scalpChips = Object.keys(KB.SCALP).map((k) => chip(KB.SCALP[k], "scalp", k)).join("");
    const priceChips = [["1", "1.5만원 미만"], ["2", "1.5~2.5만원"], ["3", "2.5만원 이상"]].map(([v, l]) => chip(l, "price", v)).join("");
    const active = ["skin", "tone", "scalp", "price", "brand", "q", "me"].filter((k) => q[k]);
    const labels = { skin: (v) => KB.SKIN[v] + " 피부", tone: (v) => KB.SEASON[v], scalp: (v) => KB.SCALP[v] + " 두피", price: (v) => ({ 1: "1.5만원 미만", 2: "1.5~2.5만원", 3: "2.5만원 이상" }[v]), brand: (v) => (KB.BRANDS.find((b) => b.id === v) || {}).name, q: (v) => "'" + v + "'", me: () => "내게 맞는 상품만" };
    const activeChips = active.map((k) => `<a class="chip pk x" href="${KB.href("/shop", Object.assign({}, q, { [k]: "" }))}" aria-label="${e(labels[k](q[k]))} 필터 해제">${e(labels[k](q[k]))} ✕</a>`).join("");
    const meOn = q.me === "1";
    const title = q.q ? `'${e(q.q)}' 검색 결과` : q.cat ? KB.CATS.find((c) => c.id === q.cat).name : "카테고리";
    return {
      title, nav: "shop",
      html: `<div class="page">
        <div class="title-row"><h1>${title}</h1></div>
        <div class="chips" aria-label="카테고리">${catChips}</div>
        ${subChips ? `<div class="chips" aria-label="소분류">${subChips}</div>` : ""}
        ${KB.hasProfile() ? `<a class="me-toggle ${meOn ? "on" : ""}" href="${KB.href("/shop", Object.assign({}, q, { me: meOn ? "" : "1" }))}">✨ 내게 맞는 상품만 보기 <span style="margin-left:auto">${meOn ? "ON" : "OFF"}</span></a>` : `<a class="me-toggle" href="#/diagnose">✨ 진단하면 '내게 맞는 상품만' 볼 수 있어요 <span style="margin-left:auto">›</span></a>`}
        <details class="fold" style="margin-top:10px" ${active.some((k) => ["skin", "tone", "scalp", "price"].includes(k)) ? "open" : ""}><summary>상세 필터 <span aria-hidden="true">▾</span></summary><div class="fbody">
          <div class="fgroup"><div class="flabel">피부 타입</div><div class="chips">${skinChips}</div></div>
          <div class="fgroup"><div class="flabel">퍼스널컬러(메이크업)</div><div class="chips">${toneChips}</div></div>
          <div class="fgroup"><div class="flabel">두피 타입(헤어)</div><div class="chips">${scalpChips}</div></div>
          <div class="fgroup"><div class="flabel">가격</div><div class="chips">${priceChips}</div></div>
        </div></details>
        ${activeChips ? `<div class="chips" style="margin-top:8px">${activeChips}</div>` : ""}
        <div class="toolbar"><span class="cnt">총 <b>${list.length}</b>개</span>
          <label><span class="sr" style="position:absolute;left:-999px">정렬</span><select data-change="sort" aria-label="정렬">${SORTS.map(([v, l]) => `<option value="${v}" ${(q.sort || "rec") === v ? "selected" : ""}>${l}</option>`).join("")}</select></label></div>
        ${list.length ? grid(list) : empty("🔍", "조건에 맞는 상품이 없어요.<br>필터를 줄여 보세요.", `<a class="btn" href="#/shop">필터 초기화</a>`)}
        ${footer()}
      </div>`,
    };
  }

  /* ---------- 랭킹 ---------- */
  function ranking(q) {
    const c = KB.COUNTRIES[q.c] ? q.c : "kr";
    const cat = q.cat || "";
    const list = KB.products.filter((p) => !cat || p.cat === cat).sort((a, b) => b.pop[c] - a.pop[c]).slice(0, 20);
    const cc = Object.keys(KB.COUNTRIES).map((k) => `<a class="chip ${k === c ? "on" : ""}" href="${KB.href("/ranking", { c: k, cat })}">${KB.COUNTRIES[k]}</a>`).join("");
    const cats = `<a class="chip ${!cat ? "on" : ""}" href="${KB.href("/ranking", { c })}">전체</a>` + KB.CATS.map((x) => `<a class="chip ${cat === x.id ? "on" : ""}" href="${KB.href("/ranking", { c, cat: x.id })}">${x.name}</a>`).join("");
    const rows = list.map((p, i) => {
      const on = KB.isWish(p.id);
      return `<div class="rank-item"><div class="n ${i < 3 ? "top" : ""}">${i + 1}</div>
        <a class="thumb" href="#/product/${p.id}" aria-label="${e(p.name)}">${KB.art(p)}</a>
        <a class="info" href="#/product/${p.id}"><div class="pbrand" style="margin:0">${e(p.brandName)}</div><div class="pname" style="min-height:0">${e(p.name)}</div>${priceHtml(p)}<div class="prate"><b>★</b> ${p.rating.toFixed(1)} · ${KB.COUNTRIES[c]} 인기지수 ${p.pop[c]}</div></a>
        <button class="heart ${on ? "on" : ""}" data-act="wish" data-id="${p.id}" aria-label="찜하기" aria-pressed="${on}">${heartSvg}</button></div>`;
    }).join("");
    return {
      title: "랭킹", nav: "ranking",
      html: `<div class="page"><div class="title-row"><h1>🏆 나라별 랭킹</h1><p>같은 상품도 나라마다 순위가 달라요 (가상 데이터)</p></div>
        <div class="chips" aria-label="국가">${cc}</div><div class="chips" aria-label="카테고리">${cats}</div>
        <div class="rank-list" style="margin-top:8px">${rows}</div>${footer()}</div>`,
    };
  }

  /* ---------- 상품 상세 ---------- */
  const REVIEWS = [
    ["발림성이 좋아요. 끈적임이 거의 없어서 아침에도 부담 없이 써요.", 5], ["저는 건성인데 겨울에도 당김이 덜해요. 재구매 의사 있어요.", 5],
    ["향이 은은하고 무난해요. 가격 대비 만족합니다.", 4], ["처음엔 반신반의했는데 꾸준히 쓰니 컨디션이 좋아졌어요.", 4],
    ["제형이 가볍고 흡수가 빨라요. 다만 용량이 조금 아쉬워요.", 4], ["민감한 편인데 따가움 없이 사용했어요. (개인차 있을 수 있어요)", 5],
    ["색감이 사진보다 조금 연해요. 그래도 데일리로 쓰기 좋아요.", 4], ["두피에 사용했더니 시원하고 개운해요.", 5], ["기대보다는 평범했어요. 무난한 편입니다.", 3],
  ];
  const NICKS = ["하늘", "민트초코", "복숭아", "라떼", "모카", "구름", "별빛", "레몬", "달콤"];
  function product(id) {
    const p = KB.P(id);
    if (!p) return { title: "상품 없음", nav: "shop", html: `<div class="page">${empty("🫥", "상품을 찾을 수 없어요.", '<a class="btn" href="#/shop">쇼핑하러 가기</a>')}</div>` };
    KB.pushRecent(p.id);
    const m = KB.match(p);
    const matchBox = KB.hasProfile()
      ? (m.length ? `<div class="match-box">${m.map((x) => "✓ " + matchText(x, p)).join("<br>")}</div>` : `<div class="match-box none">내 프로필 기준으로 특별히 맞는 포인트는 없어요. 다른 후보도 둘러보세요.</div>`)
      : `<a class="match-box none" href="#/diagnose">✨ 진단하면 이 상품이 내게 맞는지 알려드려요 ›</a>`;
    const on = KB.isWish(p.id);
    const ing = p.ings.length ? `<div class="ing-list">${p.ings.map((i) => `<button class="ing ${KB.INGS[i] ? "k" : ""}" data-act="ing" data-ing="${e(i)}">${e(i)}</button>`).join("")}</div><div class="ing-desc" id="ingDesc" aria-live="polite"></div><p style="margin-top:8px;font-size:12.5px;color:var(--mute)">성분 이름을 누르면 쉬운 설명이 나와요.</p>` : "<p>메이크업 제품은 주요 성분 정보를 제공하지 않아요(샘플).</p>";
    const h = KB.products.length;
    const revs = [0, 1, 2, 3].map((k) => REVIEWS[(p.id * 3 + k * 2) % REVIEWS.length].concat(NICKS[(p.id + k * 5) % NICKS.length]));
    const rv = revs.map((r) => `<div class="review"><div class="who"><b>${r[2]}</b><span class="stars" aria-label="별점 ${r[1]}점">${"★".repeat(r[1])}${"☆".repeat(5 - r[1])}</span></div><p>${r[0]}</p></div>`).join("");
    const rel = KB.products.filter((x) => x.sub === p.sub && x.id !== p.id).concat(KB.products.filter((x) => x.cat === p.cat && x.sub !== p.sub)).slice(0, 8);
    const tags = [].concat(p.skin.map((s) => KB.SKIN[s] + " 피부"), p.tone.map((t) => KB.SEASON[t]), p.scalp.map((s) => KB.SCALP[s] + " 두피"));
    return {
      title: p.name, nav: "shop",
      html: `<div class="page pd-page"><a class="back" href="javascript:history.back()">‹ 뒤로</a>
        <div class="pd">
          <div class="pd-img">${KB.art(p)}</div>
          <div class="pd-info">
            <a class="pd-brand" href="#/brand/${p.brand}">${e(p.brandName)} ›</a>
            <h1 class="pd-name">${e(p.name)}</h1>
            <div class="prate"><b>★</b> ${p.rating.toFixed(1)} · 리뷰 ${p.reviews.toLocaleString()}개 (샘플)</div>
            <div class="pd-price">${p.orig ? `<span class="off">${Math.round((1 - p.price / p.orig) * 100)}%</span>` : ""}<span class="now">${won(p.price)}</span>${p.orig ? `<s>${won(p.orig)}</s>` : ""}</div>
            <p style="margin-top:10px;color:var(--sub)">${e(p.desc)}</p>
            ${tags.length ? `<div class="chips" style="padding:10px 0 0;flex-wrap:wrap">${tags.map((t) => `<span class="tag gray">${e(t)}</span>`).join("")}</div>` : ""}
            ${matchBox}
            <p style="margin-top:12px;font-size:12.5px;color:var(--mute)">${p.price >= KB.FREE_SHIP ? "무료배송" : "배송비 3,000원 (3만원 이상 무료)"}</p>
            <div class="buy-bar"><button class="heart-btn ${on ? "on" : ""}" data-act="wish" data-id="${p.id}" aria-label="찜하기" aria-pressed="${on}">${heartSvg}</button><button class="btn line" data-act="cart" data-id="${p.id}">장바구니</button><button class="btn" data-act="buy" data-id="${p.id}">바로 구매</button></div>
          </div>
        </div>
        <div class="box"><h3>사용 방법</h3><p>${e(KB.USAGE[p.sub])}</p></div>
        <div class="box"><h3>주요 성분</h3>${ing}</div>
        <div class="box"><h3>리뷰 (샘플)</h3><div class="rating-big"><div class="num">${p.rating.toFixed(1)}</div><div><div class="stars">★★★★★</div><div style="font-size:12.5px;color:var(--mute)">${p.reviews.toLocaleString()}개 리뷰</div></div></div>${rv}</div>
        <section class="sec">${secHead("함께 보면 좋은 상품")}${hrow(rel)}</section>
        ${footer()}</div>`,
    };
  }
  function matchText(x, p) {
    const pr = KB.S.profile;
    if (x.k === "skin") return `${KB.SKIN[pr.skin.type]} 피부에 잘 맞는 상품이에요.`;
    if (x.k === "color") return `${KB.SEASON[pr.color.season]} 컬러에 어울려요.`;
    if (x.k === "scalp") return `${KB.SCALP[pr.scalp.type]} 두피에 추천해요.`;
    const hit = (pr.skin.concerns || []).filter((c) => p.concerns.includes(c)).map((c) => KB.CONCERN[c]);
    return `내 고민(${hit.join("·")})에 도움이 되는 성분이 들어 있어요.`;
  }

  /* ---------- 장바구니 / 주문 ---------- */
  function cartView() {
    const lines = KB.cartLines();
    if (!lines.length) return { title: "장바구니", nav: "cart", html: `<div class="page"><div class="title-row"><h1>장바구니</h1></div>${empty("🛒", "장바구니가 비어 있어요.", '<a class="btn" href="#/shop">쇼핑하러 가기</a>')}</div>` };
    const t = KB.cartTotals(lines);
    const items = lines.map((l) => `<div class="cart-item"><a class="thumb" href="#/product/${l.p.id}" aria-label="${e(l.p.name)}">${KB.art(l.p)}</a>
      <div class="info"><div class="pbrand" style="margin:0">${e(l.p.brandName)}</div><a href="#/product/${l.p.id}" class="pname" style="min-height:0">${e(l.p.name)}</a>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px"><div class="stepper"><button data-act="qty" data-id="${l.p.id}" data-d="-1" aria-label="수량 줄이기">−</button><span aria-live="polite">${l.qty}</span><button data-act="qty" data-id="${l.p.id}" data-d="1" aria-label="수량 늘리기">+</button></div><b>${won(l.p.price * l.qty)}</b></div></div>
      <button class="rm" data-act="rm" data-id="${l.p.id}" aria-label="${e(l.p.name)} 삭제">×</button></div>`).join("");
    const rest = Math.max(0, KB.FREE_SHIP - t.sub);
    return {
      title: "장바구니", nav: "cart",
      html: `<div class="page"><div class="title-row"><h1>장바구니 <span style="color:var(--primary)">${KB.cartCount()}</span></h1></div>
        <div class="box">${items}</div>
        <div class="box"><div class="flabel" style="padding:0">${rest ? `<b style="color:var(--primary-d)">${won(rest)}</b> 더 담으면 무료배송!` : "🎉 무료배송 혜택 적용 중이에요"}</div><div class="ship-bar"><i style="width:${Math.min(100, (t.sub / KB.FREE_SHIP) * 100)}%"></i></div>
          <div class="sum-row"><span>상품 금액</span><span>${won(t.sub)}</span></div><div class="sum-row"><span>배송비</span><span>${t.ship ? won(t.ship) : "무료"}</span></div><div class="sum-row total"><span>결제 예정 금액</span><span>${won(t.total)}</span></div></div>
        <div class="pad" style="margin-top:14px;display:grid;gap:8px"><a class="btn block" href="#/checkout">${won(t.total)} 주문하기</a><a class="btn line block" href="#/shop">쇼핑 계속하기</a></div>${footer()}</div>`,
    };
  }
  function checkout() {
    const lines = KB.cartLines();
    if (!lines.length) return cartView();
    const t = KB.cartTotals(lines);
    return {
      title: "주문서", nav: "cart",
      html: `<div class="page"><a class="back" href="#/cart">‹ 장바구니</a><div class="title-row"><h1>주문 / 결제</h1></div>
        <div class="notice"><b>모의 결제 안내</b><br>이 사이트는 프로토타입이라 실제로 결제되지 않아요. 카드번호 등 결제 정보는 입력하지 않으며, 아래 정보도 서버로 전송되지 않아요.</div>
        <form data-form="checkout" novalidate>
          <div class="box"><h3>받는 분 (연습용)</h3>
            <div class="field"><label for="f-name">이름</label><input id="f-name" name="name" required maxlength="20" autocomplete="off" placeholder="홍길동 (가명 가능)"></div>
            <div class="field"><label for="f-addr">배송지 메모</label><input id="f-addr" name="addr" maxlength="60" autocomplete="off" placeholder="예: 문 앞에 놓아주세요 (주소는 입력하지 않아도 돼요)"></div></div>
          <div class="box"><h3>결제 수단 (모의)</h3><div class="radio-row">
            <label class="radio"><input type="radio" name="pay" value="카드" checked> 신용/체크카드</label>
            <label class="radio"><input type="radio" name="pay" value="간편결제"> 간편결제</label>
            <label class="radio"><input type="radio" name="pay" value="무통장입금"> 무통장입금</label></div></div>
          <div class="box"><h3>주문 상품 ${lines.length}종</h3>${lines.map((l) => `<div class="sum-row"><span>${e(l.p.name)} × ${l.qty}</span><span>${won(l.p.price * l.qty)}</span></div>`).join("")}
            <div class="sum-row"><span>배송비</span><span>${t.ship ? won(t.ship) : "무료"}</span></div><div class="sum-row total"><span>최종 결제 금액</span><span>${won(t.total)}</span></div></div>
          <div class="pad"><label class="check"><input type="checkbox" name="agree" required> 이 사이트가 실제 결제가 이뤄지지 않는 프로토타입임을 확인했어요.</label>
            <p id="formErr" role="alert" style="color:var(--primary-d);font-size:13.5px;min-height:1.4em"></p>
            <button class="btn block" type="submit">${won(t.total)} 모의 결제하기</button></div>
        </form>${footer()}</div>`,
    };
  }
  function orderDone(id) {
    const o = KB.S.orders.find((x) => x.id === id);
    if (!o) return { title: "주문", nav: "my", html: `<div class="page">${empty("🧾", "주문 내역을 찾을 수 없어요.", '<a class="btn" href="#/my?tab=orders">주문내역</a>')}</div>` };
    return {
      title: "주문 완료", nav: "my",
      html: `<div class="page"><div class="done"><div class="ok">✓</div><h1>모의 주문이 완료됐어요!</h1><p>주문번호 ${e(o.id)} · ${e(o.name)}님</p></div>
        <div class="box"><h3>주문 요약</h3>${o.items.map((i) => `<div class="sum-row"><span>${e(i.name)} × ${i.qty}</span><span>${won(i.price * i.qty)}</span></div>`).join("")}<div class="sum-row"><span>배송비</span><span>${o.ship ? won(o.ship) : "무료"}</span></div><div class="sum-row total"><span>결제 금액 (모의, ${e(o.pay)})</span><span>${won(o.total)}</span></div></div>
        <div class="notice">실제 결제·배송은 이뤄지지 않았어요.</div>
        <div class="pad" style="margin-top:14px;display:grid;gap:8px"><a class="btn block" href="#/">홈으로</a><a class="btn line block" href="#/my?tab=orders">주문내역 보기</a></div></div>`,
    };
  }

  /* ---------- 진단 ---------- */
  function diagHub() {
    const pr = KB.S.profile;
    const cards = ["color", "skin", "scalp"].map((k) => {
      const d = KB.DIAG[k], r = pr[k];
      const res = r ? (k === "color" ? KB.SEASON[r.season] : k === "skin" ? KB.SKIN[r.type] + " 피부" : KB.SCALP[r.type] + " 두피") : "";
      return `<div class="diag-card"><div class="ico" style="background:${d.bg}">${d.icon}</div><div><h3>${d.name}</h3><p>${d.desc} · 약 ${d.min}분</p>
        <div class="row">${r ? `<span class="tag mint">${res}</span><a class="btn sm" href="#/result/${k}">결과 보기</a><a class="btn line sm" href="#/diagnose/${k}">다시 하기</a>` : `<a class="btn sm" href="#/diagnose/${k}">시작하기</a>`}</div></div></div>`;
    }).join("");
    return {
      title: "뷰티 진단", nav: "diagnose",
      html: `<div class="page"><div class="title-row"><h1>✨ 나를 알아가는 뷰티 진단</h1><p>가입 없이 3가지를 진단하면 홈·랭킹·검색이 나에게 맞춰져요. 결과는 이 기기에만 저장돼요.</p></div>
        ${KB.hasProfile() ? `<div class="me-card"><h3>내 뷰티 프로필</h3><div class="me-row">${profileChips()}</div><a class="btn sm" style="align-self:flex-start" href="#/shop?me=1">내게 맞는 상품 보기</a></div>` : ""}
        <div class="diag-grid">${cards}</div>
        <p class="disclaimer">진단 결과는 참고용이며 의학적 진단이 아니에요. 피부·두피 이상이 지속되면 전문의와 상담하세요.</p>${footer()}</div>`,
    };
  }
  function diagRun(kind) {
    const d = KB.DIAG[kind];
    if (!d) return diagHub();
    if (!KB.run || KB.run.kind !== kind) KB.run = { kind, i: 0, ans: [], concerns: [] };
    const r = KB.run, total = d.qs.length + (d.concerns ? 1 : 0);
    const prog = `<div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${r.i}"><i style="width:${(r.i / total) * 100}%"></i></div>`;
    if (r.i < d.qs.length) {
      const q = d.qs[r.i];
      const opts = q.o.map((o, k) => `<button class="opt ${r.ans[r.i] === k ? "on" : ""}" data-act="ans" data-k="${k}">${e(o.t)}</button>`).join("");
      return { title: d.name + " 진단", nav: "diagnose", html: `<div class="page"><a class="back" href="#/diagnose">‹ 진단 목록</a>${prog}
        <div class="q-wrap"><div class="q-no">${r.i + 1} / ${total}</div><h1 class="q-text">${e(q.q)}</h1><p class="q-hint">${e(q.hint || "가장 가까운 것을 골라 주세요.")}</p><div class="opts">${opts}</div>
        <div class="q-nav">${r.i > 0 ? '<button class="btn line sm" data-act="prev">‹ 이전</button>' : ""}</div></div></div>` };
    }
    const opts = KB.CONCERN_OPTS.map(([k, n, em]) => `<button class="opt ${r.concerns.includes(k) ? "on" : ""}" data-act="concern" data-k="${k}" aria-pressed="${r.concerns.includes(k)}"><span class="em">${em}</span>${n}</button>`).join("");
    return { title: d.name + " 진단", nav: "diagnose", html: `<div class="page"><a class="back" href="#/diagnose">‹ 진단 목록</a>${prog}
      <div class="q-wrap"><div class="q-no">${total} / ${total}</div><h1 class="q-text">요즘 가장 신경 쓰이는 피부 고민은?</h1><p class="q-hint">여러 개 선택할 수 있어요. (선택 안 해도 돼요)</p><div class="opts">${opts}</div>
      <div class="q-nav"><button class="btn line sm" data-act="prev">‹ 이전</button><button class="btn" style="flex:1" data-act="finish">결과 보기</button></div></div></div>` };
  }

  function resultView(kind) {
    const pr = KB.S.profile[kind];
    if (!pr) return diagHub();
    const others = ["color", "skin", "scalp"].filter((k) => k !== kind && !KB.S.profile[k]);
    const nextCta = others.length ? `<a class="btn block" href="#/diagnose/${others[0]}">${KB.DIAG[others[0]].icon} ${KB.DIAG[others[0]].name} 진단도 해볼까요?</a>` : `<a class="btn block" href="#/shop?me=1">내게 맞는 상품 모아보기</a>`;
    const tail = `<div class="pad" style="margin-top:18px;display:grid;gap:8px">${nextCta}<a class="btn line block" href="#/diagnose/${kind}">다시 진단하기</a></div><p class="disclaimer">진단 결과는 참고용이며 의학적 진단이 아니에요.</p>${footer()}`;
    if (kind === "color") {
      const R = KB.COLOR_RES[pr.season];
      const recs = recommend((p) => p.tone.includes(pr.season), 8);
      return { title: "퍼스널컬러 결과", nav: "diagnose", html: `<div class="page"><a class="back" href="#/diagnose">‹ 진단 목록</a>
        <div class="result-hero" style="background:${R.bg}"><small>나의 퍼스널컬러는</small><h1>${KB.SEASON[pr.season]}</h1><p>${R.en} · ${R.desc}</p><div class="kw">${R.kw.map((k) => `<span>#${k}</span>`).join("")}</div></div>
        <div class="two"><div class="box"><h3>잘 어울리는 컬러</h3><div class="swatches">${R.best.map((c) => `<span class="swatch" style="background:${c}" title="${c}"></span>`).join("")}</div><h3 style="margin-top:16px">피하면 좋은 컬러</h3><div class="swatches">${R.avoid.map((c) => `<span class="swatch" style="background:${c}" title="${c}"></span>`).join("")}</div></div>
        <div class="box"><h3>추천 화장법</h3><div class="guide">${Object.keys(R.guide).map((k) => `<div class="g"><b>${k}</b><span>${R.guide[k]}</span></div>`).join("")}</div><div class="swatches" style="margin-top:12px">${R.lips.map((c) => `<span class="swatch sm" style="background:${c}"></span>`).join("")}<span style="font-size:12.5px;color:var(--mute);align-self:center">추천 립 컬러</span></div></div></div>
        <div class="box"><h3>한 줄 팁</h3><ul class="steps">${R.tips.map((t) => `<li>${t}</li>`).join("")}</ul></div>
        <section class="sec">${secHead("내 컬러 추천 상품", "", KB.href("/shop", { cat: "makeup", tone: pr.season }), "전체보기")}${hrow(recs)}</section>${tail}</div>` };
    }
    if (kind === "skin") {
      const R = KB.SKIN_RES[pr.type];
      const recs = recommend((p) => p.cat === "skin" && p.skin.includes(pr.type), 8);
      const cc = (pr.concerns || []).map((c) => `<span class="tag">${KB.CONCERN[c]}</span>`).join(" ");
      return { title: "피부 타입 결과", nav: "diagnose", html: `<div class="page"><a class="back" href="#/diagnose">‹ 진단 목록</a>
        <div class="result-hero" style="background:linear-gradient(135deg,#3cc7ae,#2a8fb5)"><small>나의 피부 타입은</small><h1>${R.icon} ${KB.SKIN[pr.type]} 피부</h1><p>${R.desc}</p>${cc ? `<div class="kw">${(pr.concerns || []).map((c) => `<span>#${KB.CONCERN[c]}</span>`).join("")}</div>` : ""}</div>
        <div class="two"><div class="box"><h3>☀️ 아침 루틴</h3><ol class="steps">${R.am.map((s) => `<li>${s}</li>`).join("")}</ol></div><div class="box"><h3>🌙 저녁 루틴</h3><ol class="steps">${R.pm.map((s) => `<li>${s}</li>`).join("")}</ol></div></div>
        <div class="box"><h3>도움이 되는 성분</h3><div class="ing-list">${R.good.map((g) => `<a class="ing k" href="${KB.href("/shop", { q: g.replace(/\(.*\)/, "") })}">${g}</a>`).join("")}</div><div class="tip" style="margin-top:12px;background:var(--mint-l);color:#0f7a66">💡 ${R.tip}</div></div>
        <section class="sec">${secHead("내 피부 맞춤 추천", "", KB.href("/shop", { cat: "skin", skin: pr.type }), "전체보기")}${hrow(recs)}</section>${tail}</div>` };
    }
    const R = KB.SCALP_RES[pr.type];
    const recs = recommend((p) => (p.cat === "hair" || p.sub === "menhair") && p.scalp.includes(pr.type), 8);
    return { title: "두피 타입 결과", nav: "diagnose", html: `<div class="page"><a class="back" href="#/diagnose">‹ 진단 목록</a>
      <div class="result-hero" style="background:linear-gradient(135deg,#7c8cff,#4d57c9)"><small>나의 두피 타입은</small><h1>${R.icon} ${KB.SCALP[pr.type]} 두피</h1><p>${R.desc}</p><div class="kw"><span>#권장 샴푸 주기 ${R.freq}</span></div></div>
      <div class="box"><h3>관리 포인트</h3><ul class="steps">${R.tips.map((t) => `<li>${t}</li>`).join("")}</ul></div>
      <section class="sec">${secHead("내 두피 맞춤 추천", "", KB.href("/shop", { cat: "hair", scalp: pr.type }), "전체보기")}${hrow(recs)}</section>${tail}</div>` };
  }

  /* ---------- 매거진 ---------- */
  function articleCard(a, feature) {
    return `<a class="acard ${feature ? "feature" : ""}" href="#/magazine/${a.id}"><div class="cover" style="background:hsl(${a.hue} 58% 60%)">${a.icon}</div><div class="tx"><span class="tag" style="align-self:flex-start">${a.cat}</span><h3>${e(a.title)}</h3><p>${e(a.sub)}</p></div></a>`;
  }
  function magazine(q) {
    const cat = q.cat || "전체";
    const list = KB.ARTICLES.filter((a) => cat === "전체" || a.cat === cat);
    const chips = KB.MAG_CATS.map((c) => `<a class="chip ${c === cat ? "on" : ""}" href="${KB.href("/magazine", { cat: c === "전체" ? "" : c })}">${c}</a>`).join("");
    return { title: "매거진", nav: "magazine", html: `<div class="page"><div class="title-row"><h1>📖 매거진</h1><p>뷰티 트렌드와 시장 이야기를 가볍게 읽어요 (샘플 콘텐츠)</p></div>
      <div class="chips">${chips}</div>
      <div class="mag-grid" style="margin-top:10px"><a class="acard" href="#/style"><div class="cover" style="background:linear-gradient(135deg,#ff7a98,#8f7bff)">🌏</div><div class="tx"><span class="tag mint" style="align-self:flex-start">인터랙티브</span><h3>한국 vs 해외, 스타일링 비교</h3><p>나라를 골라 메이크업·스킨케어 성향을 비교해 보세요.</p></div></a>${list.map((a) => articleCard(a)).join("")}</div>${footer()}</div>` };
  }
  function renderBlock(b) {
    if (b.h) return `<h3>${b.h}</h3>`;
    if (b.p) return `<p>${b.p}</p>`;
    if (b.ul) return `<ul>${b.ul.map((x) => `<li>${x}</li>`).join("")}</ul>`;
    if (b.tip) return `<div class="tip">💡 ${b.tip}</div>`;
    if (b.table) return `<div class="tbl"><table><thead><tr>${b.table.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    if (b.cta) return `<a class="btn" href="${b.cta.href}" style="margin-top:6px">${b.cta.t}</a>`;
    return "";
  }
  function article(id) {
    const a = KB.ART(id);
    if (!a) return magazine({});
    const rel = KB.ARTICLES.filter((x) => x.id !== a.id && x.cat === a.cat).concat(KB.ARTICLES.filter((x) => x.cat !== a.cat)).slice(0, 3);
    return { title: a.title, nav: "magazine", html: `<div class="page"><a class="back" href="#/magazine">‹ 매거진</a>
      <article class="article"><div class="cover" style="background:hsl(${a.hue} 58% 60%)">${a.icon}</div><div class="body"><div class="meta"><span class="tag">${a.cat}</span><span>${a.min}분 읽기</span></div><h1>${e(a.title)}</h1><p style="color:var(--mute)">${e(a.sub)}</p>${a.body.map(renderBlock).join("")}</div></article>
      <section class="sec">${secHead("이어서 읽기")}<div class="mag-grid">${rel.map((x) => articleCard(x)).join("")}</div></section>${footer()}</div>` };
  }
  function style(q) {
    const c = KB.STYLE[q.c] && q.c !== "kr" ? q.c : "jp";
    const S = KB.STYLE[c], K = KB.STYLE.kr;
    const seg = ["jp", "us", "fr"].map((k) => `<a class="chip ${k === c ? "on" : ""}" href="${KB.href("/style", { c: k })}">${KB.STYLE[k].flag} ${KB.STYLE[k].name}</a>`).join("");
    const rows = KB.STYLE_ROWS.map(([k, n]) => `<div class="cmp-row"><h4>${n}</h4><div class="cmp-cols"><div class="me"><b>${K.flag} ${K.name}</b>${K[k]}</div><div><b>${S.flag} ${S.name}</b>${S[k]}</div></div></div>`).join("");
    return { title: "스타일링 비교", nav: "magazine", html: `<div class="page"><a class="back" href="#/magazine">‹ 매거진</a><div class="title-row"><h1>🌏 한국 vs ${S.name}</h1><p>비교할 나라를 골라 보세요. 일반적인 경향이며 개인·지역마다 달라요.</p></div>
      <div class="chips">${seg}</div><div class="cmp" style="margin-top:6px">${rows}</div>
      <div class="box"><h3>이렇게 활용해 보세요</h3><p>해외 스타일이 궁금하다면 내 퍼스널컬러에 맞는 컬러부터 골라 보세요. 스타일은 달라도 어울리는 색은 변하지 않아요.</p><a class="btn sm" style="margin-top:10px" href="#/diagnose/color">퍼스널컬러 진단</a></div>${footer()}</div>` };
  }

  /* ---------- 브랜드 ---------- */
  function brands() {
    const g = KB.BRANDS.map((b) => `<a class="bcard" href="#/brand/${b.id}"><div class="logo-box" style="background:linear-gradient(135deg,hsl(${b.hue} 62% 62%),hsl(${(b.hue + 30) % 360} 60% 48%))">${b.name}</div><div class="tx"><h3>${b.name}</h3><p>${b.tag}</p></div></a>`).join("");
    return { title: "브랜드관", nav: "brands", html: `<div class="page"><div class="title-row"><h1>🏷️ 브랜드관</h1><p>모두 이 프로토타입을 위한 가상 브랜드예요</p></div><div class="brand-grid">${g}</div>${footer()}</div>` };
  }
  function brand(id) {
    const b = KB.BRANDS.find((x) => x.id === id);
    if (!b) return brands();
    const list = KB.products.filter((p) => p.brand === id);
    return { title: b.name, nav: "brands", html: `<div class="page"><a class="back" href="#/brands">‹ 브랜드관</a>
      <div class="brand-hero" style="background:linear-gradient(135deg,hsl(${b.hue} 62% 62%),hsl(${(b.hue + 30) % 360} 60% 46%))"><h1>${b.name}</h1><p>${b.tag}</p><p style="margin-top:10px">${b.desc}</p></div>
      <section class="sec">${secHead(`상품 ${list.length}개`)}${grid(list)}</section>${footer()}</div>` };
  }

  /* ---------- 마이페이지 ---------- */
  function my(q) {
    const tab = q.tab || "profile";
    const tabs = [["profile", "내 프로필"], ["wish", "찜 " + KB.S.wish.length], ["recent", "최근 본"], ["orders", "주문내역"]]
      .map(([k, n]) => `<a class="chip ${tab === k ? "on" : ""}" href="${KB.href("/my", { tab: k })}">${n}</a>`).join("");
    let body = "";
    if (tab === "wish") {
      const l = KB.S.wish.map(KB.P).filter(Boolean);
      body = l.length ? grid(l) : empty("🤍", "찜한 상품이 없어요.<br>하트를 눌러 담아 보세요.", '<a class="btn" href="#/shop">쇼핑하러 가기</a>');
    } else if (tab === "recent") {
      const l = KB.S.recent.map(KB.P).filter(Boolean);
      body = l.length ? grid(l) : empty("👀", "최근 본 상품이 없어요.", '<a class="btn" href="#/shop">둘러보기</a>');
    } else if (tab === "orders") {
      body = KB.S.orders.length ? KB.S.orders.map((o) => `<div class="order"><div class="top"><span>${new Date(o.at).toLocaleDateString("ko-KR")} · ${e(o.id)}</span><span class="tag gray">모의 주문</span></div><div class="its">${o.items.map((i) => `${e(i.name)} × ${i.qty}`).join("<br>")}</div><div class="tot">${won(o.total)}</div></div>`).join("") : empty("🧾", "주문내역이 없어요.", '<a class="btn" href="#/shop">쇼핑하러 가기</a>');
    } else {
      const pr = KB.S.profile;
      const row = (k, ico, bg, label, val) => `<div class="pf"><div class="ico" style="background:${bg}">${ico}</div><div class="tx"><h4>${label}</h4><b>${val || "아직 진단 전이에요"}</b></div>${val ? `<a class="btn line sm" href="#/result/${k}">결과</a>` : `<a class="btn sm" href="#/diagnose/${k}">진단</a>`}</div>`;
      body = `<div class="profile-grid">${row("color", "🎨", "#fff0f4", "퍼스널컬러", pr.color && KB.SEASON[pr.color.season])}${row("skin", "🧴", "#e6f8f4", "피부 타입", pr.skin && KB.SKIN[pr.skin.type] + " 피부" + (pr.skin.concerns && pr.skin.concerns.length ? " · " + pr.skin.concerns.map((c) => KB.CONCERN[c]).join("·") : ""))}${row("scalp", "💆", "#eef0ff", "두피 타입", pr.scalp && KB.SCALP[pr.scalp.type] + " 두피")}</div>
        <div class="box"><h3>내 데이터</h3><p style="margin-bottom:12px">프로필·찜·장바구니·주문내역은 이 기기의 브라우저에만 저장돼요. 로그인은 필요 없어요.</p><button class="btn line sm" data-act="reset">모든 데이터 초기화</button></div>`;
    }
    return { title: "마이", nav: "my", html: `<div class="page"><div class="title-row"><h1>마이</h1></div><div class="chips">${tabs}</div><div style="margin-top:12px">${body}</div>${footer()}</div>` };
  }

  KB.views = { home, search, shop, ranking, product, cartView, checkout, orderDone, diagHub, diagRun, resultView, magazine, article, style, brands, brand, my };
})();
