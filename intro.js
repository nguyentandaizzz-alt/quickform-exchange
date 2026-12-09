/* ================================================================
   QuickForm logo intro — tái dùng từ QuickForm-intro.html (đã duyệt).
   Dùng: QFIntro.mount(containerEl, { onDone }) sau khi banner gắn vào DOM.
   ================================================================ */

/* ================= CẤU HÌNH: chỉnh tốc độ / thời gian ở đây ================= */
const QF_CONFIG = {
  speed: 1,              // 1 = bình thường, 0.75 = chậm hơn, 1.3 = nhanh hơn
  oncePerSession: true,  // true: lần thứ 2 trong phiên bắt đầu bằng logo đứng yên (vẫn lặp nếu loop bật)
  loop: true,            // logo tự diễn lại
  loopEvery: 5000,       // logo đứng yên bao lâu (ms) rồi diễn lại
  respectReducedMotion: false, // true: máy bật "giảm chuyển động" thì logo chỉ hiện dần, không lặp
  t: {                   // mốc thời gian (ms)
    dotsStart: 80,  dotGap: 120, dotDur: 640,   // 4 hình tròn bật lần lượt
    spin: 760,      spinDur: 1050, spinTurns: 2, // xoay nhanh như bị gió cuốn (số vòng)
    swirlGap: 70,                                // các vệt gió xuất hiện so le
    slide: 1700,    slideDur: 640,               // icon lao sang trái nhường chỗ chữ
    letters: 1800,  letterGap: 24, letterDur: 480,
    suite: 2250,    suiteDur: 420,
    shine: 2700,    shineDur: 620
  },
  textStyle: 'fast',     // 'fast' = chữ phóng ra từ sau icon | 'soft' = chữ trượt lên nhẹ nhàng
  tSoft: {               // mốc thời gian riêng cho kiểu 'soft'
    letters: 2080, letterGap: 32, letterDur: 520,
    suite: 2500, suiteDur: 640, shine: 3020
  },
  ease: {
    pop: 'cubic-bezier(.2,.75,.3,1)',
    inOut: 'cubic-bezier(.65,0,.35,1)',
    slide: 'cubic-bezier(.7,0,.2,1)',
    out: 'cubic-bezier(.2,.8,.2,1)'
  }
};

