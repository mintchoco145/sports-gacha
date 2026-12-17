/* GLOWLAB core: 유틸, 저장소(localStorage), 상품 일러스트 */
(function () {
  const KB = (window.KB = window.KB || {});

  KB.esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  KB.won = (n) => Number(n).toLocaleString("ko-KR") + "원";
  KB.$ = (s, r) => (r || document).querySelector(s);
  KB.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- 저장소 (로그인 없이 브라우저에 저장) ---------- */
  const KEY = "glowlab.v1";
  const def = { profile: {}, wish: [], cart: [], recent: [], orders: [], searches: [] };
  let S;
  try {
    S = Object.assign({}, def, JSON.parse(localStorage.getItem(KEY) || "{}"));
  } catch (e) {
    S = JSON.parse(JSON.stringify(def));
  }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 저장 불가 환경은 무시 */ }
  };
  KB.S = S;
  KB.save = save;

  KB.toast = (msg) => {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(KB._tt);
    KB._tt = setTimeout(() => t.classList.remove("show"), 1900);
  };

  KB.isWish = (id) => S.wish.includes(id);
  KB.toggleWish = (id) => {
    const i = S.wish.indexOf(id);
    if (i >= 0) S.wish.splice(i, 1); else S.wish.unshift(id);
    save();
    return i < 0;
  };
  KB.addCart = (id, qty) => {
    qty = qty || 1;
    const it = S.cart.find((c) => c.id === id);
    if (it) it.qty = Math.min(20, it.qty + qty); else S.cart.push({ id, qty });
    save();
  };
  KB.setQty = (id, qty) => {
    const it = S.cart.find((c) => c.id === id);
    if (!it) return;
    it.qty = Math.max(1, Math.min(20, qty));
    save();
  };
  KB.removeCart = (id) => { S.cart = S.cart.filter((c) => c.id !== id); save(); };
  KB.cartCount = () => S.cart.reduce((a, c) => a + c.qty, 0);
  KB.cartLines = () => S.cart.map((c) => ({ p: KB.P(c.id), qty: c.qty })).filter((l) => l.p);
  KB.cartTotals = (lines) => {
    lines = lines || KB.cartLines();
    const sub = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
    const ship = sub === 0 || sub >= KB.FREE_SHIP ? 0 : 3000;
    return { sub, ship, total: sub + ship };
  };
  KB.FREE_SHIP = 30000;
  KB.pushRecent = (id) => {
    S.recent = [id].concat(S.recent.filter((x) => x !== id)).slice(0, 20);
    save();
  };
  KB.pushSearch = (q) => {
    q = q.trim();
    if (!q) return;
    S.searches = [q].concat(S.searches.filter((x) => x !== q)).slice(0, 8);
    save();
  };
  KB.setProfile = (key, val) => {
    S.profile[key] = Object.assign({}, val, { at: Date.now() });
    save();
  };
  KB.placeOrder = (info) => {
    const lines = KB.cartLines();
    const t = KB.cartTotals(lines);
    const id = "GL" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + Math.floor(1000 + Math.random() * 9000);
    const order = {
      id, at: Date.now(), name: info.name, pay: info.pay,
      items: lines.map((l) => ({ id: l.p.id, name: l.p.name, qty: l.qty, price: l.p.price })),
      sub: t.sub, ship: t.ship, total: t.total,
    };
    S.orders.unshift(order);
    S.cart = [];
    save();
    return order;
  };
  KB.resetAll = () => {
    Object.keys(def).forEach((k) => { S[k] = JSON.parse(JSON.stringify(def[k])); });
    save();
  };

  /* ---------- 상품 일러스트(가상 상품용 SVG) ---------- */
  const SHAPE_OF = {
    toner: "bottle", serum: "dropper", cream: "jar", cleanse: "tube", sun: "tube", mask: "mask",
    base: "compact", lip: "lip", eye: "palette", cheek: "palette",
    shampoo: "pump", scalp: "dropper", hairtx: "tube", bwash: "pump", blotion: "pump", hand: "tube",
    mencare: "bottle", menclean: "tube", shave: "tube", mensun: "tube", menbase: "compact", menhair: "pump", menstyle: "jar",
  };
  KB.art = (p) => {
    const h = p.hue, w = "#fff";
    const bg = `hsl(${h} 75% 94%)`, bg2 = `hsl(${(h + 28) % 360} 78% 86%)`;
    const c = `hsl(${h} 62% 58%)`, c2 = `hsl(${h} 58% 40%)`, c3 = `hsl(${(h + 25) % 360} 65% 72%)`;
    const shapes = {
      bottle: `<rect x="46" y="44" width="28" height="52" rx="8" fill="${c}"/><rect x="52" y="30" width="16" height="16" rx="3" fill="${c2}"/><rect x="50" y="60" width="20" height="22" rx="3" fill="${w}" opacity=".85"/>`,
      dropper: `<rect x="46" y="52" width="28" height="44" rx="7" fill="${c}"/><rect x="54" y="32" width="12" height="22" rx="2" fill="${c2}"/><ellipse cx="60" cy="28" rx="8" ry="9" fill="${c2}"/><rect x="50" y="66" width="20" height="18" rx="3" fill="${w}" opacity=".85"/>`,
      jar: `<rect x="34" y="62" width="52" height="32" rx="8" fill="${c}"/><rect x="32" y="48" width="56" height="18" rx="6" fill="${c2}"/><rect x="44" y="72" width="32" height="13" rx="3" fill="${w}" opacity=".85"/>`,
      tube: `<path d="M44 32h32l4 14H40z" fill="${c2}"/><path d="M40 46h40l-3 54H43z" fill="${c}"/><rect x="48" y="64" width="24" height="20" rx="3" fill="${w}" opacity=".85"/>`,
      pump: `<rect x="44" y="52" width="32" height="46" rx="9" fill="${c}"/><rect x="56" y="36" width="8" height="18" fill="${c2}"/><rect x="48" y="30" width="24" height="8" rx="3" fill="${c2}"/><rect x="50" y="66" width="20" height="20" rx="3" fill="${w}" opacity=".85"/>`,
      mask: `<rect x="36" y="28" width="48" height="66" rx="6" fill="${c}"/><path d="M36 38h48" stroke="${w}" stroke-dasharray="3 3" opacity=".8"/><circle cx="60" cy="66" r="12" fill="${w}" opacity=".85"/>`,
      compact: `<circle cx="60" cy="62" r="34" fill="${c2}"/><circle cx="60" cy="62" r="26" fill="${c}"/><circle cx="60" cy="62" r="15" fill="${w}" opacity=".6"/>`,
      lip: `<rect x="46" y="66" width="28" height="30" rx="4" fill="${c2}"/><rect x="50" y="48" width="20" height="20" rx="3" fill="${w}" opacity=".9"/><path d="M50 48l4-16h12l4 16z" fill="${c}"/>`,
      palette: `<rect x="24" y="38" width="72" height="46" rx="8" fill="${c2}"/><circle cx="42" cy="58" r="9" fill="${c}"/><circle cx="60" cy="58" r="9" fill="${w}" opacity=".7"/><circle cx="78" cy="58" r="9" fill="${c3}"/><rect x="34" y="72" width="52" height="6" rx="3" fill="${c}"/>`,
    };
    const shape = shapes[SHAPE_OF[p.sub] || "bottle"];
    const id = "g" + p.id;
    return `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg}"/><stop offset="1" stop-color="${bg2}"/></linearGradient></defs><rect width="120" height="120" fill="url(#${id})"/><ellipse cx="60" cy="102" rx="30" ry="4" fill="#000" opacity=".08"/>${shape}</svg>`;
  };

  /* ---------- 해시 라우팅 보조 ---------- */
  KB.href = (path, params) => {
    const sp = new URLSearchParams();
    Object.keys(params || {}).forEach((k) => {
      if (params[k] !== undefined && params[k] !== null && params[k] !== "") sp.set(k, params[k]);
    });
    const qs = sp.toString();
    return "#" + path + (qs ? "?" + qs : "");
  };
  KB.go = (path, params) => { location.hash = KB.href(path, params); };
  KB.parseHash = () => {
    const raw = location.hash.slice(1) || "/";
    const i = raw.indexOf("?");
    const path = i >= 0 ? raw.slice(0, i) : raw;
    const q = {};
    new URLSearchParams(i >= 0 ? raw.slice(i + 1) : "").forEach((v, k) => { q[k] = v; });
    return { seg: path.split("/").filter(Boolean), q };
  };
})();
