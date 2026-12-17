/* 라우터와 이벤트 처리 */
(function () {
  const KB = window.KB;
  KB.cleanups = [];
  KB.run = null;
  const V = KB.views;
  const app = document.getElementById("app");

  function resolve() {
    const { seg, q } = KB.parseHash();
    const [a, b] = seg;
    switch (a) {
      case undefined: return V.home();
      case "search": return V.search();
      case "shop": return V.shop(q);
      case "ranking": return V.ranking(q);
      case "product": return V.product(b);
      case "cart": return V.cartView();
      case "checkout": return V.checkout();
      case "order": return V.orderDone(b);
      case "diagnose": return b ? V.diagRun(b) : V.diagHub();
      case "result": return V.resultView(b);
      case "magazine": return b ? V.article(b) : V.magazine(q);
      case "style": return V.style(q);
      case "brands": return V.brands();
      case "brand": return V.brand(b);
      case "my": return V.my(q);
      default: return { title: "페이지 없음", nav: "", html: '<div class="page"><div class="empty"><div class="big">🧭</div><p>찾으시는 페이지가 없어요.</p><a class="btn" href="#/">홈으로</a></div></div>' };
    }
  }

  function render(keepScroll) {
    KB.cleanups.splice(0).forEach((f) => f());
    let v;
    try { v = resolve(); } catch (err) {
      console.error(err);
      v = { title: "오류", nav: "", html: '<div class="page"><div class="empty"><div class="big">😵</div><p>화면을 그리는 중 문제가 생겼어요.</p><a class="btn" href="#/">홈으로</a></div></div>' };
    }
    app.innerHTML = v.html;
    document.title = (v.title ? v.title + " · " : "") + "GLOWLAB";
    KB.$$("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === v.nav));
    updateBadge();
    if (!keepScroll) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
    if (v.after) v.after();
  }
  function updateBadge() {
    const n = KB.cartCount(), b = document.getElementById("cartBadge");
    b.textContent = n; b.hidden = n === 0;
  }
  const rerender = () => render(true);

  window.addEventListener("hashchange", () => render(false));

  /* 클릭 이벤트 위임 */
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act, id = Number(el.dataset.id);
    if (act === "wish") {
      const on = KB.toggleWish(id);
      KB.toast(on ? "찜 목록에 담았어요 ♥" : "찜을 해제했어요");
      KB.$$(`[data-act="wish"][data-id="${id}"]`).forEach((b) => { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      if (KB.parseHash().q.tab === "wish" && !on) rerender();
    } else if (act === "cart") {
      KB.addCart(id); updateBadge(); KB.toast("장바구니에 담았어요 🛒");
    } else if (act === "buy") {
      KB.addCart(id); KB.go("/checkout");
    } else if (act === "qty") {
      const l = KB.S.cart.find((c) => c.id === id);
      if (l) { KB.setQty(id, l.qty + Number(el.dataset.d)); rerender(); }
    } else if (act === "rm") {
      KB.removeCart(id); rerender();
    } else if (act === "ing") {
      const box = KB.$("#ingDesc"), name = el.dataset.ing, d = KB.INGS[name];
      KB.$$(".ing").forEach((x) => x.classList.toggle("on", x === el));
      box.textContent = d ? name + " : " + d : name + " : 일반 정보 준비 중이에요.";
      box.classList.add("show");
    } else if (act === "clear-search") {
      KB.S.searches = []; KB.save(); rerender();
    } else if (act === "reset") {
      if (confirm("프로필·찜·장바구니·주문내역을 모두 지울까요?")) { KB.resetAll(); KB.toast("초기화했어요"); rerender(); }
    } else if (act === "ans") {
      const r = KB.run; r.ans[r.i] = Number(el.dataset.k);
      el.parentNode.querySelectorAll(".opt").forEach((o) => o.classList.toggle("on", o === el));
      setTimeout(() => {
        const d = KB.DIAG[r.kind];
        if (r.i + 1 < d.qs.length) { r.i++; rerender(); window.scrollTo(0, 0); }
        else if (d.concerns) { r.i++; rerender(); window.scrollTo(0, 0); }
        else finish();
      }, 160);
    } else if (act === "prev") {
      if (KB.run && KB.run.i > 0) { KB.run.i--; rerender(); }
    } else if (act === "concern") {
      const c = KB.run.concerns, k = el.dataset.k, i = c.indexOf(k);
      if (i >= 0) c.splice(i, 1); else c.push(k);
      el.classList.toggle("on"); el.setAttribute("aria-pressed", i < 0);
    } else if (act === "finish") {
      finish();
    }
  });

  function finish() {
    const r = KB.run;
    if (!r) return;
    if (r.kind === "color") KB.setProfile("color", KB.calcColor(r.ans));
    else if (r.kind === "skin") KB.setProfile("skin", KB.calcSkin(r.ans, r.concerns));
    else KB.setProfile("scalp", KB.calcScalp(r.ans));
    const kind = r.kind;
    KB.run = null;
    KB.toast("진단 완료! 결과를 확인해 보세요 ✨");
    KB.go("/result/" + kind);
  }

  document.addEventListener("change", (ev) => {
    const el = ev.target.closest("[data-change]");
    if (el && el.dataset.change === "sort") {
      const { q } = KB.parseHash();
      KB.go("/shop", Object.assign({}, q, { sort: el.value }));
    }
  });

  document.addEventListener("submit", (ev) => {
    const f = ev.target.closest("[data-form]");
    if (!f) return;
    ev.preventDefault();
    if (f.dataset.form === "search") {
      const q = KB.$("#sq").value.trim();
      if (!q) return;
      KB.pushSearch(q);
      KB.go("/shop", { q });
    } else if (f.dataset.form === "checkout") {
      const name = f.elements.name.value.trim();
      const err = KB.$("#formErr");
      if (!name) { err.textContent = "받는 분 이름을 입력해 주세요."; f.elements.name.focus(); return; }
      if (!f.elements.agree.checked) { err.textContent = "프로토타입 안내 확인에 체크해 주세요."; return; }
      if (!KB.cartLines().length) { KB.go("/cart"); return; }
      const o = KB.placeOrder({ name, pay: f.elements.pay.value });
      KB.go("/order/" + o.id);
    }
  });

  render(false);
})();