window.QFIntro = (function () {
  const NS = 'http://www.w3.org/2000/svg';
  const SEEN_KEY = 'qfIntroSeen';

  const SVG = `
  <svg id="qfLogo" class="qf-wait" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 180" role="img" aria-label="QuickForm Suite">
    <defs>
      <clipPath id="qfShineClip"><rect id="qfShineBar" x="0" y="0" width="34" height="60"/></clipPath>
      <clipPath id="qfTextClip"><rect id="qfTextEdge" x="118" y="-200" width="2000" height="600"/></clipPath>
    </defs>
    <g id="qfAll">
      <g id="qfIconMove">
        <g id="qfIconBreathe" class="qf-fb">
          <g transform="translate(-20,-5) scale(.72)">
            <g id="qfSpin" class="qf-fb">
            <g id="qfCluster" class="qf-fb">
              <circle class="qf-dot qf-fb" cx="100" cy="100" r="43" fill="#49CE99" opacity=".92"/>
              <circle class="qf-dot qf-fb" cx="156" cy="100" r="43" fill="#49CE99" opacity=".86"/>
              <circle class="qf-dot qf-fb" cx="100" cy="156" r="43" fill="#16945F" opacity=".92"/>
              <circle class="qf-dot qf-fb" cx="156" cy="156" r="43" fill="#16945F" opacity=".86"/>
            </g>
            </g>
          </g>
        </g>
      </g>
      <text id="qfMain" x="175" y="97" font-family="Inter,Arial,sans-serif" font-size="75" font-weight="700" letter-spacing="-3" fill="#F5FAF7">QuickForm</text>
      <text id="qfSuite" x="180" y="138" font-family="Inter,Arial,sans-serif" font-size="22" font-weight="600" letter-spacing="8" fill="#34D399">SUITE</text>
      <g id="qfShine" clip-path="url(#qfShineClip)"></g>
    </g>
    <g id="qfFxMove">
      <g id="qfSwirl" fill="none" stroke-linecap="round">
        <circle class="qf-ring qf-fb" cx="72.16" cy="87.16" r="62" stroke="#34D399" stroke-width="3"   pathLength="100" stroke-dasharray="0 100" opacity="0"/>
        <circle class="qf-ring qf-fb" cx="72.16" cy="87.16" r="71" stroke="#49CE99" stroke-width="2.2" pathLength="100" stroke-dasharray="0 100" opacity="0"/>
        <circle class="qf-ring qf-fb" cx="72.16" cy="87.16" r="80" stroke="#F5FAF7" stroke-width="1.4" pathLength="100" stroke-dasharray="0 100" opacity="0"/>
        <circle class="qf-ring qf-fb" cx="72.16" cy="87.16" r="90" stroke="#34D399" stroke-width="1"   pathLength="100" stroke-dasharray="0 100" opacity="0"/>
      </g>
      <g id="qfStreaks" stroke-linecap="round">
        <line class="qf-streak" x1="132" y1="66"  x2="250" y2="66"  stroke="#34D399" stroke-width="2.5" opacity="0"/>
        <line class="qf-streak" x1="140" y1="87"  x2="300" y2="87"  stroke="#F5FAF7" stroke-width="1.6" opacity="0"/>
        <line class="qf-streak" x1="132" y1="108" x2="230" y2="108" stroke="#49CE99" stroke-width="2.5" opacity="0"/>
      </g>
    </g>
  </svg>`;

  // Phiên hiện tại (mỗi lần renderBrowse() tạo một SVG mới)
  let cur = null;

  const fontsReady = document.fonts
    ? Promise.race([
        Promise.all([document.fonts.load('700 75px Inter'), document.fonts.load('600 22px Inter')]),
        new Promise((r) => setTimeout(r, 1500)),
      ]).catch(() => {})
    : Promise.resolve();

  function create(svg, onDone) {
    const $ = (id) => svg.querySelector('#' + id);
    const reduceMotion = QF_CONFIG.respectReducedMotion && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let anims = [], prepared = false, running = false, dead = false, skipped = false, notified = false, timer = 0;
    let mainLetters, suiteLetters, iconOffset, shineSpan;

    function a(el, keyframes, o) {
      const an = el.animate(keyframes, {
        fill: 'both', easing: o.easing || 'linear',
        duration: o.duration / QF_CONFIG.speed, delay: (o.delay || 0) / QF_CONFIG.speed,
      });
      anims.push(an); return an;
    }

    // Tách chữ SVG thành từng ký tự, giữ nguyên vị trí gốc (kể cả letter-spacing)
    function split(textEl) {
      const s = textEl.textContent, pos = [];
      for (let i = 0; i < s.length; i++) pos.push(textEl.getStartPositionOfChar(i));
      const g = document.createElementNS(NS, 'g'), out = [];
      for (let i = 0; i < s.length; i++) {
        if (s[i] === ' ') continue;
        const t = textEl.cloneNode(false);
        t.removeAttribute('id');
        t.setAttribute('x', pos[i].x); t.setAttribute('y', pos[i].y);
        t.setAttribute('letter-spacing', '0');
        t.classList.add('qf-fb');
        t.textContent = s[i];
        g.appendChild(t); out.push(t);
      }
      textEl.replaceWith(g);
      return out;
    }

    function prepare() {
      if (prepared) return; prepared = true;
      mainLetters = split($('qfMain'));
      suiteLetters = split($('qfSuite'));

      const shine = $('qfShine');
      suiteLetters.forEach((l) => { const c = l.cloneNode(true); c.setAttribute('fill', '#F5FAF7'); shine.appendChild(c); });
      const sb = shine.getBBox();
      const bar = $('qfShineBar');
      bar.setAttribute('x', sb.x - 50); bar.setAttribute('y', sb.y - 6); bar.setAttribute('height', sb.height + 12);
      shineSpan = sb.width + 100;

      // Căn viewBox ôm sát logo
      const box = $('qfAll').getBBox(), pad = 12;
      svg.setAttribute('viewBox', `${box.x - pad} ${box.y - pad} ${box.width + pad * 2} ${box.height + pad * 2}`);

      const ib = $('qfIconMove').getBBox();
      iconOffset = (box.x + box.width / 2) - (ib.x + ib.width / 2);
    }

    function finish() {
      running = false;
      try { sessionStorage.setItem(SEEN_KEY, '1'); } catch (e) {}
      if (dead) return;
      // Chữ + nút chỉ hiện một lần
      if (!notified) { notified = true; if (onDone) onDone({ instant: skipped }); }
      // Lặp: logo đứng yên loopEvery ms rồi diễn lại
      if (QF_CONFIG.loop && !reduceMotion) {
        clearTimeout(timer);
        timer = setTimeout(function again() {
          if (dead) return;
          if (document.hidden) { timer = setTimeout(again, 1000); return; } // tab ẩn: chờ
          play();
        }, QF_CONFIG.loopEvery);
      }
    }

    function clear() { anims.forEach((x) => x.cancel()); anims = []; }

    function play(force) {
      const reduce = force !== true && reduceMotion;
      clear();
      prepare();
      running = true;
      svg.classList.remove('qf-wait');
      const FAST = QF_CONFIG.textStyle !== 'soft';
      const T = FAST ? QF_CONFIG.t : Object.assign({}, QF_CONFIG.t, QF_CONFIG.tSoft), E = QF_CONFIG.ease;

      if (reduce) { // Giảm chuyển động: logo chỉ hiện dần rồi đứng yên
        a(svg, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease' });
        whenDone();
        return;
      }

      // 1) Bốn hình tròn bật ra theo chiều kim đồng hồ
      const dots = svg.querySelectorAll('.qf-dot');
      [0, 1, 3, 2].forEach((idx, k) => {
        const d = dots[idx];
        const cx = +d.getAttribute('cx'), cy = +d.getAttribute('cy');
        const dx = (128 - cx) * .9, dy = (128 - cy) * .9;
        const op = +d.getAttribute('opacity');
        a(d, [
          { transform: `translate(${dx}px,${dy}px) scale(0)`, opacity: 0, easing: E.pop },
          { transform: 'translate(0px,0px) scale(1.12)', opacity: op, offset: .6, easing: 'ease-in-out' },
          { transform: 'translate(0px,0px) scale(.97)', opacity: op, offset: .82, easing: 'ease-in-out' },
          { transform: 'translate(0px,0px) scale(1)', opacity: op },
        ], { duration: T.dotDur, delay: T.dotsStart + k * T.dotGap });
      });

      a($('qfCluster'),
        [{ transform: 'rotate(-30deg)' }, { transform: 'rotate(0deg)' }],
        { duration: 800, delay: T.dotsStart, easing: E.inOut });

      // 2) Xoay nhanh 2 vòng, co lại rồi bung ra, kèm vệt gió xoáy
      a($('qfSpin'),
        [{ transform: 'rotate(0deg)' }, { transform: `rotate(${360 * T.spinTurns}deg)` }],
        { duration: T.spinDur, delay: T.spin, easing: 'cubic-bezier(.6,0,.2,1)' });

      a($('qfIconBreathe'),
        [{ transform: 'scale(1)' }, { transform: 'scale(.86)', offset: .5 }, { transform: 'scale(1.06)', offset: .85 }, { transform: 'scale(1)' }],
        { duration: T.spinDur, delay: T.spin, easing: 'ease-in-out' });

      svg.querySelectorAll('.qf-ring').forEach((r, i) => {
        const start = i * 90 + 20;
        a(r, [
          { transform: `rotate(${start}deg)`, strokeDasharray: '0 100', opacity: 0 },
          { strokeDasharray: '34 66', opacity: .9, offset: .35 },
          { strokeDasharray: '18 82', opacity: .55, offset: .75 },
          { transform: `rotate(${start + 760 - i * 60}deg)`, strokeDasharray: '0 100', opacity: 0 },
        ], { duration: T.spinDur + 80, delay: T.spin + i * T.swirlGap, easing: 'cubic-bezier(.45,0,.2,1)' });
      });

      // 3) Icon lao sang trái kèm vệt tốc độ
      const moveKf = [{ transform: `translateX(${iconOffset}px)` }, { transform: 'translateX(0px)' }];
      a($('qfIconMove'), moveKf, { duration: T.slideDur, delay: T.slide, easing: E.slide });
      a($('qfFxMove'), moveKf, { duration: T.slideDur, delay: T.slide, easing: E.slide });

      svg.querySelectorAll('.qf-streak').forEach((s, i) => a(s, [
        { transform: 'scaleX(0)', opacity: 0 },
        { transform: 'scaleX(1)', opacity: .85, offset: .4 },
        { transform: 'scaleX(0)', opacity: 0 },
      ], { duration: T.slideDur + 120, delay: T.slide + 40 + i * 40, easing: 'cubic-bezier(.3,0,.2,1)' }));

      if (FAST) {
        // Chữ bị icon "kéo" ra từ sau lưng, nghiêng + kéo giãn rồi khựng lại
        const edge = $('qfTextEdge');
        mainLetters[0].parentNode.setAttribute('clip-path', 'url(#qfTextClip)');
        suiteLetters[0].parentNode.setAttribute('clip-path', 'url(#qfTextClip)');
        a(edge, moveKf, { duration: T.slideDur, delay: T.slide, easing: E.slide });
        mainLetters.forEach((l, i) => a(l, [
          { transform: 'translateX(-90px) skewX(-28deg) scaleX(1.7)', opacity: 0, easing: 'cubic-bezier(.15,.6,.25,1)' },
          { transform: 'translateX(10px) skewX(8deg) scaleX(.9)', opacity: 1, offset: .55, easing: 'cubic-bezier(.3,0,.3,1)' },
          { transform: 'translateX(-2px) skewX(-2deg) scaleX(1.02)', opacity: 1, offset: .8 },
          { transform: 'translateX(0px) skewX(0deg) scaleX(1)', opacity: 1 },
        ], { duration: T.letterDur, delay: T.letters + i * T.letterGap }));
        // 4) SUITE phóng ra
        suiteLetters.forEach((l, i) => a(l, [
          { transform: 'translateX(-70px) skewX(-25deg)', opacity: 0, easing: 'cubic-bezier(.15,.6,.25,1)' },
          { transform: 'translateX(5px) skewX(6deg)', opacity: 1, offset: .6 },
          { transform: 'translateX(0px) skewX(0deg)', opacity: 1 },
        ], { duration: T.suiteDur, delay: T.suite + i * 34 }));
      } else {
        mainLetters.forEach((l, i) => a(l,
          [{ transform: 'translateY(18px)', opacity: 0 }, { transform: 'translateY(0px)', opacity: 1 }],
          { duration: T.letterDur, delay: T.letters + i * T.letterGap, easing: E.out }));
        suiteLetters.forEach((l, i) => a(l,
          [{ transform: `translateX(${(i - (suiteLetters.length - 1) / 2) * 16}px)`, opacity: 0 },
           { transform: 'translateX(0px)', opacity: 1 }],
          { duration: T.suiteDur, delay: T.suite, easing: E.out }));
      }

      // Vệt sáng quét qua SUITE
      a($('qfShineBar'),
        [{ transform: 'translateX(0px) skewX(-20deg)' }, { transform: `translateX(${shineSpan}px) skewX(-20deg)` }],
        { duration: T.shineDur, delay: T.shine, easing: 'ease-in-out' });

      // 5) Logo đứng yên (giữ trạng thái cuối), không fade-out
      whenDone();
    }

    function whenDone() {
      const list = anims.slice();
      Promise.all(list.map((x) => x.finished)).then(() => {
        if (list[0] !== anims[0]) return; // đã chạy lại giữa chừng
        finish();
      }).catch(() => {});
    }

    // Bỏ qua: nhảy ngay tới logo hoàn chỉnh
    function skipToEnd() {
      if (!running) return;
      skipped = true;
      anims.forEach((x) => x.finish());
    }

    function cancel() { dead = true; running = false; clearTimeout(timer); clear(); }

    svg.addEventListener('click', skipToEnd);
    return { play, skipToEnd, cancel, isRunning: () => running };
  }

  // Nhấn phím bất kỳ (trừ khi đang gõ trong ô nhập) khi intro đang chạy: bỏ qua
  document.addEventListener('keydown', (e) => {
    if (!cur || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '')) return;
    cur.skipToEnd();
  });

  function mount(container, opts = {}) {
    if (cur) { cur.cancel(); cur = null; }
    container.innerHTML = SVG;
    const svg = container.querySelector('svg');
    const inst = create(svg, opts.onDone);
    cur = inst;
    fontsReady.then(() => {
      if (cur !== inst || !svg.isConnected) return; // banner đã bị render lại
      let seen = false;
      try { seen = QF_CONFIG.oncePerSession && sessionStorage.getItem(SEEN_KEY) === '1'; } catch (e) {}
      if (seen) { inst.play(); inst.skipToEnd(); return; } // lần sau: hiện logo tĩnh ngay
      try { sessionStorage.setItem(SEEN_KEY, '1'); } catch (e) {} // rời trang giữa chừng cũng không diễn lại
      requestAnimationFrame(() => { if (cur === inst) inst.play(); });
    });
    return inst;
  }

  return { mount, config: QF_CONFIG };
})();
