(function () {
  const CD = window.CD || {};
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (href, text, cls = "") => `<a ${cls ? `class="${cls}" ` : ""}href="${esc(href)}" target="_blank" rel="noopener">${text}</a>`;

  // localStorage 可能被擋，一律包起來
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  const WEEK = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fmtDay = (s) => { const d = new Date(s + "T00:00:00"); return `${d.getMonth() + 1} 月 ${d.getDate()} 日 · ${WEEK[d.getDay()]}`; };
  const today = new Date();
  const todayISO = iso(today);
  const P = CD.profile || {};
  // 顯示的更新時間一律取到 :00 / :05（排程常會晚幾分鐘才跑）
  const tidy = (t) => String(t || "").replace(/(\d{1,2}):(\d{2})/, (_, h, m) => `${h.padStart(2, "0")}:${String(m - (m % 5)).padStart(2, "0")}`);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mojs = !reduce && window.mojs;

  /* ---------- 動漫主題：每天自動輪替一部 ---------- */
  const themes = CD.themes || [];
  const dayNo = Math.floor(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000);
  // 網址加 ?theme=oshinoko 可以預覽指定主題
  const forced = new URLSearchParams(location.search).get("theme");
  const theme = themes.find((t) => t.id === forced) || themes[dayNo % themes.length] || { images: [], palette: [] };
  const nextTheme = themes[(dayNo + 1) % themes.length] || {};
  const pal = theme.palette.length ? theme.palette : ["#7ee0b5", "#ffd36e", "#b9a6ff", "#7cc7ff"];
  const root = document.documentElement.style;
  pal.forEach((c, i) => root.setProperty(`--c${i + 1}`, c));
  if (theme.bg) { root.setProperty("--bg", theme.bg); document.querySelector('meta[name="theme-color"]').content = theme.bg; }
  if (theme.bg2) root.setProperty("--bg2", theme.bg2);
  document.querySelectorAll("[data-motif]").forEach((el) => (el.textContent = theme.motif || "✿"));

  /* ---------- 主視覺輪播：當天動漫的多張圖 ---------- */
  const frame = $("#kv-frame");
  let images = [...theme.images];
  let current = 0, timer = null;
  const imgEls = images.map((src, i) => {
    const img = new Image();
    img.referrerPolicy = "no-referrer";
    img.decoding = "async";
    img.alt = `${theme.name} 主視覺 ${i + 1}`;
    img.addEventListener("load", () => frame.classList.add("has-img"));
    img.addEventListener("error", () => { // 官方換掉網址就跳過這張
      const k = imgEls.indexOf(img);
      if (k < 0) return;
      imgEls.splice(k, 1); images.splice(k, 1); img.remove(); renderDots();
      if (current >= imgEls.length) current = 0;
      if (imgEls.length) show(current, true); else frame.classList.remove("has-img");
    });
    img.src = src;
    frame.appendChild(img);
    return img;
  });

  function renderDots() {
    $("#kv-dots").innerHTML = imgEls.map((_, i) => `<button aria-label="第 ${i + 1} 張" class="${i === current ? "on" : ""}" data-i="${i}"></button>`).join("");
  }
  function show(i, silent) {
    if (!imgEls.length) return;
    current = (i + imgEls.length) % imgEls.length;
    imgEls.forEach((el, k) => el.classList.toggle("on", k === current));
    $("#bg-img").style.backgroundImage = `url("${images[current]}")`;
    document.querySelectorAll("#kv-dots button").forEach((b, k) => b.classList.toggle("on", k === current));
    if (window.gsap && !reduce) window.gsap.fromTo(imgEls[current], { scale: 1.12 }, { scale: 1, duration: 5.5, ease: "power1.out" });
    if (!silent) burstAt(frame, 0.5, 0.15);
  }
  function autoplay() { clearInterval(timer); if (imgEls.length > 1) timer = setInterval(() => show(current + 1), 5200); }
  $("#kv-dots").addEventListener("click", (e) => { const b = e.target.closest("[data-i]"); if (b) { show(+b.dataset.i); autoplay(); } });
  current = dayNo % Math.max(images.length, 1);
  renderDots(); show(current, true); autoplay();

  $("#kv-badge").textContent = `今日主題｜${theme.name || ""}`;
  $("#kv-credit").innerHTML = theme.sourceUrl ? `圖片 © ${ext(theme.sourceUrl, esc(theme.source))}，每天自動換一部、每 5 秒換一張` : "";

  // 今日圖鑑：同一部動漫的所有主視覺，點一下換到主視覺
  const gallery = [...theme.images, ...theme.images];
  $("#gallery").innerHTML = gallery.map((src, i) => `<figure data-g="${i % theme.images.length}"><img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"></figure>`).join("");
  $("#gallery").addEventListener("click", (e) => {
    const f = e.target.closest("[data-g]"); if (!f) return;
    const k = imgEls.findIndex((el) => el.src === theme.images[+f.dataset.g]);
    if (k >= 0) { show(k); autoplay(); window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); }
  });

  /* ---------- Hero ---------- */
  $("#hero-date").textContent = `${today.getFullYear()} 年 ${fmtDay(todayISO)}`;
  const [first, ...rest] = (P.name || "Craig Shih").split(" ");
  $("#hero-name").innerHTML = `<span class="w">${esc(first)}</span> <em class="w grad">${esc(rest.join(" "))}</em>`;
  $("#hero-role").textContent = P.role || "";
  $("#hero-line").innerHTML = `${esc(theme.hero || "")}　<b>${esc(theme.tagline || "")}</b>`;
  $("#brand-name").textContent = P.name || "Craig Shih";
  const words = ["Morning Brief", "Market Insight", "Strategy", "Innovation", "Supply Chain", "FinTech", "Papers", "Notes", "Grants"];
  $("#marquee").innerHTML = [...words, ...words].map((w) => `<span>${w}</span>`).join("");

  /* ---------- 平台標記顏色 ---------- */
  const colorOf = (name) => { let h = 0; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return pal[h % pal.length]; };
  const initial = (name) => (name.match(/[A-Za-z]/) ? name.replace(/[^A-Z]/g, "").slice(0, 2) || name[0].toUpperCase() : name[0]);
  const badge = (name) => `<span class="src-badge"><i style="--badge:${colorOf(name)}">${esc(initial(name))}</i>${esc(name)}</span>`;

  /* ---------- Bento 今日總覽 ---------- */
  function renderBento() {
    const b = CD.brief || {}, market = CD.market || [], papers = CD.papers || [];
    const nSources = new Set(market.map((m) => m.source)).size;
    const top = market.filter((m) => m.group !== "tw").slice(0, 4);
    const bySem = (CD.semesters || []).map((s) => `${s} ${papers.filter((p) => p.semester === s).length}`).join("・");
    $("#bento").innerHTML = `
      <div class="tile tile-about reveal">
        <div>
          <p class="t-label">About me</p>
          <p class="t-title">${esc(P.role || "")}</p>
        </div>
        <p>${esc(P.bio || "")}</p>
        <div class="tags">${(P.focus || []).map((f, i) => `<span class="tag ${i % 2 ? "alt" : "hot"}">${esc(f)}</span>`).join("")}</div>
      </div>
      <a class="tile tile-wide reveal" href="#brief">
        <span class="arrow">↗</span>
        <p class="t-label">今天的晨報</p>
        <p class="t-title">${esc(b.headline || "還沒有晨報")}</p>
        <p>${(b.needs || []).length} 件事需要你處理・${(b.resolved || []).length} 件已經解決</p>
      </a>
      <div class="tile tile-theme reveal">
        <img src="${esc(theme.images[(dayNo + 1) % Math.max(theme.images.length, 1)] || "")}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">
        <div class="shade">
          <p class="t-label">Today's Theme</p>
          <p class="t-title">${esc(theme.name || "")}</p>
          <p>明天輪到：${esc(nextTheme.name || "")}</p>
        </div>
      </div>
      <a class="tile reveal" href="#market">
        <span class="arrow">↗</span>
        <p class="t-label">市場洞察</p>
        <p class="t-big grad" data-count="${market.length}">${market.length}</p>
        <p>篇今日新文・${nSources} 個平台</p>
      </a>
      <a class="tile tile-wide reveal" href="#market">
        <span class="arrow">↗</span>
        <p class="t-label">國外今日焦點</p>
        <ul class="mini-list">${top.map((m) => `<li>${esc(m.titleZh || m.title)}</li>`).join("")}</ul>
      </a>
      <a class="tile reveal" href="#papers">
        <span class="arrow">↗</span>
        <p class="t-label">論文書架</p>
        <p class="t-big grad" data-count="${papers.length}">${papers.length}</p>
        <p>${esc(bySem)}</p>
      </a>`;
  }

  /* ---------- 便利貼（Notion「📌 便利貼」每小時整點同步；有金鑰的裝置可以直接在網站上編輯） ---------- */
  const REPO = "craigshih/craig-daily";
  const STICKY_COLORS = ["黃", "粉", "藍", "綠", "紫"];
  const STICKY_TAGS = ["投資理財", "課堂", "研究", "產業觀察", "靈感", "生活", "金句"];
  const ghToken = () => { try { return localStorage.getItem("cd-gh-token") || ""; } catch (e) { return ""; } };
  let stickyTag = "全部", stickyAll = false;

  // 網站上的編輯要 1–2 分鐘才會從 Notion 同步回來，這段時間先把送出的編輯疊在畫面上
  const PENDING_KEY = "cd-sticky-pending";
  // 已經同步回來（Notion 的內容和送出的一樣）、對不到便利貼、或超過 10 分鐘還沒回來（多半是沒套用成功）的編輯就丟掉
  const sameAs = (s, f) => ["text", "note", "link", "color"].every((k) => !(k in f) || String(s[k] || "") === String(f[k] || ""))
    && (!("pinned" in f) || !!s.pinned === !!f.pinned) && (!("tags" in f) || (s.tags || []).join() === (f.tags || []).join());
  function pendingOps() {
    const list = CD.stickies || [];
    const keep = store.get(PENDING_KEY, []).filter((o) => {
      if (Date.now() - o.at > 10 * 60 * 1000) return false;
      if (o.op === "create") return !list.some((s) => s.text === o.fields.text);
      const s = list.find((x) => x.id === o.id);
      if (!s) return false;
      return o.op === "delete" || !!o.fields.private || !sameAs(s, o.fields);
    });
    store.set(PENDING_KEY, keep);
    return keep;
  }
  function mergedStickies() {
    let list = (CD.stickies || []).map((s) => ({ ...s }));
    for (const o of pendingOps()) {
      if (o.op === "create") list.unshift({ ...o.fields, id: o.tempId, date: todayISO, pending: true });
      else if (o.op === "update") list = list.map((s) => (s.id === o.id ? { ...s, ...o.fields, pending: true } : s));
      else if (o.op === "delete") list = list.filter((s) => s.id !== o.id);
    }
    return list.filter((s) => !s.private);
  }

  // 有編輯在等同步時，每分鐘重新抓一次便利貼資料，同步回來就自動換成最新內容
  let stickyPoll = null;
  function watchPending() {
    if (stickyPoll || !store.get(PENDING_KEY, []).length) return;
    stickyPoll = setInterval(() => {
      if (!pendingOps().length) { clearInterval(stickyPoll); stickyPoll = null; return renderStickies(); }
      const tag = document.createElement("script");
      tag.src = `data/stickies.js?t=${Date.now()}`;
      tag.onload = () => { tag.remove(); renderStickies(); };
      tag.onerror = () => tag.remove();
      document.head.appendChild(tag);
    }, 60 * 1000);
  }

  function renderStickies() {
    const all = mergedStickies().sort((a, b) => (b.pinned - a.pinned) || String(b.date).localeCompare(String(a.date)));
    const canEdit = !!ghToken();
    watchPending();
    const form = CD.stickiesForm || CD.stickiesDb || "";
    $("#stickies-meta").innerHTML = `${all.length} 張・${canEdit ? "這台裝置可以直接編輯" : "在 Notion 寫、每小時整點同步"}・最近一次 ${esc(tidy(CD.stickiesSynced) || "—")}
      <button class="btn key-btn" data-key="1" title="編輯設定">${canEdit ? "🔓 編輯中" : "🔑 在網站上編輯"}</button>`;
    const tags = ["全部", ...new Set(all.flatMap((s) => s.tags || []))];
    $("#stickies-filters").innerHTML = tags.length > 2 ? tags.map((t) => `<button class="btn ${t === stickyTag ? "on" : ""}" data-st="${esc(t)}">${esc(t)}</button>`).join("") : "";
    const shown = all.filter((s) => stickyTag === "全部" || (s.tags || []).includes(stickyTag));
    const limit = stickyAll ? shown.length : 11;
    const hash = (id) => { let h = 0; for (const ch of String(id || "x")) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
    const card = (s) => {
      const h = hash(s.id), tilt = ((h % 7) - 3) * 0.9;
      const color = STICKY_COLORS.includes(s.color) ? s.color : STICKY_COLORS[h % STICKY_COLORS.length];
      return `<article class="sticky ${s.pending ? "is-pending" : ""}" data-c="${color}" style="--tilt:${tilt}deg">
        ${s.pinned ? `<span class="pin" aria-label="釘選">📌</span>` : ""}
        ${canEdit && !String(s.id).startsWith("new-") ? `<button class="s-edit" data-edit="${esc(s.id)}" aria-label="編輯這張">✎</button>` : ""}
        <p class="s-text">${esc(s.text)}</p>
        ${s.note ? `<p class="s-note">${esc(s.note)}</p>` : ""}
        <div class="s-foot"><span class="s-tags">${(s.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</span>
          <span>${s.pending ? "同步中…" : (s.link ? ext(s.link, "來源 ↗") + "・" : "") + esc(String(s.date).slice(5).replace("-", "/"))}</span></div>
      </article>`;
    };
    const add = canEdit
      ? `<button class="sticky-add" data-new="1"><span><b>＋</b>寫一張便利貼<br><small>存檔後約 1–2 分鐘同步到 Notion</small></span></button>`
      : form ? `<a class="sticky-add" href="${esc(form)}" target="_blank" rel="noopener"><span><b>＋</b>到 Notion 寫一張<br><small>整點就會貼到這裡</small></span></a>` : "";
    $("#stickies-list").innerHTML = add + shown.slice(0, limit).map(card).join("");
    $("#stickies-more").innerHTML = shown.length > limit ? `<button class="btn" data-more="1">看全部 ${shown.length} 張</button>` : "";
  }
  $("#stickies-filters").addEventListener("click", (e) => { const b = e.target.closest("[data-st]"); if (b) { stickyTag = b.dataset.st; renderStickies(); } });
  $("#stickies-more").addEventListener("click", (e) => { if (e.target.closest("[data-more]")) { stickyAll = true; renderStickies(); } });
  $("#stickies").addEventListener("click", (e) => {
    if (e.target.closest("[data-key]")) return openKeyDialog();
    if (e.target.closest("[data-new]")) return openEditor(null);
    const b = e.target.closest("[data-edit]");
    if (b) openEditor(mergedStickies().find((s) => s.id === b.dataset.edit));
  });

  /* 編輯視窗 */
  const dlg = $("#sticky-dialog");
  let editing = null;
  function openEditor(s) {
    editing = s;
    const f = dlg.querySelector("form");
    f.text.value = s ? s.text : "";
    f.note.value = s ? s.note || "" : "";
    f.link.value = s ? s.link || "" : "";
    f.pinned.checked = !!(s && s.pinned);
    f.private.checked = false;
    const tags = new Set(s ? s.tags || [] : []);
    $("#sd-tags").innerHTML = [...new Set([...STICKY_TAGS, ...tags])].map((t) => `<label class="chip"><input type="checkbox" name="tag" value="${esc(t)}" ${tags.has(t) ? "checked" : ""}><span>${esc(t)}</span></label>`).join("");
    f.newtag.value = "";
    const color = s && STICKY_COLORS.includes(s.color) ? s.color : "";
    $("#sd-colors").innerHTML = ["", ...STICKY_COLORS].map((c) => `<label class="swatch" data-c="${c || "隨機"}" title="${c || "隨機"}"><input type="radio" name="color" value="${c}" ${c === color ? "checked" : ""}><span>${c || "隨"}</span></label>`).join("");
    $("#sd-title").textContent = s ? "編輯便利貼" : "寫一張便利貼";
    $("#sd-delete").hidden = !s;
    $("#sd-status").textContent = "";
    dlg.showModal();
    setTimeout(() => f.text.focus(), 50);
  }
  async function sendEdit(op) {
    const f = dlg.querySelector("form");
    const extra = f.newtag.value.split(/[,，、\s]+/).map((t) => t.trim()).filter(Boolean);
    const fields = {
      text: f.text.value.trim(), note: f.note.value.trim(), link: f.link.value.trim(),
      tags: [...new Set([...[...f.querySelectorAll('input[name="tag"]:checked')].map((i) => i.value), ...extra])],
      color: (f.querySelector('input[name="color"]:checked') || {}).value || "",
      pinned: f.pinned.checked, private: f.private.checked
    };
    if (op !== "delete" && !fields.text) { $("#sd-status").textContent = "先寫一句 takeaway 再存。"; return; }
    if (op === "delete" && !confirm("確定刪除這張便利貼？（Notion 會移到垃圾桶，30 天內可以還原）")) return;
    const at = Date.now();
    const edit = { op, at, ...(editing ? { id: editing.id } : {}), ...(op === "delete" ? {} : { fields }) };
    const name = `edits/${at}-${Math.random().toString(36).slice(2, 8)}.json`;
    $("#sd-status").textContent = "儲存中…";
    try {
      const body = { message: `網站編輯便利貼（${op}）`, content: btoa(unescape(encodeURIComponent(JSON.stringify(edit, null, 2)))) };
      const r = await fetch(`https://api.github.com/repos/${REPO}/contents/${name}`, {
        method: "PUT", headers: { Authorization: `Bearer ${ghToken()}`, Accept: "application/vnd.github+json" }, body: JSON.stringify(body)
      });
      if (!r.ok) throw new Error(r.status === 401 ? "金鑰無效或過期，請重新設定" : r.status === 403 || r.status === 404 ? "金鑰沒有這個 repo 的寫入權限" : `GitHub 回應 ${r.status}`);
      const ops = pendingOps();
      ops.push({ ...edit, tempId: `new-${at}`, fields: op === "delete" ? {} : fields });
      store.set(PENDING_KEY, ops);
      dlg.close();
      renderStickies();
      burstAt($("#stickies-list"), 0.5, 0.2);
    } catch (err) {
      $("#sd-status").textContent = `沒存成功：${err.message}`;
    }
  }
  dlg.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); sendEdit(editing ? "update" : "create"); });
  $("#sd-delete").addEventListener("click", () => sendEdit("delete"));
  $("#sd-cancel").addEventListener("click", () => dlg.close());

  /* 金鑰設定（只存在這台裝置的瀏覽器） */
  const keyDlg = $("#key-dialog");
  // 瀏覽器密碼管理裡有存金鑰就直接取回，不用再貼（Chrome / Edge；Safari 會在輸入框提供鑰匙圈自動填入）
  async function restoreKey(mediation) {
    if (ghToken() || !window.PasswordCredential) return false;
    try {
      const c = await navigator.credentials.get({ password: true, mediation });
      if (!c || c.id !== "craig-daily" || !c.password) return false;
      localStorage.setItem("cd-gh-token", c.password);
      renderStickies();
      document.dispatchEvent(new Event("cd-key"));
      return true;
    } catch (e) { return false; }
  }
  restoreKey("silent");
  async function openKeyDialog() {
    if (await restoreKey("optional")) return;
    const has = !!ghToken();
    keyDlg.querySelector("[name=token]").value = "";
    $("#kd-forget").hidden = !has;
    $("#kd-status").textContent = has ? "這台裝置已設定金鑰，可以直接編輯。" : "";
    keyDlg.showModal();
    if (!has) setTimeout(() => keyDlg.querySelector("[name=token]").focus(), 50);
  }
  // 驗證金鑰：對 index.html 送一個「版本不符」的更新。有寫入權限 → GitHub 回 409（什麼都不會改）；
  // 沒權限 → 401 / 403 / 404，依狀況告訴你要改哪裡
  async function checkKey(token) {
    let r;
    try {
      r = await fetch(`https://api.github.com/repos/${REPO}/contents/index.html`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json" },
        body: JSON.stringify({ message: "金鑰檢查", content: "", sha: "0000000000000000000000000000000000000000" })
      });
    } catch (err) { throw new Error("連不上 GitHub，檢查一下網路再試一次。"); }
    if (r.status === 409 || r.status === 422) return;
    if (r.status === 401) throw new Error("GitHub 說這把金鑰無效：可能沒複製完整，或已經過期／被重新產生。回 GitHub 重新產生一把再貼。");
    if (r.status === 404) throw new Error("這把金鑰看不到 craig-daily：回 GitHub 打開這把金鑰 → Repository access 選 Only select repositories → 勾 craig-daily → Update。");
    if (r.status === 403) throw new Error("這把金鑰沒有寫入權限：回 GitHub 打開這把金鑰 → Repository permissions → Contents 改成 Read and write → Update。");
    throw new Error(`GitHub 回應 ${r.status}，稍等一下再試。`);
  }
  keyDlg.querySelector("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const status = $("#kd-status");
    // 複製時常夾帶空白、換行、零寬字元或全形字，先清掉；金鑰本身只會有英數和底線
    const raw = keyDlg.querySelector("[name=token]").value.normalize("NFKC");
    const token = (raw.match(/(github_pat_|gh[pousr]_)[A-Za-z0-9_]+/) || [""])[0];
    if (!raw.trim()) { status.textContent = "先貼上金鑰。"; return; }
    if (!token) { status.textContent = "這不是金鑰：要貼 github_pat_ 開頭的那一長串（按 Generate token 後畫面上顯示的），不是金鑰的名稱。"; return; }
    if (token.length < 40) { status.textContent = "金鑰好像沒複製完整（太短了），用 GitHub 上的複製鈕再複製一次。"; return; }
    status.textContent = "確認中…";
    try {
      await checkKey(token);
      try { localStorage.setItem("cd-gh-token", token); } catch (err) { throw new Error("這個瀏覽器不允許儲存資料，換一般視窗（不要無痕）再試。"); }
      // 存進瀏覽器的密碼管理（Chrome 會跳出儲存提示），之後被清掉或換裝置都能自動取回
      if (window.PasswordCredential) {
        try { await navigator.credentials.store(new PasswordCredential({ id: "craig-daily", password: token, name: "Craig 的日常・便利貼金鑰" })); } catch (err) {}
      }
      status.textContent = "成功了！";
      setTimeout(() => { keyDlg.close(); renderStickies(); keyChanged(); }, 600);
    } catch (err) { status.textContent = err.message; }
  });
  // 金鑰變動時通知行事曆（calendar.js）重新解鎖／上鎖
  const keyChanged = () => document.dispatchEvent(new Event("cd-key"));
  $("#kd-forget").addEventListener("click", () => {
    try { ["cd-gh-token", "cd-cal-dk", "cd-cal-file"].forEach((k) => localStorage.removeItem(k)); } catch (e) {}
    keyDlg.close(); renderStickies(); keyChanged();
  });
  $("#kd-cancel").addEventListener("click", () => keyDlg.close());

  /* ---------- 晨報 ---------- */
  function linkify(item) {
    const src = item.srcLabel ? (item.link ? ext(item.link, esc(item.srcLabel), "src") : `<span>${esc(item.srcLabel)}</span>`) : "";
    return esc(item.text).replace("{src}", src);
  }
  function list(title, items) {
    if (!items || !items.length) return "";
    return `<div class="brief-list"><h3>${esc(title)}</h3><ol>${items.map((it) =>
      `<li><div><b>${esc(it.title)}</b></div><p>${linkify(it)}</p></li>`).join("")}</ol></div>`;
  }
  function terrain(values) {
    const W = 840, H = 170, top = 18, base = 150;
    const v = values && values.length > 1 ? values : [0.2, 0.2];
    const pts = v.map((y, i) => [(i / (v.length - 1)) * W, base - y * (base - top)]);
    // 平滑曲線（Catmull-Rom 轉貝茲）
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
    }
    const yAt = (x) => { const f = (x / W) * (v.length - 1), i = Math.floor(f), t = f - i; const a = v[i], b = v[Math.min(i + 1, v.length - 1)]; return base - (a + (b - a) * t) * (base - top); };
    const dots = [140, 420, 700].map((x) => `<i class="focal" style="left:${(x / W * 100).toFixed(2)}%;top:${((yAt(x) - 12) / H * 100).toFixed(2)}%"></i>`).join("");
    const stops = pal.map((c, i) => `<stop offset="${(i / (pal.length - 1) * 100).toFixed(0)}%" stop-color="${c}"/>`).join("");
    // 拉伸到容器寬度、高度固定，線寬不跟著變形；焦點用 HTML 疊上去才不會變橢圓
    return `<div class="terrain" role="img" aria-label="今天的負荷地形"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="terrain-grad" gradientUnits="userSpaceOnUse" x1="0" x2="${W}" y1="0" y2="0">${stops}</linearGradient></defs><path d="${d}" vector-effect="non-scaling-stroke"/></svg>${dots}</div>`;
  }
  function renderBrief() {
    const b = CD.brief;
    if (!b) { $("#brief-body").innerHTML = `<p class="empty">還沒有晨報。</p>`; return; }
    $("#brief-meta").innerHTML = b.date === todayISO
      ? `<span class="fresh live">今天${b.updated ? ` ${esc(tidy(b.updated))} ` : "的晨報已"}更新</span>・每天 08:30 自動更新`
      : `<span class="fresh stale">今天的晨報產生中，先顯示 ${esc(b.date.slice(5).replace("-", "/"))} 的</span>・好了會自動換上`;
    const d = new Date(b.date + "T00:00:00");
    const tmr = new Date(d); tmr.setDate(d.getDate() + 1);
    const ev = (CD.lab || []).filter((e) => e.date === b.date || e.date === iso(tmr))
      .sort((x, y) => (x.date + (x.time || "99")).localeCompare(y.date + (y.time || "99")));
    const lab = list("實驗室行事曆・今明兩天", ev.map((e) => ({
      title: e.title,
      text: `${e.date === b.date ? "今天" : "明天"}${e.time ? " " + e.time : ""}・{src}`,
      srcLabel: { discord: "Discord", gmail: "Gmail", manual: "手動記錄", web: "網路" }[e.source] || e.source || "行事曆",
      link: e.link || ""
    })));
    const needs = list("需要你處理", b.needs), resolved = list("已經解決", b.resolved);
    $("#brief-body").innerHTML = `
      <p class="day-date">${d.getFullYear()} 年 ${fmtDay(b.date)}</p>
      <p class="headline">${esc(b.headline)}</p>
      ${terrain(b.terrain)}
      <div class="acts">${(b.acts || []).map((a) => `<div class="act"><b>${esc(a.time)}</b><p>${esc(a.text)}</p></div>`).join("")}</div>
      ${needs || resolved ? needs + resolved : `<div class="brief-list"><p>今天早上沒有需要你處理的事。</p></div>`}
      ${(b.sections || []).map((s) => list(s.title, s.items)).join("")}
      ${lab}`;
  }

  /* ---------- 每日市場洞察：依主題 / 依平台 ---------- */
  let marketMode = store.get("cd-market-mode", "topic");
  let marketTab = "all";
  function marketCard(m) {
    const items = CD.market || [], read = store.get("cd-market-read", {});
    const i = items.indexOf(m), isRead = read[m.link];
    const zh = m.titleZh && m.titleZh !== m.title && !/[\u4e00-\u9fff]/.test(m.title); // 中文原標題就不重複顯示
    return `
      <article class="card ${isRead ? "read" : ""}">
        <div class="meta">${badge(m.source)}<span>${esc(m.date)}</span>${m.date === todayISO ? `<span class="tag new">今天</span>` : ""}</div>
        <h3>${ext(m.link, esc(zh ? m.titleZh : m.title))}</h3>
        ${zh ? `<p class="orig">${esc(m.title)}</p>` : ""}
        ${m.takeaway ? `<p class="insight">${esc(m.takeaway)}</p>` : m.excerpt ? `<p class="excerpt">${esc(m.excerpt)}</p>` : ""}
        <div class="card-foot"><button class="btn ${isRead ? "on" : ""}" data-read="${i}">${isRead ? "已讀 ✓" : "標記已讀"}</button></div>
      </article>`;
  }
  function renderMarket() {
    const s = CD.marketSummary, items = CD.market || [], groups = CD.marketGroups || [];
    const sources = [...new Set(items.map((m) => m.source))];
    const groupName = Object.fromEntries(groups.map((g) => [g.id, g.name]));
    const mu = String(CD.marketUpdated || "");
    $("#market-meta").innerHTML = mu.slice(0, 10) === todayISO
      ? `<span class="fresh live">今天 ${esc(tidy(mu.slice(11)))} 更新</span>・每天 08:30、12:00、18:00 抓新文章`
      : `<span class="fresh stale">今天的文章抓取中，先顯示 ${esc(mu.slice(5, 10).replace("-", "/") || "上一次")} 的</span>・好了會自動換上`;
    $("#market-summary").innerHTML = s && s.text ? `
      <div><p class="label">今日總覽</p><p>${esc(s.text)}</p></div>
      <div class="watch"><p class="label">值得追的問題</p>${(s.watch || []).map((w) => `<span class="tag alt">${esc(w)}</span>`).join("")}</div>` : `
      <div><p class="label">今日來源</p><p>從 ${sources.length} 個台灣與國外財經、商業、科技平台抓今天的新文章。可以依主題看，也可以切到「依平台」逐站瀏覽。</p></div>`;
    document.querySelectorAll(".seg button").forEach((b) => b.classList.toggle("on", b.dataset.mode === marketMode));

    const tabs = marketMode === "topic"
      ? [{ id: "all", name: "全部", n: items.length }, ...groups.map((g) => ({ id: g.id, name: g.name, n: items.filter((m) => m.group === g.id).length }))]
      : [{ id: "all", name: "全部平台", n: items.length }, ...sources.map((x) => ({ id: x, name: x, n: items.filter((m) => m.source === x).length }))];
    if (!tabs.some((t) => t.id === marketTab)) marketTab = "all";
    $("#market-tabs").innerHTML = tabs.map((t) => `<button class="btn ${t.id === marketTab ? "on" : ""}" role="tab" aria-selected="${t.id === marketTab}" data-tab="${esc(t.id)}">${esc(t.name)}<span class="n">${t.n}</span></button>`).join("");

    const box = $("#market-list");
    if (marketMode === "platform" && marketTab === "all") {
      // 依平台：每個平台一段，左邊平台名稱、右邊文章
      box.innerHTML = sources.map((src) => {
        const list = items.filter((m) => m.source === src);
        return `<div class="platform-block">
          <div class="platform-name"><b>${badge(src)}</b><span>${esc(groupName[list[0].group] || "")}・${list.length} 篇</span></div>
          <div class="platform-cards">${list.map(marketCard).join("")}</div>
        </div>`;
      }).join("") || `<p class="empty">今天沒有抓到文章。</p>`;
      return;
    }
    const shown = items.filter((m) => marketTab === "all" || (marketMode === "topic" ? m.group === marketTab : m.source === marketTab));
    box.innerHTML = shown.length ? shown.map(marketCard).join("") : `<p class="empty">這裡今天沒有新文章。</p>`;
  }
  document.querySelector(".seg").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mode]"); if (!b || b.dataset.mode === marketMode) return;
    marketMode = b.dataset.mode; marketTab = "all"; store.set("cd-market-mode", marketMode); renderMarket(); burstFrom(e);
  });
  $("#market-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { marketTab = b.dataset.tab; renderMarket(); } });
  $("#market-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-read]"); if (!b) return;
    const m = CD.market[+b.dataset.read], read = store.get("cd-market-read", {});
    read[m.link] = !read[m.link]; store.set("cd-market-read", read); renderMarket();
  });

  /* ---------- 論文：依學期排的時間軸 ---------- */
  let paperFilter = "全部";
  function renderPapers() {
    const all = CD.papers || [], sems = CD.semesters || ["碩一上", "碩一下", "碩二上", "碩二下"];
    $("#papers-meta").textContent = `${all.length} 篇・同步自 Notion 論文資料庫 ${CD.papersSynced || ""}`;
    const fields = ["全部", ...new Set(all.flatMap((p) => p.fields || []))];
    $("#papers-filters").innerHTML = fields.length > 2 ? fields.map((f) => `<button class="btn ${f === paperFilter ? "on" : ""}" data-pf="${esc(f)}">${esc(f)}</button>`).join("") : "";
    const shown = all.filter((p) => paperFilter === "全部" || (p.fields || []).includes(paperFilter));
    const card = (p) => `
      <article class="card paper-card">
        <div class="meta">${p.status ? `<span class="tag alt">${esc(p.status)}</span>` : ""}${p.type ? `<span>${esc(p.type)}</span>` : ""}${p.year ? `<span>${esc(p.year)}</span>` : ""}${p.venue ? `<span>${esc(p.venue)}</span>` : ""}${p.rating ? `<span class="rating">${esc(p.rating)}</span>` : ""}</div>
        <h3>${p.link ? ext(p.link, esc(p.title)) : esc(p.title)}</h3>
        ${p.authors ? `<p>${esc(p.authors)}</p>` : ""}
        ${p.takeaway ? `<p class="takeaway">${esc(p.takeaway)}</p>` : ""}
        ${(p.highlights || []).length ? `<ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
        <div class="card-foot">${(p.fields || []).map((t) => `<span class="tag hot">${esc(t)}</span>`).join("")}${p.course ? `<span class="tag">${esc(p.course)}</span>` : ""}</div>
      </article>`;
    const nowSem = sems.find((s) => all.some((p) => p.semester === s)) && [...sems].reverse().find((s) => all.some((p) => p.semester === s));
    $("#papers-list").innerHTML = sems.map((s, i) => {
      const list = shown.filter((p) => p.semester === s);
      return `
      <div class="term reveal ${s === nowSem ? "now" : ""}">
        <div class="term-label"><b>${esc(s)}</b><span>${["第一學年・上", "第一學年・下", "第二學年・上", "第二學年・下"][i] || ""}・${list.length} 篇</span></div>
        ${list.length ? `<div class="term-list">${list.map(card).join("")}</div>` : `<p class="term-empty">這學期還沒有論文。在 Notion 新增一筆、選好學期並勾選「公開到網站」。</p>`}
      </div>`;
    }).join("") + (shown.some((p) => !sems.includes(p.semester)) ? `<div class="term"><div class="term-label"><b>未分學期</b></div><div class="term-list">${shown.filter((p) => !sems.includes(p.semester)).map(card).join("")}</div></div>` : "");
  }
  $("#papers-filters").addEventListener("click", (e) => { const b = e.target.closest("[data-pf]"); if (b) { paperFilter = b.dataset.pf; renderPapers(); } });

  /* ---------- 筆記 ---------- */
  const notes = CD.notes || [];
  let noteFilter = "全部";
  function renderNotes() {
    if (!notes.length) { $("#notes-list").innerHTML = `<p class="empty">還沒有筆記。執行 <code>node sync.js</code> 從 FinTech Lab 同步。</p>`; return; }
    const types = ["全部", ...new Set(notes.map((n) => n.type).filter(Boolean))];
    $("#notes-meta").textContent = `${notes.length} 則・同步自 Notion ${tidy(CD.notesSynced)}`;
    $("#notes-filters").innerHTML = types.map((t) => `<button class="btn ${t === noteFilter ? "on" : ""}" data-f="${esc(t)}">${esc(t)}</button>`).join("");
    const shown = notes.filter((n) => noteFilter === "全部" || n.type === noteFilter)
      .sort((a, b) => (b.pinned - a.pinned) || String(b.updated || b.created).localeCompare(String(a.updated || a.created)));
    $("#notes-list").innerHTML = shown.map((n) => `
      <article class="card">
        <div class="meta"><span>${esc(n.icon || "📝")}</span>${n.type ? `<span class="tag">${esc(n.type)}</span>` : ""}${n.status ? `<span>${esc(n.status)}</span>` : ""}</div>
        <h3>${esc(n.title || "（未命名）")}</h3>
        ${n.summary ? `<p>${esc(n.summary)}</p>` : ""}
        <div class="card-foot">${(n.tags || []).slice(0, 4).map((t) => `<span class="tag alt">${esc(t)}</span>`).join("")}</div>
      </article>`).join("");
  }
  $("#notes-filters").addEventListener("click", (e) => { const b = e.target.closest("[data-f]"); if (b) { noteFilter = b.dataset.f; renderNotes(); } });

  /* ---------- 補助・獎學金（手動更新） ---------- */
  let fundFilter = "全部";
  const STATES = ["想申請", "已申請", "不適合"];
  // 有填 deadline 的補助會顯示倒數，也會自動出現在私人行事曆
  function deadlineTag(d) {
    const left = Math.round((Date.parse(d + "T00:00:00Z") - Date.parse(todayISO + "T00:00:00Z")) / 864e5);
    const text = left < 0 ? "已截止" : left === 0 ? "今天截止" : `還有 ${left} 天`;
    return `<p class="deadline ${left >= 0 && left <= 14 ? "soon" : ""} ${left < 0 ? "past" : ""}">⏰ 截止 ${esc(d.slice(5).replace("-", "/"))}・${text}</p>`;
  }
  function renderFunding() {
    const items = CD.funding || [], mine = store.get("cd-funding", {});
    const cats = ["全部", ...new Set(items.map((f) => f.cat)), "我的清單"];
    $("#funding-meta").textContent = `手動整理・最近更新 ${CD.fundingUpdated || ""}・申請前請看官網公告`;
    $("#funding-filters").innerHTML = cats.map((c) => `<button class="btn ${c === fundFilter ? "on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
    const shown = items.filter((f) => fundFilter === "全部" || f.cat === fundFilter || (fundFilter === "我的清單" && mine[f.name] && mine[f.name] !== "不適合"));
    $("#funding-list").innerHTML = shown.length ? shown.map((f) => `
      <article class="card">
        <div class="meta"><span class="tag hot">${esc(f.cat)}</span><span>${esc(f.org)}</span></div>
        <h3>${ext(f.link, esc(f.name))}</h3>
        ${f.deadline ? deadlineTag(f.deadline) : ""}
        <p><b>對象</b>　${esc(f.who)}</p>
        <p>${esc(f.what)}</p>
        ${f.verify ? `<p class="insight">內容來自二手整理，申請前請查官方原文</p>` : ""}
        <div class="card-foot">${STATES.map((s) => `<button class="btn ${mine[f.name] === s ? "on" : ""}" data-n="${esc(f.name)}" data-s="${s}">${s}</button>`).join("")}</div>
      </article>`).join("") : `<p class="empty">清單是空的——在卡片上按「想申請」或「已申請」就會出現在這裡。</p>`;

    const kw = CD.oppKeywords;
    const opps = (CD.lab || []).filter((e) => kw && kw.test(e.title)).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
    $("#opps-head").hidden = !opps.length;
    $("#opps-list").innerHTML = opps.map((e) => `
      <article class="card">
        <div class="meta"><span>${esc(e.date)}</span><span class="tag alt">${esc(e.source || "")}</span></div>
        <h3>${e.link ? ext(e.link, esc(e.title)) : esc(e.title)}</h3>
      </article>`).join("");
  }
  $("#funding-filters").addEventListener("click", (e) => { const b = e.target.closest("[data-c]"); if (b) { fundFilter = b.dataset.c; renderFunding(); } });
  $("#funding-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-n]"); if (!b) return;
    const mine = store.get("cd-funding", {});
    mine[b.dataset.n] = mine[b.dataset.n] === b.dataset.s ? "" : b.dataset.s;
    store.set("cd-funding", mine); renderFunding(); burstFrom(e);
  });

  /* ---------- 業師・職涯・學程（以 OSAAS 為主，每週手動更新；學程與業師共用狀態與「我的清單」） ---------- */
  let mentorFilter = "報名中";
  const M_STATES = ["想參加", "已報名", "不適合"];
  // 依今天日期算狀態：報名中 / 即將開放 / 待公布 / 已截止
  function mentorStatus(m) {
    if (m.regStart && todayISO < m.regStart) return "soon";
    if (m.regEnd && todayISO > m.regEnd) return "closed";
    if (m.status === "tbd") return "tbd";
    return "open";
  }
  const M_LABEL = { open: "報名中", soon: "即將開放", tbd: "待公布", closed: "已截止" };
  const M_ORDER = { open: 0, soon: 1, tbd: 2, closed: 3 };
  function renderMentors() {
    const mine = store.get("cd-mentors", {});
    const items = (CD.mentors || []).map((m) => ({ ...m, st: mentorStatus(m) }))
      .sort((a, b) => M_ORDER[a.st] - M_ORDER[b.st] || (a.regEnd || "9999").localeCompare(b.regEnd || "9999") || b.fintech - a.fintech);
    const tabs = ["報名中", "全部", "金融科技相關", ...["商學院", "職涯中心", "校內其他", "校外"].filter((c) => items.some((m) => m.cat === c)), "我的清單"];
    const openN = items.filter((m) => m.st === "open").length;
    $("#mentors-meta").textContent = `以政大商學院 OSAAS 為主・每週手動更新・最近更新 ${CD.mentorsUpdated || ""}・目前 ${openN} 項可報名`;
    $("#mentors-filters").innerHTML = tabs.map((c) => `<button class="btn ${c === mentorFilter ? "on" : ""}" data-m="${esc(c)}">${esc(c)}</button>`).join("");
    const shown = items.filter((m) => mentorFilter === "全部"
      || (mentorFilter === "報名中" && m.st === "open")
      || (mentorFilter === "金融科技相關" && m.fintech >= 3)
      || (mentorFilter === "我的清單" && mine[m.id] && mine[m.id] !== "不適合")
      || m.cat === mentorFilter);
    $("#mentors-list").innerHTML = shown.length ? shown.map((m) => `
      <article class="card mentor ${m.st === "closed" ? "is-closed" : ""}">
        <div class="meta"><span class="tag m-${m.st}">${M_LABEL[m.st]}</span><span class="tag alt">${esc(m.cat)}</span><span>${esc(m.org)}</span></div>
        <h3>${ext(m.link, esc(m.name))}</h3>
        ${m.regEnd && m.st !== "closed" && m.st !== "tbd" ? deadlineTag(m.regEnd) : ""}
        <p class="m-when">${esc(m.when || "")}</p>
        <p>${esc(m.what)}</p>
        ${m.who ? `<p><b>可以找</b>　${esc(m.who)}</p>` : ""}
        <p class="m-facts"><span>碩士生：<b>${esc(m.grad)}</b></span><span>金融科技 <b class="m-fit" aria-label="關聯度 ${m.fintech}／3">${"●".repeat(m.fintech)}${"○".repeat(3 - m.fintech)}</b></span></p>
        ${m.contact ? `<p class="m-contact">☎ ${esc(m.contact)}</p>` : ""}
        ${m.verify ? `<p class="insight">內容來自二手整理，報名前請查官方原文</p>` : ""}
        <div class="card-foot">${M_STATES.map((s) => `<button class="btn ${mine[m.id] === s ? "on" : ""}" data-mid="${esc(m.id)}" data-s="${s}">${s}</button>`).join("")}</div>
      </article>`).join("") : `<p class="empty">${mentorFilter === "我的清單" ? "清單是空的——在卡片上按「想參加」或「已報名」就會出現在這裡。" : "目前沒有符合的項目。"}</p>`;

    const progs = (CD.programs || []).map((p) => ({ ...p, st: mentorStatus(p) }))
      .sort((a, b) => M_ORDER[a.st] - M_ORDER[b.st] || b.fit - a.fit);
    $("#programs-head").hidden = !progs.length;
    $("#programs-meta").innerHTML = progs.length ? `只列科智所（商學院碩士班）符合資格的・完整清單見 ${ext(CD.programsSource || "#", "商學院特色學分學程總表")}` : "";
    $("#programs-list").innerHTML = progs.map((p) => `
      <article class="card mentor program ${p.st === "closed" ? "is-closed" : ""}">
        <div class="meta"><span class="tag m-${p.st}">${M_LABEL[p.st]}</span><span class="tag alt">${esc(p.school)}</span><span>${esc(p.org)}</span></div>
        <h3>${ext(p.link, esc(p.name))}</h3>
        ${p.regEnd && p.st !== "closed" && p.st !== "tbd" ? deadlineTag(p.regEnd) : ""}
        <p class="m-when">${esc(p.when || "")}</p>
        <p>${esc(p.what)}</p>
        ${p.perks ? `<p class="perk">🎁 ${esc(p.perks)}</p>` : ""}
        <p class="m-facts"><span>學分：<b>${esc(p.credits)}</b></span><span>資格：<b>${esc(p.grad)}</b></span><span>契合度 <b class="m-fit" aria-label="契合度 ${p.fit}／3">${"●".repeat(p.fit)}${"○".repeat(3 - p.fit)}</b></span></p>
        ${p.contact ? `<p class="m-contact">☎ ${esc(p.contact)}</p>` : ""}
        ${p.verify ? `<p class="insight">內容來自舊資料，申請前請查官方原文</p>` : ""}
        <div class="card-foot">${M_STATES.map((s) => `<button class="btn ${mine[p.id] === s ? "on" : ""}" data-mid="${esc(p.id)}" data-s="${s}">${s}</button>`).join("")}</div>
      </article>`).join("");
    const line = (title, list) => list && list.length ? `<p><b>${title}</b>${list.map((x) => ext(x.link, `${esc(x.name)}<small>${esc(x.org)}</small>`)).join("")}</p>` : "";
    $("#programs-other").innerHTML = line("只收學士班，不符合", CD.programsIneligible) + line("資格還沒查", CD.programsUnchecked);

    const ftrc = CD.ftrcNews || [], ftrcUrl = "https://www.ftrc.nccu.edu.tw/";
    $("#ftrc-head").hidden = !ftrc.length;
    $("#ftrc-meta").innerHTML = ftrc.length ? `每天自動更新・最近更新 ${esc(CD.ftrcUpdated || "")}・完整公告見 ${ext(ftrcUrl + "news", "中心網站")}` : "";
    $("#ftrc-list").innerHTML = ftrc.map((n) => `<a class="osaas-item" href="${esc(n.link)}" target="_blank" rel="noopener">
        <span class="tag ${n.cat === "學生專區" ? "hot" : "alt"}">${esc(n.cat)}</span>
        <span class="osaas-title">${esc(n.title)}</span>
        <span class="osaas-end">${esc(n.date.replace(/-/g, "/"))}</span>
      </a>`).join("");
    $("#ftrc-links").innerHTML = `<p><b>常用頁面</b>${[["fintech/display/1", "金融科技專長學程"], ["training", "在職教育訓練"], ["powerhouse", "實驗室"], ["event", "活動實錄"]].map(([p, t]) => ext(ftrcUrl + p, t)).join("")}</p>`;

    const news = (CD.osaasNews || []).filter((n) => !n.end || n.end >= todayISO).sort((a, b) => (a.end || "9999").localeCompare(b.end || "9999"));
    $("#osaas-head").hidden = !news.length;
    $("#osaas-list").innerHTML = news.map((n) => {
      const left = n.end ? Math.round((Date.parse(n.end + "T00:00:00Z") - Date.parse(todayISO + "T00:00:00Z")) / 864e5) : null;
      return `<a class="osaas-item" href="${esc(n.link)}" target="_blank" rel="noopener">
        <span class="tag ${n.kind === "說明會" ? "alt" : "hot"}">${esc(n.kind)}</span>
        <span class="osaas-title">${esc(n.title)}</span>
        <span class="osaas-end ${left !== null && left <= 7 ? "soon" : ""}">${n.end ? `${esc(n.end.slice(5).replace("-", "/"))}${left === 0 ? "・今天" : `・${left} 天`}` : ""}</span>
      </a>`;
    }).join("");
  }
  $("#mentors-filters").addEventListener("click", (e) => { const b = e.target.closest("[data-m]"); if (b) { mentorFilter = b.dataset.m; renderMentors(); } });
  $("#programs-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mid]"); if (!b) return;
    const mine = store.get("cd-mentors", {});
    mine[b.dataset.mid] = mine[b.dataset.mid] === b.dataset.s ? "" : b.dataset.s;
    store.set("cd-mentors", mine); renderMentors(); burstFrom(e);
  });
  $("#mentors-list").addEventListener("click", (e) => {
    const b = e.target.closest("[data-mid]"); if (!b) return;
    const mine = store.get("cd-mentors", {});
    mine[b.dataset.mid] = mine[b.dataset.mid] === b.dataset.s ? "" : b.dataset.s;
    store.set("cd-mentors", mine); renderMentors(); burstFrom(e);
  });

  /* ---------- AI 百科全書（整理自 104〈AI 工具大全〉） ---------- */
  let aiCat = "all", aiQuery = "";
  const favicon = (url) => { try { return `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=64`; } catch (e) { return ""; } };
  function renderAI() {
    const cats = CD.aiTools || [], src = CD.aiToolsSource || {};
    const total = cats.reduce((n, c) => n + c.tools.length, 0);
    $("#ai-meta").innerHTML = `${cats.length} 類・${total} 個工具・整理自 ${ext(src.url || "#", esc(src.title || "來源"))}`;
    $("#ai-tabs").innerHTML = [{ id: "all", icon: "✦", name: "全部", tools: { length: total } }, ...cats]
      .map((c) => `<button class="btn ${c.id === aiCat ? "on" : ""}" role="tab" aria-selected="${c.id === aiCat}" data-ai="${c.id}">${c.icon} ${esc(c.name)}<span class="n">${c.tools.length}</span></button>`).join("");
    const q = aiQuery.trim().toLowerCase();
    const match = (t, c) => !q || [t.name, t.desc, c.name].join(" ").toLowerCase().includes(q);
    const card = (t) => `
      <a class="tool" href="${esc(t.url)}" target="_blank" rel="noopener">
        <img src="${esc(favicon(t.url))}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.visibility='hidden'">
        <span class="tool-body"><b>${esc(t.name)}</b><span>${esc(t.desc)}</span>${t.free ? `<em>${esc(t.free)}</em>` : ""}</span>
        <span class="tool-go" aria-hidden="true">↗</span>
      </a>`;
    const groups = cats.filter((c) => aiCat === "all" || c.id === aiCat)
      .map((c) => ({ ...c, hits: c.tools.filter((t) => match(t, c)) })).filter((c) => c.hits.length);
    $("#ai-list").innerHTML = groups.length ? groups.map((c) => `
      <div class="ai-group">
        <h3><span>${c.icon}</span>${esc(c.name)}<small>${c.hits.length}</small></h3>
        <div class="tool-grid">${c.hits.map(card).join("")}</div>
      </div>`).join("") : `<p class="empty">找不到「${esc(aiQuery)}」相關的工具。</p>`;
  }
  $("#ai-tabs").addEventListener("click", (e) => { const b = e.target.closest("[data-ai]"); if (b) { aiCat = b.dataset.ai; renderAI(); } });
  $("#ai-search").addEventListener("input", (e) => { aiQuery = e.target.value; if (aiQuery) aiCat = "all"; renderAI(); });

  /* ---------- 頁尾 ---------- */
  $("#footer-links").innerHTML = (P.links || []).map((l) => ext(l.url, esc(l.label))).join("　·　");
  $("#credits").innerHTML = "動漫主視覺外連自各作品官方網站，版權屬原作者與製作委員會：" + themes.map((t) => ext(t.sourceUrl, esc(t.name))).join("、");

  /* ---------- 導覽列高亮 ---------- */
  const links = [...document.querySelectorAll(".nav a")];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)); });
  }, { rootMargin: "-40% 0px -55% 0px" });
  ["stickies", "calendar", "brief", "market", "papers", "stats", "notes", "funding", "mentors", "ai"].forEach((id) => io.observe(document.getElementById(id)));

  /* ---------- 每日區塊保持最新：每 5 分鐘、切回這個分頁時檢查有沒有新的晨報與市場文章 ---------- */
  const loadData = (name) => new Promise((done) => {
    const tag = document.createElement("script");
    tag.src = `data/${name}.js?t=${Date.now()}`;
    tag.onload = tag.onerror = () => { tag.remove(); done(); };
    document.head.appendChild(tag);
  });
  let lastCheck = Date.now();
  async function refreshDaily() {
    // 過了午夜就整頁換成新的一天（有編輯視窗開著時先不打擾）
    if (iso(new Date()) !== todayISO) { if (!document.querySelector("dialog[open]")) location.reload(); return; }
    if (Date.now() - lastCheck < 60 * 1000) return;
    lastCheck = Date.now();
    const stamp = () => `${(CD.brief || {}).date}|${(CD.brief || {}).updated}|${CD.marketUpdated}`;
    const before = stamp();
    await Promise.all(["brief", "market"].map(loadData));
    if (stamp() === before) return;
    renderBento(); renderBrief(); renderMarket();
    toast("已換上最新的晨報與市場洞察");
  }
  function toast(text) {
    const t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.textContent = text;
    document.body.appendChild(t);
    setTimeout(() => t.classList.add("out"), 4000);
    setTimeout(() => t.remove(), 4600);
  }
  setInterval(refreshDaily, 5 * 60 * 1000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) refreshDaily(); });

  // 給 calendar.js 用的共用工具
  window.CDKit = { $, esc, store, ghToken, openKeyDialog, burstAt: (...a) => burstAt(...a), WEEK };

  renderBento(); renderStickies(); renderBrief(); renderMarket(); renderPapers(); renderNotes(); renderFunding(); renderMentors(); renderAI();

  /* ---------- mo.js：點擊爆破、主視覺換圖爆破、Hero 幾何動畫（mojs.io 風格） ---------- */
  const fx = $("#fx");
  let burst = null;
  if (mojs) {
    burst = new mojs.Burst({
      parent: fx, left: 0, top: 0, radius: { 0: 90 }, count: 12, degree: 360,
      children: { shape: ["circle", "polygon", "rect", "cross"], points: 5, fill: pal, stroke: pal, strokeWidth: { 2: 0 },
        radius: { 9: 0 }, rotate: { 0: 180 }, duration: 750, delay: "stagger(0, 18)", easing: "quad.out" }
    });
    const ring = new mojs.Shape({ parent: fx, left: 0, top: 0, shape: "circle", fill: "none", stroke: pal[1], strokeWidth: { 8: 0 }, radius: { 0: 60 }, duration: 600, easing: "cubic.out" });
    window.__fx = (x, y) => { burst.tune({ x, y }).replay(); ring.tune({ x, y }).replay(); };
  }
  function burstAt(el, fx0 = 0.5, fy0 = 0.5) {
    if (!window.__fx) return;
    // #fx 圖層在 #app 外面、不受超大螢幕 zoom 影響；getBoundingClientRect 已經是畫面座標
    const r = el.getBoundingClientRect();
    window.__fx(r.left + r.width * fx0, r.top + r.height * fy0);
  }
  function burstFrom(e) { if (window.__fx && e.clientX) window.__fx(e.clientX, e.clientY); }
  document.addEventListener("click", (e) => { if (!e.target.closest("[data-read], .seg, [data-n]")) burstFrom(e); });

  if (mojs) {
    // Hero 背景的漂浮幾何（圓、星、鋸齒、十字），位置用百分比，跟著版面縮放
    const parent = $("#hero-shapes");
    const defs = [
      { shape: "circle", left: "2%", top: "6%", radius: 28, stroke: pal[0], strokeWidth: 3, fill: "none", scale: { 1: 1.35 } },
      { shape: "polygon", points: 3, left: "46%", top: "10%", radius: 16, fill: pal[1], rotate: { 0: 360 }, duration: 6000 },
      { shape: "zigzag", points: 10, left: "52%", top: "86%", radius: 46, stroke: pal[2], strokeWidth: 3, fill: "none", x: { 0: 30 } },
      { shape: "cross", left: "92%", top: "8%", radius: 12, stroke: pal[3], strokeWidth: 4, rotate: { 0: 180 } },
      { shape: "rect", left: "46%", top: "97%", radius: 10, fill: pal[3], rotate: { 0: 90 }, y: { 0: -20 } },
      { shape: "circle", left: "96%", top: "70%", radius: 7, fill: pal[0], scale: { 1: 1.8 } },
      { shape: "polygon", points: 5, left: "3%", top: "86%", radius: 14, fill: "none", stroke: pal[1], strokeWidth: 3, rotate: { 0: -360 }, duration: 7000 },
      { shape: "zigzag", points: 6, left: "28%", top: "4%", radius: 26, stroke: pal[0], strokeWidth: 3, fill: "none", y: { 0: 14 } }
    ];
    defs.forEach((d, i) => new mojs.Shape({ parent, isShowStart: true, duration: 3200 + i * 300, repeat: 999, isYoyo: true, easing: "sin.inOut", opacity: .85, ...d }).play());
  }

  /* ---------- 動漫鼠標：每部一種形狀 + 拖尾粒子（觸控裝置不啟用） ---------- */
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (finePointer) {
    const [a, b, c, d] = pal;
    const shapes = {
      // 芙莉蓮：花田魔法的小花
      frieren: (s) => `<g transform="translate(16 16) scale(${s})">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-7" rx="4.6" ry="7" fill="${a}" stroke="#fff" stroke-width="1" transform="rotate(${r})"/>`).join("")}<circle r="3.6" fill="${b}" stroke="#fff" stroke-width="1"/></g>`,
      // RE:0：冰晶雪花
      rezero: (s) => `<g transform="translate(16 16) scale(${s})" stroke-linecap="round">${[0, 60, 120].map((r) => `<g transform="rotate(${r})"><line y1="-12" y2="12" stroke="#fff" stroke-width="4.5"/><line y1="-12" y2="12" stroke="${a}" stroke-width="2.4"/><path d="M-4 -9 L0 -5 L4 -9 M-4 9 L0 5 L4 9" fill="none" stroke="${d}" stroke-width="2"/></g>`).join("")}<circle r="2.6" fill="${c}"/></g>`,
      // 我推：星星眼
      oshinoko: (s) => `<g transform="translate(16 16) scale(${s})"><path d="M0 -13 L3.8 -4.2 L13 -4 L5.8 2 L8.2 11.6 L0 6.2 L-8.2 11.6 L-5.8 2 L-13 -4 L-3.8 -4.2 Z" fill="${a}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M0 -5 L1.6 -1.6 L5 -1.5 L2.3 .8 L3.2 4.6 L0 2.5 L-3.2 4.6 L-2.3 .8 L-5 -1.5 L-1.6 -1.6 Z" fill="${b}"/></g>`,
      // 敗北女角：夏天的太陽
      makeine: (s) => `<g transform="translate(16 16) scale(${s})" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((r) => `<line y1="-9.5" y2="-13.5" stroke="${c}" stroke-width="2.6" transform="rotate(${r})"/>`).join("")}<circle r="7" fill="${a}" stroke="#fff" stroke-width="1.6"/><circle cx="-2.2" cy="-2.2" r="2" fill="#fff" opacity=".7"/></g>`
    };
    const draw = shapes[theme.id] || shapes.frieren;
    const url = (s) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${draw(s)}</svg>`)}") 16 16`;
    const css = document.createElement("style");
    css.textContent = `html, body { cursor: ${url(0.85)}, auto; }
      a, button, [role="tab"], .gallery figure, .kv-dots button { cursor: ${url(1.15)}, pointer; }
      input, textarea { cursor: text; }`;
    document.head.appendChild(css);

    // 拖尾：花瓣往下飄、冰晶閃爍、星星、陽光碎片；用固定數量的 mo.js 圖形輪流重播
    if (mojs) {
      const trailDef = {
        frieren: { shape: "circle", radius: { 4: 0 }, fall: 28 },
        rezero: { shape: "cross", radius: { 5: 0 }, rotate: { 0: 90 }, strokeWidth: 2 },
        oshinoko: { shape: "polygon", points: 5, radius: { 6: 0 }, rotate: { 0: 144 } },
        makeine: { shape: "circle", radius: { 3.5: 0 }, scale: { 1: 1.6 } }
      }[theme.id] || { shape: "circle", radius: { 4: 0 } };
      const { fall = 0, ...shapeDef } = trailDef;
      const pool = Array.from({ length: 14 }, (_, i) => new mojs.Shape({
        parent: fx, left: 0, top: 0, duration: 650, easing: "quad.out", opacity: { 1: 0 },
        fill: shapeDef.shape === "cross" ? "none" : pal[i % pal.length], stroke: pal[i % pal.length], ...shapeDef
      }));
      let k = 0, last = 0;
      window.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const now = performance.now();
        if (now - last < 45) return; // 節流，避免太密
        last = now;
        const x = e.clientX + (fall ? Math.random() * 16 - 8 : 0), y = e.clientY;
        pool[k = (k + 1) % pool.length].tune({ x, y: fall ? { [y]: y + fall } : y }).replay();
      }, { passive: true });
    }
  }

  /* ---------- GSAP：進場與捲動動畫 ---------- */
  if (window.gsap && !reduce) {
    const gsap = window.gsap;
    if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);
    gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(".eyebrow", { y: 16, opacity: 0, duration: .6 })
      .from("#hero-name .w", { yPercent: 70, rotate: 4, opacity: 0, duration: 1.1, stagger: .14 }, "-=.3")
      .from([".hero-role", ".hero-line", ".hero-cta"], { y: 20, opacity: 0, duration: .7, stagger: .1 }, "-=.7")
      .from(".kv-ring", { scale: .7, rotate: -8, opacity: 0, duration: 1.2, ease: "back.out(1.6)" }, 0.15)
      .add(() => burstAt(frame, .5, .1), 0.9)
      .from(".kv figcaption", { opacity: 0, y: 10, duration: .6 }, "-=.4");
    if (window.ScrollTrigger) {
      gsap.to(".kv-ring", { y: 40, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".marquee", { xPercent: -6, ease: "none", scrollTrigger: { trigger: ".marquee", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      gsap.utils.toArray(".block-head h2").forEach((el) => {
        window.ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: () => setTimeout(() => burstAt(el, 0.08, 0.5), 400) });
      });
      gsap.utils.toArray(".block-num").forEach((el) => {
        gsap.from(el, { x: 80, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      document.querySelectorAll("[data-count]").forEach((el) => {
        const n = +el.dataset.count, obj = { v: 0 };
        gsap.to(obj, { v: n, duration: 1.6, ease: "power2.out", onUpdate: () => (el.textContent = Math.round(obj.v)), scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
    }
  }
})();
