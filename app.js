(function () {
  const P = window.PRODUCTS || [];
  // Link "#" là chưa có file tải: coi như sắp ra mắt để không hiện nút tải hỏng
  P.forEach((p) => { if (p.download === "#") p.download = ""; });
  const S0 = window.SITE || {};
  const APPS = { ps: "Photoshop", ai: "Illustrator", ae: "After Effects", cc: "CapCut", win: "Windows" };
  const ABBR = { ps: "Ps", ai: "Ai", ae: "Ae", cc: '<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M24.189 6.442V2.671l-4.535 2.383V4.91c.002-1.505-1.078-2.411-2.638-2.411H2.64C.993 2.5 0 3.407 0 4.91V8.72L6.354 12 0 15.316v3.8C0 20.595 1 21.5 2.64 21.5h14.373c1.56 0 2.639-.907 2.639-2.382v-.197l4.536 2.409v-3.828L13.64 12 24.19 6.443zM9.982 13.873l7.797 4.083H2.157l7.825-4.083zm7.741-7.828l-7.742 4.057-7.825-4.057h15.567z"/></svg>', win: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 2h9.500v9.500H2zM12.500 2H22v9.500h-9.500zM2 12.500h9.500V22H2zM12.500 12.500H22V22h-9.500z"/></svg>' };
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const view = $("#view");

  // ---------- Ngôn ngữ ----------
  const LANGS = ["vi", "en"];
  let lang = (() => {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    try { const s = localStorage.getItem("lang"); if (LANGS.includes(s)) return s; } catch (e) {}
    return "vi";
  })();
  const D = () => (window.I18N || {})[lang] || {};
  // t("key", {name: "x"}) — thay {name} trong chuỗi
  const t = (k, vars) => {
    let s = D()[k] ?? (window.I18N || {}).vi?.[k] ?? k;
    if (vars) s = s.replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? "");
    return s;
  };
  // Lấy trường đã dịch của một object (mục `en`), thiếu thì dùng tiếng Việt
  const L = (o, f) => (lang !== "vi" && o && o[lang] && o[lang][f] != null ? o[lang][f] : o ? o[f] : undefined);
  const S = new Proxy(S0, { get: (o, k) => L(o, k) });
  const C = () => (lang === "en" ? Object.assign({}, window.CONTENT || {}, window.CONTENT_EN || {}) : window.CONTENT || {});
  const typeName = (ty) => t("type." + ty);
  const changelogOf = (p) => {
    const notes = (p[lang] && p[lang].changelog) || [];
    return (p.changelog || []).map((c, i) => ({ v: c.v, note: lang !== "vi" && notes[i] ? notes[i] : c.note }));
  };

  // ---------- Brand icon: same frame as QuickForm, own glyph per product ----------
  const GLYPHS = {
    copy: '<g fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"><rect x="84" y="78" width="66" height="78" rx="10"/><rect x="108" y="102" width="66" height="78" rx="10" fill="#16945F"/></g>',
    rename: '<g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><rect x="80" y="86" width="96" height="84" rx="10"/><path d="M100 150l16-38 16 38M106 138h20M152 110v40M144 110h16M144 150h16"/></g>',
    fill: '<g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><rect x="80" y="82" width="96" height="92" rx="10"/><path d="M80 112h96M80 142h96M116 82v92"/></g>',
    calendar: '<g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><rect x="80" y="88" width="96" height="86" rx="10"/><path d="M80 114h96M104 76v22M152 76v22"/></g><g fill="#fff"><circle cx="106" cy="136" r="6"/><circle cx="128" cy="136" r="6"/><circle cx="150" cy="136" r="6"/><circle cx="106" cy="156" r="6"/><circle cx="128" cy="156" r="6"/></g>',
    bolt: '<path d="M140 74 L96 136 h30 l-10 48 46-64 h-30z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>',
  };
  GLYPHS.wave = '<g stroke="#fff" stroke-width="10" stroke-linecap="round"><path d="M96 109v36M117 89v78M139 99v58M160 112v30"/></g>';
  // Glyph có animation (dùng cho banner). Chuyển động nằm trong style.css (.ga-*)
  const GLYPHS_ANIM = {
    copy: '<g fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"><rect x="84" y="78" width="66" height="78" rx="10"/><rect class="ga-copy" x="108" y="102" width="66" height="78" rx="10" fill="#16945F"/></g><circle class="ga-flash" cx="174" cy="180" r="12" fill="#A7F3D0"/>',
    rename: '<g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><rect x="80" y="86" width="96" height="84" rx="10"/><path class="ga-draw" pathLength="1" d="M100 150l16-38 16 38M106 138h20"/><path class="ga-caret" d="M152 110v40M144 110h16M144 150h16"/></g>',
    fill: '<g fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><rect x="80" y="82" width="96" height="92" rx="10"/><path d="M80 112h96M80 142h96M116 82v92"/></g><g fill="#fff"><rect class="ga-row r1" x="126" y="91" width="40" height="12" rx="4"/><rect class="ga-row r2" x="126" y="121" width="40" height="12" rx="4"/><rect class="ga-row r3" x="126" y="151" width="40" height="12" rx="4"/></g>',
  };
  let gid = 0;
  function icon(p, cls = "icon", animated = false) {
    // Có icon thật của app thì dùng, chưa có mới vẽ theo glyph
    if (p.icon) return `<img class="${cls}" src="${esc(p.icon)}" alt="${esc(p.name)}" width="256" height="256">`;
    const id = "qg" + ++gid;
    return `<svg class="${cls}" viewBox="0 0 256 256" role="img" aria-label="${esc(p.name)}"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#152A22"/><stop offset="1" stop-color="#091310"/></linearGradient></defs><rect x="8" y="8" width="240" height="240" rx="57" fill="url(#${id})" stroke="#34D399" stroke-width="7"/><circle cx="100" cy="100" r="43" fill="#49CE99" opacity=".92"/><circle cx="156" cy="100" r="43" fill="#49CE99" opacity=".86"/><circle cx="100" cy="156" r="43" fill="#16945F" opacity=".92"/><circle cx="156" cy="156" r="43" fill="#16945F" opacity=".86"/>${(animated && GLYPHS_ANIM[p.glyph]) || GLYPHS[p.glyph] || ""}</svg>`;
  }
  const appMarks = (apps) => apps.map((a) => `<span class="appmark ${a}" title="${APPS[a]}">${ABBR[a]}</span>`).join("");
  const tag = (p) => (p.status === "new" ? `<span class="tag new">${t("tag.new")}</span>` : p.status === "soon" ? `<span class="tag soon">${t("tag.soon")}</span>` : "");
  const author = () => S.author || S.brand;

  function card(p) {
    return `<a class="card" href="/${esc(p.id)}">
      <div class="card-head">${icon(p)}<div><h3>${esc(p.name)}${tag(p)}</h3><div class="by">${esc(typeName(p.type))} · v${esc(p.version)} · ${p.downloadMac ? "Windows, Mac" : "Windows"}</div></div></div>
      <p>${esc(L(p, "tagline"))}</p>
      <div class="card-foot"><div class="apps">${appMarks(p.apps)}</div><span class="free">${p.download ? t("free") : t("comingSoon")}</span></div>
    </a>`;
  }

  // ---------- Browse ----------
  const state = { apps: new Set(), types: new Set(), q: "", sort: "featured" };
  const allApps = Object.keys(APPS).filter((a) => P.some((p) => p.apps.includes(a)));
  const allTypes = [...new Set(P.map((p) => p.type))];

  function filtered() {
    let list = P.filter((p) =>
      (!state.apps.size || p.apps.some((a) => state.apps.has(a))) &&
      (!state.types.size || state.types.has(p.type)) &&
      (!state.q || [p.name, p.tagline, L(p, "tagline"), p.type, typeName(p.type), ...p.apps.map((a) => APPS[a])].join(" ").toLowerCase().includes(state.q)));
    if (state.sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (state.sort === "featured") list = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (a.status === "soon") - (b.status === "soon"));
    return list;
  }

  function renderBrowse() {
    const showcase = P.filter((p) => GLYPHS_ANIM[p.glyph]).slice(0, 3);
    view.innerHTML = `
      <section class="hero"><div class="wrap">
        <div class="hero-stage" id="hero-stage"><div class="feature intro" id="intro">
          <div class="feature-text">
            <h1 class="sr-only">${esc(S.brand)} — ${esc(S.slogan || "")}</h1>
            <div class="qf-logo" id="qf-logo"></div>
            <div class="reveal r1 eyebrow">${esc(S.slogan || "")}</div>
            <p class="reveal r2">${esc(S.intro || "")}</p>
            <div class="reveal r3 feature-cta">
              <button class="btn primary lg" id="go-browse">${t("hero.explore")}</button>
              <a class="btn outline lg" href="/install">${t("hero.install")}</a>
            </div>
          </div>
          <div class="feature-art showcase">
            ${showcase.map((p, i) => `<a class="app-tile t${i + 1}" href="/${esc(p.id)}" style="--d:${i * -1.2}s">
              ${icon(p, "tile-icon", true)}
              <span class="tile-name">${esc(p.name)}</span>
              <span class="tile-apps">${appMarks(p.apps)}</span>
            </a>`).join("")}
          </div>
        </div></div>
        <div class="cats">
          ${allApps.map((a) => `<button class="cat" data-app="${a}"><span class="appmark ${a}">${ABBR[a]}</span><div><b>${APPS[a]}</b><span>${P.filter((p) => p.apps.includes(a)).length} ${t("tools")}</span></div></button>`).join("")}
          <button class="cat" data-app=""><span class="appmark" style="color:var(--brand)">∑</span><div><b>${t("all")}</b><span>${P.length} ${t("tools")}</span></div></button>
        </div>
      </div></section>

      <section class="wrap browse" id="browse">
        <aside class="side" id="side">
          <section><h4>${t("browse.apps")}</h4>${allApps.map((a) => `<label class="check"><input type="checkbox" data-f="apps" value="${a}" ${state.apps.has(a) ? "checked" : ""}>${APPS[a]}<span class="n">${P.filter((p) => p.apps.includes(a)).length}</span></label>`).join("")}</section>
          <section><h4>${t("browse.type")}</h4>${allTypes.map((ty) => `<label class="check"><input type="checkbox" data-f="types" value="${esc(ty)}" ${state.types.has(ty) ? "checked" : ""}>${esc(typeName(ty))}<span class="n">${P.filter((p) => p.type === ty).length}</span></label>`).join("")}</section>
          <section><h4>${t("browse.price")}</h4><label class="check"><input type="checkbox" checked disabled>${t("free")}<span class="n">${P.length}</span></label></section>
          <button class="clear" id="clear">${t("browse.clear")}</button>
        </aside>
        <div>
          <div class="results-head">
            <h2>${t("browse.allTools")}<span class="count" id="count"></span></h2>
            <div class="sort">
              <button class="btn outline sm filter-toggle" id="ftoggle">${t("browse.filter")}</button>
              <label for="sort">${t("browse.sort")}</label>
              <select id="sort"><option value="featured">${t("browse.sortFeatured")}</option><option value="name">${t("browse.sortName")}</option></select>
            </div>
          </div>
          <div class="grid" id="grid"></div>
        </div>
      </section>`;
    $("#sort").value = state.sort;
    $("#sort").onchange = (e) => { state.sort = e.target.value; renderGrid(); };
    $("#side").onchange = (e) => {
      const i = e.target; if (!i.dataset.f) return;
      state[i.dataset.f][i.checked ? "add" : "delete"](i.value); renderGrid();
    };
    $("#clear").onclick = () => { state.apps.clear(); state.types.clear(); state.q = ""; $("#search").value = ""; renderBrowse(); };
    $("#ftoggle").onclick = () => $("#side").classList.toggle("open");
    $("#go-browse").onclick = () => $("#browse").scrollIntoView({ behavior: "smooth" });
    // Logo intro: chạy đủ lần đầu mỗi phiên, sau đó hiện tĩnh ngay; xong thì hiện chữ + nút
    const intro = $("#intro");
    fitHero();
    if (window.QFIntro) {
      QFIntro.mount($("#qf-logo"), {
        onDone: ({ instant } = {}) => { intro.classList.toggle("instant", !!instant); intro.classList.add("done"); },
      });
    } else intro.classList.add("done", "instant");
    view.querySelectorAll(".cat").forEach((b) => (b.onclick = () => {
      state.apps.clear(); if (b.dataset.app) state.apps.add(b.dataset.app);
      view.querySelectorAll('#side input[data-f="apps"]').forEach((i) => (i.checked = state.apps.has(i.value)));
      renderGrid(); $("#browse").scrollIntoView({ behavior: "smooth" });
    }));
    renderGrid();
  }

  // Banner dựng ở khổ PC cố định (1192px) rồi thu nhỏ đúng tỷ lệ theo bề ngang màn hình
  const HERO_W = 1192;
  let heroRO = null;
  function fitHero() {
    const stage = $("#hero-stage"), banner = $("#intro");
    if (!stage || !banner) return;
    const apply = () => {
      const s = Math.min(1, stage.clientWidth / HERO_W);
      banner.style.transform = `scale(${s})`;
      stage.style.height = banner.offsetHeight * s + "px";
    };
    if (heroRO) heroRO.disconnect();
    heroRO = new ResizeObserver(apply);
    heroRO.observe(stage);
    heroRO.observe(banner);
    apply();
  }

  function renderGrid() {
    const list = filtered();
    $("#count").textContent = `${list.length} ${t("browse.results")}`;
    $("#grid").innerHTML = list.length ? list.map(card).join("") : `<p class="empty">${t("browse.empty")}</p>`;
    view.querySelectorAll(".cat").forEach((b) => b.classList.toggle("on", b.dataset.app ? state.apps.size === 1 && state.apps.has(b.dataset.app) : !state.apps.size));
  }

  // Các bước cài kèm hình (hình vẽ trong guide-art.js). arts: tên hình theo thứ tự bước
  const ZIP_ARTS = ["extract", "runBat", "open"];
  const COPY_ARTS = ["extract", "folder", "copy", "open"];
  const APP_ARTS = ["extract", "runExe", "smartscreen"];
  const MAC_ARTS = ["macUnzip", "macRun", "macDone"];
  const art = (name, o) => (window.GuideArt ? GuideArt(name, Object.assign({ app: t("install.anyApp"), host: "Photoshop / Illustrator", zip: "plugin.zip", lang }, o)) : "");
  const picSteps = (items, arts, o) => `<ol class="steps pics">${items.map((s, i) => `<li>${art(arts[i], o)}<span>${fmt(s)}</span></li>`).join("")}</ol>`;
  const artOf = (p, url) => ({ app: p.name, host: APPS[p.apps[0]], zip: String(url || "plugin.zip").split("/").pop(), exe: p.type === "App Windows", exeName: p.exe, icon: p.icon, bat: p.type === "Panel CEP" });
  const artsFor = (p) => {
    const arts = { "Panel CEP": ZIP_ARTS, "App Windows": APP_ARTS }[p.type];
    return arts && /\.zip$/.test(p.download || "") && L(p, "install").length === arts.length ? arts : null;
  };

  // Không có bản Mac thì ghi rõ chỉ có Windows
  const osName = (p) => (p.downloadMac ? "Windows, macOS" : t("d.winOnly"));
  // Hướng dẫn khi bị cảnh báo bảo mật (chữ ở install.security trong content.js)
  // Hình đặt trên, chữ chi tiết ở dưới. Cảnh báo SmartScreen chỉ hiện ở trang ứng dụng có file .exe (o trống = trang chung)
  // Cách chép tay, dành cho máy không chạy được file .bat
  function manualCopy(o) {
    const M = (C().install || {}).manualCopy;
    return M ? `<details class="faq manual"><summary>${esc(M.title)}</summary>${picSteps(M.steps, COPY_ARTS, o)}</details>` : "";
  }

  function securityBox(mac, o, only) {
    const X = (C().install || {}).security;
    if (!X) return "";
    const list = (a) => `<ul>${a.map((x) => `<li>${fmt(x)}</li>`).join("")}</ul>`;
    const fig = (name, i) => `<figure>${art(name, o)}<figcaption>${esc(X.pics[i])}</figcaption></figure>`;
    const exe = !o || o.exe, bat = !o || o.bat;
    return `<section class="note-box security" id="security"><h3>${esc(X.title)}</h3><p>${esc(X.lead)}</p>
      ${only === "mac" ? "" : `<h4>Windows</h4><div class="sec-pics">${fig("unblock", 0)}${bat ? fig("batWarn", 3) : ""}${exe ? fig("smartscreen", 2) : ""}</div>${list(X.win)}`}
      ${mac ? `<h4>Mac</h4><div class="sec-pics">${fig("macAllow", 1)}</div>${list(X.mac)}` : ""}</section>`;
  }

  const stepsWin = (p) => `<h3>${t("d.stepsWin")}</h3>${artsFor(p) ? picSteps(L(p, "install"), artsFor(p), artOf(p, p.download)) + (p.type === "Panel CEP" ? manualCopy(artOf(p, p.download)) : "") : `<ol class="steps">${L(p, "install").map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`}`;
  const stepsMac = (p) => (p.installMac ? `<h3>${t("d.stepsMac")}</h3>${picSteps(L(p, "installMac"), MAC_ARTS, artOf(p, p.downloadMac))}` : "");

  // ---------- Cảm ơn đã tải ----------
  // Nút Tải mở /tai/ten-app (bản Mac: /tai/ten-app-mac) rồi file tự tải về.
  // Số lượt xem các trang /tai/... trong Cloudflare Web Analytics chính là số lượt bấm tải.
  let autoDownload = false; // chỉ bật khi khách vừa bấm nút Tải; mở thẳng link, F5 hay bấm Back thì không tự tải
  function findDownload(slug) {
    let p = findApp(slug);
    if (p && p.download) return { p, url: p.download, mac: false };
    p = /-mac$/.test(slug || "") && findApp(slug.slice(0, -4));
    return p && p.downloadMac ? { p, url: p.downloadMac, mac: true } : null;
  }
  function renderThanks({ p, url, mac }) {
    const start = autoDownload;
    autoDownload = false;
    view.innerHTML = `<div class="wrap page thanks">
      <div class="crumbs"><a href="/">${t("nav.explore")}</a> / <a href="/${esc(p.id)}">${esc(p.name)}</a> / ${t("thanks.crumb")}</div>
      <div class="thanks-head">${icon(p)}<div>
        <h1>${esc(t("thanks.title", { name: p.name }))}</h1>
        <p>${t(start ? "thanks.started" : "thanks.ready")}</p>
        <a class="btn ${start ? "outline" : "primary"}" href="${esc(url)}" download>${t(start ? "thanks.again" : mac ? "d.downloadMac" : "d.downloadWin")}</a>
      </div></div>
      <section class="cta-band"><span class="heart sm" aria-hidden="true">${svgIcon("heart")}</span><p>${t("thanks.donate")}</p><a class="btn primary" href="/donate">${t("nav.donate")}</a></section>
      <div class="d-main">${securityBox(mac, artOf(p, url), mac ? "mac" : "win")}${mac ? stepsMac(p) : stepsWin(p)}</div>
    </div>`;
    if (start) {
      const a = document.createElement("a");
      a.href = url; a.download = "";
      document.body.append(a); a.click(); a.remove();
    }
  }

  // ---------- Detail ----------
  const GUIDE_ID = { "Plugin UXP": "uxp", "Panel CEP": "cep", "ScriptUI Panel": "scriptui", "App Windows": "app" };
  function renderDetail(id, tab = "overview") {
    const p = P.find((x) => x.id === id);
    if (!p) { go("/"); return; }
    const ty = typeName(p.type);
    const log = changelogOf(p);
    const yt = (p.video || "").match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/);
    const dl = p.download
      ? `<a class="btn primary lg" href="/tai/${esc(p.id)}">${t("d.downloadWin")}</a>${p.downloadMac ? `<a class="btn outline lg" href="/tai/${esc(p.id)}-mac">${t("d.downloadMac")}</a>` : ""}<small>${t("d.version")} ${esc(p.version)} · ${esc(osName(p))}</small><button type="button" class="sec-hint">${t("d.secHint")}</button><a class="donate-hint" href="/donate">${svgIcon("heart")}${t("d.donateHint")}</a>`
      : `<span class="btn primary lg" aria-disabled="true">${t("tag.soon")}</span><small>${t("d.inProgress")}</small>`;
    const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const demo = p.demo
      ? `<video class="demo" src="${esc(p.demo)}" poster="${esc(p.demo.replace(/\.mp4$/, ".jpg"))}" muted loop playsinline ${still ? "controls" : "autoplay"} aria-label="${t("d.demo")} ${esc(p.name)}"></video>`
      : "";
    const media = yt
      ? `<div class="video"><iframe src="https://www.youtube.com/embed/${yt[1]}" allowfullscreen loading="lazy" title="Video ${esc(p.name)}"></iframe></div>`
      : p.images && p.images.length
        ? `${demo}<div class="shots${demo ? " thumbs" : ""}">${p.images.map((s, i) => `<a href="${esc(s)}" target="_blank" rel="noopener" title="${t("d.zoom")}"><img src="${esc(s)}" alt="${t("d.shotAlt")} ${esc(p.name)} ${i + 1}"></a>`).join("")}</div>`
        : `<div class="shots"><div class="shot-ph">${t("d.shotPh")}</div></div>`;
    const tabs = [["overview", t("d.tabOverview")], ["install", t("d.tabInstall")], ...(log.length ? [["versions", t("d.tabVersions")]] : [])];
    const body = {
      overview: `${media}
        <h3>${t("d.about")}</h3><p>${esc(L(p, "description"))}</p>
        ${p.shortcut ? `<h3>${t("d.shortcut")}</h3><p>${p.shortcut.split("·").map((k) => k.trim().split("+").map((x) => `<kbd>${esc(x)}</kbd>`).join(" + ")).join(" &nbsp;&nbsp; ")}</p>` : ""}
        <h3>${t("d.features")}</h3><ul class="feat">${L(p, "features").map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`,
      install: `${securityBox(!!p.downloadMac, artOf(p, p.download))}
        ${stepsWin(p)}
        ${stepsMac(p)}
        <h3>${t("d.req")}</h3><p>${esc(L(p, "requirements"))}</p>
        <h3>${t("d.trouble")}</h3><p>${t("d.troubleText", {
          guide: `<a class="link" href="/install/${GUIDE_ID[p.type] || ""}">${esc(t("d.guideFor", { type: ty }))}</a>`,
          faq: `<a class="link" href="/faq">${t("d.faqLink")}</a>`,
          contact: `<a class="link" href="/contact">${t("d.contactLink")}</a>`,
        })}</p>`,
      versions: `<h3>${t("d.history")}</h3><div class="log">${log.map((c) => `<div><b>v${esc(c.v)}</b><span>${esc(c.note)}</span></div>`).join("")}</div>`,
    };
    const related = P.filter((x) => x.id !== p.id && x.apps.some((a) => p.apps.includes(a))).slice(0, 4);
    view.innerHTML = `
      <div class="wrap">
        <div class="crumbs"><a href="/">${t("nav.explore")}</a> / <a href="/">${esc(APPS[p.apps[0]])}</a> / ${esc(p.name)}</div>
        <div class="d-head">
          ${icon(p)}
          <div>
            <h1>${esc(p.name)}${tag(p)}</h1>
            <div class="d-meta"><span>${t("d.by")} <b style="color:var(--brand)">${esc(author())}</b></span><span class="sep"></span><div class="apps">${appMarks(p.apps)}</div><span class="sep"></span><span>${esc(ty)}</span></div>
            <div class="d-tagline">${esc(L(p, "tagline"))}</div>
          </div>
          <div class="d-cta">${dl}</div>
        </div>
        <div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" data-tab="${k}" aria-selected="${k === tab}">${l}</button>`).join("")}</div>
        <div class="d-body">
          <div class="d-main">${body[tab]}</div>
          <aside class="info">
            <h4>${t("d.info")}</h4>
            <dl>
              <div><dt>${t("d.version")}</dt><dd>${esc(p.version)}</dd></div>
              <div><dt>${t("d.type")}</dt><dd>${esc(ty)}</dd></div>
              <div><dt>${t("d.price")}</dt><dd style="color:var(--brand)">${t("free")}</dd></div>
              <div><dt>${t("d.compat")}</dt><dd class="compat">${p.apps.map((a) => `<div><span class="appmark ${a}">${ABBR[a]}</span>${APPS[a]}</div>`).join("")}</dd></div>
              <div><dt>${t("d.os")}</dt><dd>${esc(osName(p))}</dd></div>
              <div><dt>${t("d.req")}</dt><dd>${esc(L(p, "requirements"))}</dd></div>
              <div><dt>${t("d.lang")}</dt><dd>${t("d.langVal")}</dd></div>
            </dl>
          </aside>
        </div>
      </div>
      ${related.length ? `<section class="wrap related"><h2>${t("d.related")}</h2><div class="grid">${related.map(card).join("")}</div></section>` : ""}`;
    const sec = $(".sec-hint");
    if (sec) sec.onclick = () => { renderDetail(id, "install"); $("#security")?.scrollIntoView({ block: "center" }); };
    const vid = $(".demo");
    if (vid && !vid.controls) { vid.muted = true; vid.play().catch(() => { vid.controls = true; }); vid.onclick = () => (vid.paused ? vid.play() : vid.pause()); }
    view.querySelectorAll(".tabs button").forEach((b) => (b.onclick = () => { renderDetail(id, b.dataset.tab); }));
  }

  // ---------- Static pages ----------
  // Định dạng nhỏ cho nội dung: **đậm**, `mã`
  const fmt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, "<code>$1</code>");
  const ICONS = {
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    gift: '<path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    bug: '<path d="M8 2l1.9 1.9M16 2l-1.9 1.9M9 7.1V6a3 3 0 0 1 6 0v1.1M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6zM12 20v-9M6.5 13H3M21 13h-3.5M6 9.5 3.5 8M18 9.5 20.5 8M6 17l-2.5 1.5M18 17l2.5 1.5"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    qr: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2"/>',
    globe: '<path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    idea: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
  };
  const svgIcon = (k) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ""}</svg>`;
  const pageHead = (eyebrow, title, lead) => `
    <header class="p-head">
      ${eyebrow ? `<div class="eyebrow">${esc(eyebrow)}</div>` : ""}
      <h1>${esc(title)}</h1>
      ${lead ? `<p class="p-lead">${fmt(lead)}</p>` : ""}
    </header>`;
  const ctaBand = (text) => `
    <section class="cta-band">
      <img src="assets/QuickForm-icon.svg" alt="" width="56" height="56" />
      <p>${fmt(text)}</p>
      <a class="btn primary" href="/contact">${t("contact")}</a>
    </section>`;

  function makerCard() {
    const M = S0.maker;
    if (!M) return "";
    const links = (S0.contacts || []).filter((c) => c.url && c.url !== "#");
    return `<section class="p-sec maker card-box">
        ${M.photo ? `<img src="${esc(M.photo)}" alt="${esc(M.name)}" width="112" height="112" loading="lazy">` : ""}
        <div><h2>${esc(M.name)}</h2><p class="muted small">${esc(L(M, "role"))}</p>
          ${(L(M, "bio") || []).map((s) => `<p>${fmt(s)}</p>`).join("")}
          <div class="maker-links">${links.map((c) => `<a class="link" href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.label)}</a>`).join("")}</div></div>
      </section>`;
  }

  function renderAbout() {
    const A = C().about || {};
    const stats = [
      [P.length, t("about.stats.tools")],
      [allApps.length, t("about.stats.apps")],
      [allTypes.length, t("about.stats.types")],
      [t("about.stats.freeVal"), t("about.stats.free")],
    ];
    view.innerHTML = `<div class="wrap page wide">
      <div class="about-hero">
        <div>${pageHead(A.eyebrow, A.title, A.lead)}
          <div class="feature-cta"><a class="btn primary" href="/">${t("hero.explore")}</a><a class="btn outline" href="/contact">${t("contact")}</a></div>
        </div>
        <div class="about-mark" aria-hidden="true"><img src="assets/QuickForm-icon.svg" alt="" /></div>
      </div>
      <div class="stat-row">${stats.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join("")}</div>

      <section class="p-sec two-col">
        <h2>${t("about.story")}</h2>
        <div class="prose">${(A.story || []).map((s) => `<p>${fmt(s)}</p>`).join("")}</div>
      </section>

      ${makerCard()}

      <section class="p-sec">
        <h2>${t("about.values")}</h2>
        <div class="value-grid">${(A.values || []).map((v) => `<div class="value"><span class="v-icon">${svgIcon(v.icon)}</span><h3>${esc(v.title)}</h3><p>${fmt(v.text)}</p></div>`).join("")}</div>
      </section>

      <section class="p-sec">
        <h2>${t("about.process")}</h2>
        <ol class="process">${(A.process || []).map((s) => `<li><h3>${esc(s.title)}</h3><p>${fmt(s.text)}</p></li>`).join("")}</ol>
      </section>

      <section class="p-sec">
        <h2>${t("about.roadmap")}</h2>
        <div class="road">${(A.roadmap || []).map((r) => `<div class="road-item"><span class="pill ${r.active ? "on" : ""}">${esc(r.status)}</span><h3>${esc(r.title)}</h3><p>${fmt(r.text)}</p></div>`).join("")}</div>
      </section>
      ${A.cta ? ctaBand(A.cta) : ""}
    </div>`;
  }

  function renderInstall(sub) {
    const I = C().install || {};
    const types = I.types || [];
    view.innerHTML = `<div class="wrap page wide">
      ${pageHead(t("page.support"), I.title, I.lead)}
      <div class="type-switch" role="tablist">${types.map((ty) => `<a href="/install/${ty.id}" role="tab" aria-selected="${ty.id === sub}"><span class="apps">${appMarks(ty.apps)}</span>${esc(ty.name)}</a>`).join("")}</div>
      ${securityBox(true)}
      <section class="note-box">
        <h3>${t("install.before")}</h3>
        <ul>${(I.before || []).map((b) => `<li>${fmt(b)}</li>`).join("")}</ul>
      </section>
      ${types.map((ty) => `
        <section class="p-sec guide" id="g-${ty.id}">
          <div class="guide-head"><span class="apps">${appMarks(ty.apps)}</span><h2>${esc(ty.name)}</h2></div>
          <p class="muted">${fmt(ty.summary)}</p>
          ${ty.id === "cep" ? picSteps(ty.steps, ZIP_ARTS) + manualCopy() : ty.id === "app" ? picSteps(ty.steps, APP_ARTS, { zip: "app.zip", app: "App" }) : `<ol class="steps">${ty.steps.map((s) => `<li><span>${fmt(s)}</span></li>`).join("")}</ol>`}
          ${ty.note ? `<p class="hint">${fmt(ty.note)}</p>` : ""}
          ${ty.uninstall ? `<details class="faq"><summary>${t("install.uninstall")}</summary><p>${fmt(ty.uninstall)}</p></details>` : ""}
        </section>`).join("")}
      <section class="p-sec">
        <h2>${t("install.trouble")}</h2>
        ${(I.troubleshoot || []).map((x) => `<details class="faq"><summary>${esc(x.q)}</summary><p>${fmt(x.a)}</p></details>`).join("")}
      </section>
      ${I.update ? `<section class="p-sec"><h2>${t("install.update")}</h2><p class="muted">${fmt(I.update)} <a class="link" href="/changelog">${t("install.seeLog")}</a></p></section>` : ""}
      ${ctaBand(t("install.cta"))}
    </div>`;
    if (sub) { const el = $("#g-" + sub); if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" })); }
  }

  function renderFaq() {
    const F = C().faq || {};
    view.innerHTML = `<div class="wrap page">
      ${pageHead(t("page.support"), F.title, F.lead)}
      ${(F.groups || []).map((g) => `<section class="p-sec"><h2>${esc(g.name)}</h2>${g.items.map((x) => `<details class="faq"><summary>${esc(x.q)}</summary><p>${fmt(x.a)}</p></details>`).join("")}</section>`).join("")}
      ${ctaBand(t("faq.cta"))}
    </div>`;
  }

  function renderChangelog() {
    const rows = P.flatMap((p) => { const log = changelogOf(p); return (log.length ? log : p.download ? [{ v: p.version, note: t("log.release") }] : []).map((c) => ({ p, ...c })); });
    const soon = P.filter((p) => !p.download);
    view.innerHTML = `<div class="wrap page">
      ${pageHead(t("page.products"), t("log.title"), t("log.lead"))}
      <div class="timeline">${rows.map((r) => `
        <a class="tl-item" href="/${esc(r.p.id)}">
          ${icon(r.p, "tl-icon")}
          <div><div class="tl-top"><b>${esc(r.p.name)}</b><span class="ver">v${esc(r.v)}</span>${r.v === r.p.version ? `<span class="pill on">${t("log.latest")}</span>` : ""}</div><p>${fmt(r.note)}</p></div>
        </a>`).join("")}</div>
      ${soon.length ? `<section class="p-sec"><h2>${t("log.soon")}</h2><div class="timeline">${soon.map((p) => `<a class="tl-item" href="/${esc(p.id)}">${icon(p, "tl-icon")}<div><div class="tl-top"><b>${esc(p.name)}</b><span class="pill">${t("log.wip")}</span></div><p>${esc(L(p, "tagline"))}</p></div></a>`).join("")}</div></section>` : ""}
    </div>`;
  }

  function renderContact() {
    const K = C().contact || {};
    view.innerHTML = `<div class="wrap page wide">
      ${pageHead(t("page.support"), K.title, K.lead)}
      <div class="channel-grid">${(S0.contacts || []).filter((c) => c.url && c.url !== "#").map((c) => `
        <a class="channel" href="${esc(c.url)}" target="_blank" rel="noopener">
          <b>${esc(c.label)}</b><span>${esc((K.channelNote || {})[c.label] || "")}</span><span class="link">${t("contact.open", { name: esc(c.label) })}</span>
        </a>`).join("")}</div>
      <div class="two-cards">
        <section class="card-box"><span class="v-icon">${svgIcon("bug")}</span><h2>${t("contact.bug")}</h2><p class="muted">${t("contact.bugLead")}</p><ul class="check-list">${(K.bugTemplate || []).map((x) => `<li>${fmt(x)}</li>`).join("")}</ul></section>
        <section class="card-box"><span class="v-icon">${svgIcon("idea")}</span><h2>${t("contact.idea")}</h2><p class="muted">${t("contact.ideaLead")}</p><ul class="check-list">${(K.ideaTips || []).map((x) => `<li>${fmt(x)}</li>`).join("")}</ul></section>
      </div>
      <p class="muted small">${t("contact.before", { faq: `<a class="link" href="/faq">${t("nav.faq")}</a>`, install: `<a class="link" href="/install">${t("nav.installGuide")}</a>` })}</p>
    </div>`;
  }

  function renderDonate() {
    const Dn = C().donate || {};
    const row = (label, val, copy) => val ? `<div class="kv"><span>${esc(label)}</span><b>${esc(val)}</b>${copy ? `<button class="copy-btn" data-copy="${esc(val)}">${t("donate.copy")}</button>` : ""}</div>` : "";
    const method = (m) => {
      const has = m.qr || m.account || m.link;
      return `<section class="donate-card">
        <div class="qr">${m.qr ? `<img src="${esc(m.qr)}" alt="${t("donate.qrAlt")} ${esc(m.name)}" loading="lazy">` : `<span>${svgIcon(m.link !== undefined ? "globe" : "qr")}<small>${has ? "" : t("donate.updating")}</small></span>`}</div>
        <h3>${esc(m.name)}</h3>
        <p class="muted">${fmt(m.note || "")}</p>
        ${row(t("donate.bank"), m.bank)}${row(t("donate.account"), m.account, true)}${row(t("donate.holder"), m.holder)}
        ${m.link ? `<a class="btn primary" href="${esc(m.link)}" target="_blank" rel="noopener">${t("donate.open")}</a>` : ""}
        ${!has ? `<p class="pending">${t("donate.pending")}</p>` : ""}
      </section>`;
    };
    // Thông tin nhận tiền (số TK, QR, link) luôn lấy từ content.js; bản EN chỉ dịch chữ
    const viMethods = ((window.CONTENT || {}).donate || {}).methods || [];
    const methods = viMethods.map((m, i) => Object.assign({}, m, lang !== "vi" ? { name: (Dn.methods || [])[i]?.name || m.name, note: (Dn.methods || [])[i]?.note || m.note } : {}));
    view.innerHTML = `<div class="wrap page wide">
      <div class="donate-hero">
        <span class="heart" aria-hidden="true">${svgIcon("heart")}</span>
        ${pageHead(Dn.eyebrow, Dn.title, Dn.lead)}
      </div>
      <section class="p-sec"><h2>${t("donate.uses")}</h2>
        <div class="value-grid three">${(Dn.uses || []).map((v) => `<div class="value"><span class="v-icon">${svgIcon(v.icon)}</span><h3>${esc(v.title)}</h3><p>${fmt(v.text)}</p></div>`).join("")}</div>
      </section>
      <section class="p-sec"><h2>${t("donate.how")}</h2>
        <div class="donate-grid">${methods.map(method).join("")}</div>
      </section>
      <section class="p-sec"><h2>${t("donate.other")}</h2>
        <ul class="check-list big">${(Dn.other || []).map((x) => `<li>${fmt(x)}</li>`).join("")}</ul>
      </section>
      ${Dn.thanks ? `<section class="cta-band"><span class="heart sm" aria-hidden="true">${svgIcon("heart")}</span><p>${fmt(Dn.thanks)}</p><a class="btn outline" href="/">${t("donate.back")}</a></section>` : ""}
    </div>`;
    view.querySelectorAll(".copy-btn").forEach((b) => (b.onclick = async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = t("donate.copied"); } catch (e) { b.textContent = t("donate.copyFail"); }
      setTimeout(() => (b.textContent = t("donate.copy")), 1500);
    }));
  }

  function renderTerms() {
    const T = C().terms || {};
    view.innerHTML = `<div class="wrap page">
      ${pageHead(t("page.legal"), T.title, T.updated ? t("terms.updated", { d: T.updated }) : "")}
      <nav class="toc">${(T.sections || []).map((s, i) => `<a href="/terms" data-sec="t${i}">${esc(s.h)}</a>`).join("")}</nav>
      ${(T.sections || []).map((s, i) => `<section class="p-sec legal" id="t${i}"><h2>${esc(s.h)}</h2>${s.p.map((x) => `<p>${fmt(x)}</p>`).join("")}</section>`).join("")}
    </div>`;
    view.querySelectorAll(".toc a").forEach((a) => (a.onclick = (e) => { e.preventDefault(); $("#" + a.dataset.sec).scrollIntoView({ behavior: "smooth" }); }));
  }

  // ---------- Chữ tĩnh trong index.html (data-i18n) ----------
  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    const meta = document.querySelector('meta[name="description"]'); if (meta) meta.content = t("meta.desc");
    const btn = $("#lang-btn");
    if (btn) { btn.textContent = lang === "vi" ? "EN" : "VI"; btn.title = t("lang.switch"); btn.setAttribute("aria-label", t("lang.switch")); }
    $("#footer-text").textContent = `© ${new Date().getFullYear()} ${S.brand} · ${S.slogan || ""}`;
    $("#footer-intro").textContent = S.intro || "";
  }
  function setLang(l) {
    if (!LANGS.includes(l) || l === lang) return;
    lang = l;
    try { localStorage.setItem("lang", l); } catch (e) {}
    const url = new URL(location.href); url.searchParams.delete("lang"); history.replaceState(null, "", url);
    const y = window.scrollY;
    applyStatic(); route(); window.scrollTo(0, y);
  }

  // ---------- Router ----------
  // Link gọn: /ten-app, /donate, /install/uxp. Link cũ dạng #/p/ten-app và #/donate vẫn mở đúng trang.
  const findApp = (id) => P.find((x) => x.id === id || (x.oldIds || []).includes(id));
  function cleanPath() {
    const old = location.hash.startsWith("#/");
    let path = old ? location.hash.slice(1).split("?")[0].replace(/^\/p\//, "/") : location.pathname;
    try { path = decodeURIComponent(path); } catch (e) {}
    path = "/" + path.replace(/\/index\.html$|\.html$/, "").replace(/^\/+|\/+$/g, "");
    const app = findApp(path.slice(1));
    if (app) path = "/" + app.id;
    if (path === "/index") path = "/";
    if (old || path !== location.pathname) history.replaceState(null, "", path + location.search);
    return path;
  }
  function go(path) { history.pushState(null, "", path); route(); }
  function route() {
    const [page, id] = cleanPath().slice(1).split("/");
    document.querySelectorAll(".top-nav a, .m-nav a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "/" + (findApp(page) ? "" : page || "")));
    document.body.classList.remove("menu-open");
    window.scrollTo(0, 0);
    const pages = { install: () => renderInstall(id), about: renderAbout, faq: renderFaq, changelog: renderChangelog, contact: renderContact, terms: renderTerms, donate: renderDonate };
    const titles = { install: "nav.installGuide", about: "nav.about", faq: "nav.faq", changelog: "nav.changelog", contact: "nav.contact", terms: "nav.terms", donate: "nav.donate" };
    const app = findApp(page);
    if (app) { renderDetail(app.id); document.title = `${app.name} — ${S.brand} Exchange`; }
    else if (page === "tai" && findDownload(id)) { const d = findDownload(id); renderThanks(d); document.title = `${t("thanks.title", { name: d.p.name })} — ${S.brand} Exchange`; }
    else if (pages[page]) { pages[page](); document.title = `${t(titles[page])} — ${S.brand} Exchange`; }
    else { renderBrowse(); document.title = t("meta.title"); }
  }
  $("#menu-btn").onclick = () => document.body.classList.toggle("menu-open");
  $("#lang-btn").onclick = () => setLang(lang === "vi" ? "en" : "vi");
  $("#search").addEventListener("input", (e) => {
    state.q = e.target.value.trim().toLowerCase();
    if (!$("#grid")) { go("/"); return; }
    renderGrid();
  });
  $("#search").addEventListener("keydown", (e) => { if (e.key === "Enter" && $("#browse")) $("#browse").scrollIntoView({ behavior: "smooth" }); });
  // Bấm link trong web thì đổi trang tại chỗ, không tải lại; link file, tab mới thì để trình duyệt tự xử lý
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download")) return;
    const u = new URL(a.href);
    if (u.origin !== location.origin || /\.\w+$/.test(u.pathname)) return;
    e.preventDefault();
    autoDownload = u.pathname.startsWith("/tai/");
    go(u.pathname + u.search + u.hash);
  });
  window.addEventListener("popstate", route);
  applyStatic();
  route();
})();
