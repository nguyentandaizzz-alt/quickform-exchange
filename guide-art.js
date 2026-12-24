// ============================================================
//  HÌNH MINH HOẠ TỪNG BƯỚC CÀI (vẽ bằng SVG, tự đổi tên plugin và ngôn ngữ)
//  Dùng: GuideArt("extract", { app: "Auto Calendar VN", host: "Illustrator", zip: "abc.zip", lang: "vi" })
//  Các hình: extract, runBat, folder, copy, open, chrome, unblock, runExe, smartscreen, macUnzip, macRun, macDone, macAllow
// ============================================================
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.z || 13}" fill="${o.c || "#1f2a26"}" font-weight="${o.w || 400}" text-anchor="${o.a || "start"}"${o.m ? ' font-family="Consolas,Menlo,monospace"' : ""}>${esc(s)}</text>`;
  const R = (x, y, w, h, f, r = 6, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
  const ring = (x, y, w, h) => R(x, y, w, h, "rgba(52,211,153,.18)", 7, 'stroke="#10b981" stroke-width="3"');
  const cursor = (x, y) => `<path transform="translate(${x} ${y}) scale(1.25)" d="M0 0l13 10.500-6 .9 3.500 6.200-2.700 1.500-3.500-6.300-4.300 4.500z" fill="#fff" stroke="#111" stroke-width="1.300" stroke-linejoin="round"/>`;
  const folder = (x, y, s = 1, c = "#f5c04a") => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 5a4 4 0 0 1 4-4h13l5 6h22a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z" fill="#d99a1f"/><path d="M0 14h48v21a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z" fill="${c}"/></g>`;
  const zip = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${folder(0, 0)}<path d="M24 14v25" stroke="#7a5510" stroke-width="5" stroke-dasharray="3 3"/></g>`;
  const file = (x, y, tag, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 4a4 4 0 0 1 4-4h20l12 12v32a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z" fill="#fff" stroke="#b8c4bf" stroke-width="1.500"/><path d="M24 0v12h12" fill="#e4ebe8" stroke="#b8c4bf" stroke-width="1.500"/><text x="18" y="33" font-size="8" font-weight="700" fill="#0f6b47" text-anchor="middle">${tag}</text></g>`;
  // Cửa sổ Windows / Mac
  const win = (x, y, w, h, title) => `${R(x, y, w, h, "#f7f9f8", 9, 'filter="url(#ga-sh)"')}<path d="M${x} ${y + 9}a9 9 0 0 1 9-9h${w - 18}a9 9 0 0 1 9 9v21h-${w}z" fill="#e3eae7"/>${T(x + 12, y + 20, title, { z: 12, c: "#44534d" })}<path d="M${x + w - 52} ${y + 15}h9M${x + w - 25} ${y + 10.500}l9 9m0-9l-9 9" stroke="#6b7a74" stroke-width="1.500"/>`;
  const mac = (x, y, w, h, title, bg = "#f7f9f8") => `${R(x, y, w, h, bg, 11, 'filter="url(#ga-sh)"')}${["#ff5f57", "#febc2e", "#28c840"].map((c, i) => `<circle cx="${x + 16 + i * 16}" cy="${y + 15}" r="5" fill="${c}"/>`).join("")}${T(x + w / 2, y + 20, title, { z: 12, a: "middle", c: bg === "#f7f9f8" ? "#44534d" : "#cfd8d4" })}`;
  const btn = (x, y, w, s, main) => R(x, y, w, 26, main ? "#0f7a52" : "#fff", 5, main ? "" : 'stroke="#c3cdc9"') + T(x + w / 2, y + 17.500, s, { z: 12, a: "middle", c: main ? "#fff" : "#1f2a26", w: main ? 600 : 400 });
  const short = (s, n) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

  // Tên file dài thì xuống dòng ở dấu gạch cuối
  const zipName = (x, y, s) => {
    const i = s.length > 18 ? s.lastIndexOf("-") + 1 : 0;
    return (i ? T(x, y, s.slice(0, i), { z: 11.500, a: "middle" }) : "") + T(x, i ? y + 16 : y, s.slice(i), { z: 11.500, a: "middle" });
  };

  const ART = {
    extract: (o, v) => win(24, 24, 432, 222, "Downloads") +
      zip(56, 74, 1.5) + zipName(94, 156, o.zip) +
      R(196, 62, 236, 158, "#fff", 8, 'filter="url(#ga-sh)"') +
      T(214, 90, v ? "Open (Mở)" : "Open") + ring(202, 102, 224, 32) + T(214, 123, v ? "Extract All… (Giải nén tất cả)" : "Extract All…", { w: 600 }) +
      T(214, 156, v ? "Copy (Sao chép)" : "Copy") + T(214, 184, v ? "Delete (Xoá)" : "Delete") + T(214, 210, "Properties") + cursor(396, 122),
    folder: (o, v) => win(24, 20, 262, 116, "Run") + T(40, 74, "Open:", { z: 12 }) + R(80, 58, 190, 25, "#fff", 4, 'stroke="#0f7a52" stroke-width="2"') + T(89, 75, "%APPDATA%\\Adobe", { m: 1 }) + btn(186, 97, 84, "OK", 1) + cursor(238, 110) +
      R(306, 48, 34, 34, "#2a3a34", 7) + `<path d="M314 57h8v7h-8zM324 57h8v7h-8zM314 66h8v7h-8zM324 66h8v7h-8z" fill="#7dd3fc"/>` + T(356, 71, "+", { z: 18, c: "#cfe8dd", a: "middle" }) + R(372, 48, 34, 34, "#2a3a34", 7) + T(389, 71, "R", { z: 16, w: 700, c: "#fff", a: "middle" }) + T(306, 106, v ? "Bấm cùng lúc 2 phím" : "Press both keys", { z: 12, c: "#a8cfc0" }) +
      R(24, 156, 432, 92, "#f7f9f8", 9, 'filter="url(#ga-sh)"') + ring(312, 163, 88, 78) +
      [["Adobe", 78], ["CEP", 214], ["extensions", 356]].map(([n, x], i) => folder(x - 24, 170, 1) + T(x, 232, n, { a: "middle", w: 600 }) + (i < 2 ? `<path d="M${x + 58} 184l8 7-8 7" fill="none" stroke="#0f7a52" stroke-width="3" stroke-linecap="round"/>` : "")).join(""),
    copy: (o, v) => win(20, 34, 186, 196, v ? "Đã giải nén" : "Extracted") + folder(78, 92, 1.4) + T(113, 172, short(o.app, 22), { a: "middle", z: 12, w: 600 }) +
      win(262, 34, 198, 196, "CEP › extensions") + R(278, 80, 166, 118, "rgba(52,211,153,.14)", 9, 'stroke="#10b981" stroke-width="2.500" stroke-dasharray="7 6"') + folder(327, 96, 1.4) + T(361, 178, short(o.app, 22), { a: "middle", z: 12, w: 600 }) +
      `<path d="M168 112c36-34 74-36 118-8" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round"/><path d="M291 88l-1 19-18-3" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + R(196, 116, 76, 24, "#0f7a52", 12) + T(234, 132, v ? "Chép vào" : "Copy", { a: "middle", z: 12, c: "#fff", w: 600 }),
    open: (o) => R(20, 22, 440, 228, "#2b3135", 9, 'filter="url(#ga-sh)"') + R(20, 22, 440, 32, "#1b2023", 9) + T(34, 43, "File", { c: "#cfd8d4" }) + T(76, 43, "Edit", { c: "#cfd8d4" }) + T(120, 43, "Object", { c: "#cfd8d4" }).replace("Object", o.host === "Illustrator" ? "Object" : "Layer") + ring(174, 27, 66, 23) + T(207, 43, "Window", { c: "#fff", w: 600, a: "middle" }) + T(254, 43, "Help", { c: "#cfd8d4" }) +
      R(174, 54, 124, 128, "#3a4247", 5) + T(188, 78, "Arrange", { c: "#cfd8d4" }) + T(188, 104, "Workspace", { c: "#cfd8d4" }) + ring(178, 114, 116, 26) + T(188, 131, "Extensions  ›", { c: "#fff", w: 600 }) + T(188, 164, "Layers", { c: "#cfd8d4" }) +
      R(300, 112, 152, 34, "#3a4247", 5) + ring(303, 115, 146, 28) + T(311, 133, short(o.app, 22), { c: "#fff", w: 600, z: 11.500 }) + cursor(432, 136) + T(36, 234, "Adobe " + o.host, { z: 12, c: "#8fa39b" }),
    chrome: (o, v) => R(20, 22, 440, 226, "#f7f9f8", 9, 'filter="url(#ga-sh)"') + R(20, 22, 440, 40, "#dfe6e3", 9) + R(36, 31, 330, 22, "#fff", 11) + T(50, 46, "quickform-exchange", { z: 11.500, c: "#5a6a63" }) +
      ring(378, 27, 34, 30) + `<path d="M395 34v11m-5-5l5 5 5-5M388 50h14" fill="none" stroke="#0f7a52" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>` +
      R(196, 70, 252, 62, "#fff", 9, 'filter="url(#ga-sh)"') + `<path d="M221 90l10 18h-20z" fill="#4b5a54"/>` + T(242, 96, short(o.zip, 22), { w: 600, z: 12.500 }) + T(242, 115, v ? "Đã chặn hoạt động tải xuống đáng ngờ" : "Suspicious download blocked", { z: v ? 9.500 : 11.500, c: "#5a6a63" }) + ring(417, 87, 26, 28) + T(430, 107, "›", { z: 20, a: "middle", w: 700 }) +
      R(196, 146, 252, 90, "#fff", 9, 'filter="url(#ga-sh)"') + T(212, 169, short(o.zip, 28), { z: 12, w: 600 }) + ring(206, 182, 232, 32) + T(322, 203, v ? "Tải tệp đáng ngờ xuống / Giữ lại" : "Download suspicious file / Keep", { a: "middle", w: 600, z: 12.500, c: "#0f6b47" }) + cursor(412, 202) +
      [["1", 395, 74], ["2", 459, 101], ["3", 196, 198]].map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#10b981"/>${T(x, y + 4.500, n, { a: "middle", w: 700, c: "#06281b" })}`).join(""),
    unblock: (o, v) => win(74, 18, 332, 234, short(o.zip, 24) + " Properties") + T(92, 74, "General", { w: 600 }) + `<path d="M92 82h52" stroke="#0f7a52" stroke-width="2.500"/>` + zip(94, 98, .9) + T(152, 120, short(o.zip, 30)) +
      T(92, 164, "Security:", { z: 12 }) + T(152, 164, v ? "File này tải từ máy khác…" : "This file came from another computer…", { z: 12, c: "#5a6a63" }) + ring(146, 174, 100, 28) + R(156, 181, 14, 14, "#0f7a52", 3) + `<path d="M159 188l3 3 5-6" fill="none" stroke="#fff" stroke-width="2"/>` + T(178, 193, "Unblock", { w: 600 }) + btn(302, 214, 84, "OK", 1) + cursor(360, 228),
    runBat: (o, v) => win(20, 24, 250, 222, v ? "Đã giải nén" : "Extracted") + ring(32, 62, 226, 100) + file(120, 68, "BAT", 1.15) + T(145, 144, "CAI DAT - bam dup vao day", { z: 12, a: "middle", w: 600 }) + folder(52, 176, .8) + T(98, 197, short(o.app, 22), { z: 12 }) + T(52, 232, v ? "Bấm đúp file có chữ CAI DAT" : "Double-click the CAI DAT file", { z: 12, c: "#0f6b47", w: 600 }) + cursor(166, 108) +
      R(286, 62, 176, 132, "#0b0f0d", 8, 'filter="url(#ga-sh)" stroke="#2f3d37"') + T(300, 92, "Dang chep plugin...", { m: 1, z: 11.500, c: "#cfe8dd" }) + R(296, 106, 118, 28, "rgba(52,211,153,.18)", 6, 'stroke="#10b981" stroke-width="2.500"') + T(304, 125, "DA CAI XONG!", { m: 1, z: 14, w: 700, c: "#34d399" }) + `<circle cx="438" cy="168" r="15" fill="#10b981"/><path d="M431 168l5 5 9-10" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>`,
    runExe: (o, v) => win(24, 28, 432, 214, v ? "Đã giải nén" : "Extracted") + file(96, 92, "TXT", 1.3) + T(119, 176, "HUONG DAN.txt", { z: 12, a: "middle" }) + ring(222, 74, 186, 118) + R(285, 86, 60, 60, "#0c211a", 14, 'stroke="#34d399" stroke-width="2.500"') + `<path d="M300 108v16M310 100v32M320 104v24M330 109v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/>` + T(315, 176, short(o.app.replace(/ /g, ""), 22) + ".exe", { z: 12.500, a: "middle", w: 600 }) + cursor(338, 128) + T(315, 218, v ? "Bấm đúp để mở" : "Double-click to open", { a: "middle", c: "#0f6b47", w: 600 }),
    smartscreen: (o, v) => R(60, 22, 360, 226, "#0b5cad", 4, 'filter="url(#ga-sh)"') + T(82, 60, v ? "Windows đã bảo vệ PC của bạn" : "Windows protected your PC", { z: 18, w: 600, c: "#fff" }) + T(82, 90, v ? "SmartScreen đã chặn một ứng dụng lạ." : "SmartScreen stopped an unknown app.", { z: 12.500, c: "#dbeafe" }) +
      ring(76, 104, v ? 124 : 82, 28) + T(84, 123, v ? "Thông tin thêm" : "More info", { z: 13, w: 600, c: "#fff" }) + ring(180, 200, 114, 36) + R(185, 205, 104, 26, "#fff", 2) + T(237, 222, v ? "Vẫn chạy" : "Run anyway", { z: 12.500, a: "middle", w: 600 }) + R(302, 205, 104, 26, "none", 2, 'stroke="#fff"') + T(354, 222, v ? "Không chạy" : "Don't run", { z: 12.500, a: "middle", c: "#fff" }) + cursor(268, 220) +
      [["1", v ? 212 : 170, 118], ["2", 180, 200]].map(([n, x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#10b981"/>${T(x, y + 4.500, n, { a: "middle", w: 700, c: "#06281b" })}`).join(""),
    macUnzip: (o, v) => mac(24, 28, 432, 214, "Downloads") + zip(60, 98, 1.5) + zipName(98, 180, o.zip) + `<path d="M172 128h40m-10-9l11 9-11 9" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(192, 108, v ? "Bấm đúp" : "Double-click", { z: 11.500, a: "middle", c: "#0f6b47", w: 600 }) +
      folder(240, 104, 1.1, "#7cc4f5") + T(266, 170, short(o.app, 20), { z: 11, a: "middle" }) + file(366, 98, "CMD", 1.1) + T(386, 170, "Cai dat….command", { z: 11, a: "middle" }) + T(326, 208, v ? "Giữ 2 mục này cạnh nhau" : "Keep these two together", { z: 12, a: "middle", c: "#5a6a63" }),
    macRun: (o, v) => mac(24, 28, 432, 214, "Auto Fill Name v3") + folder(84, 92, 1.3, "#7cc4f5") + T(115, 168, short(o.app, 20), { z: 12, a: "middle" }) + ring(222, 74, 186, 112) + file(292, 84, "CMD", 1.3) + T(315, 172, "Cai dat Auto Fill Name v3", { z: 12, a: "middle", w: 600 }) + cursor(338, 128) + T(315, 214, v ? "Bấm đúp để cài" : "Double-click to install", { a: "middle", c: "#0f6b47", w: 600 }),
    macDone: (o) => mac(24, 28, 432, 214, "Terminal", "#14201b") + T(44, 82, "=== Cài đặt " + o.app + " ===", { m: 1, c: "#cfe8dd" }) + ring(38, 104, 172, 34) + T(50, 126, "ĐÃ CÀI XONG!", { m: 1, z: 16, w: 700, c: "#34d399" }) + `<circle cx="372" cy="148" r="42" fill="#10b981"/><path d="M352 149l14 14 27-30" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
    macAllow: (o, v) => mac(24, 22, 432, 226, "Privacy & Security") + R(38, 54, 118, 178, "#e9efec", 7) + T(50, 80, "Wi-Fi", { z: 12 }) + T(50, 104, "General", { z: 12 }) + R(43, 116, 108, 24, "#0f7a52", 5) + T(50, 132, "Privacy & Security", { z: 10.500, c: "#fff", w: 600 }) +
      T(174, 84, "Security", { w: 700, z: 15 }) + R(174, 98, 266, 104, "#fff", 8, 'stroke="#d5ddd9"') + T(188, 122, "“Cai dat Auto Fill Name v3”", { z: 12, w: 600 }) + T(188, 141, v ? "đã bị chặn để bảo vệ máy." : "was blocked to protect your Mac.", { z: 12, c: "#5a6a63" }) + ring(316, 156, 112, 34) + btn(321, 160, 102, "Open Anyway") + cursor(398, 178),
  };
  window.GuideArt = (name, o) => {
    if (!ART[name]) return "";
    const v = o.lang !== "en";
    return `<svg class="guide-art" viewBox="0 0 480 270" font-family="Inter,'Segoe UI',Arial,sans-serif" aria-hidden="true"><defs><linearGradient id="ga-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0c211a"/><stop offset="1" stop-color="#12573f"/></linearGradient><filter id="ga-sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-opacity=".35"/></filter></defs>${R(0, 0, 480, 270, "url(#ga-bg)", 0)}${ART[name](o, v)}</svg>`;
  };
})();
