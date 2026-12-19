/*
 * LEGO WeDo 2.0 / Scratch 3.0 block renderer for model pages.
 * Lazy-loads vendored scratchblocks + locale when near the viewport, translates standard
 * Scratch 3.0 and WeDo 2.0 extension blocks into uk / en / ru / pl / ko, and renders SVG.
 */
(function () {
  'use strict';
  var boxes = document.querySelectorAll('[data-wedo-blocks]');
  if (!boxes.length) return;

  var script = document.currentScript;
  var vendor = (script && script.getAttribute('data-vendor')) || '/lego-catalog/vendor/scratchblocks/';
  var loading = null;

  var WEDO_DICT = {
    uk: [
      ['set light color to \\(([^)]+)\\)', 'встановити колір індикатора ($1)'],
      ['set motor power to \\(([^)]+)\\)', 'встановити потужність мотора ($1)'],
      ['set motor direction to \\[this way v\\]', 'встановити напрям мотора [сюди v]'],
      ['set motor direction to \\[that way v\\]', 'встановити напрям мотора [туди v]'],
      ['turn motor on for \\(([^)]+)\\) seconds', 'увімкнути мотор на ($1) секунд'],
      ['turn motor on', 'увімкнути мотор'],
      ['turn motor off', 'вимкнути мотор'],
      ['when distance < \\(([^)]+)\\)', 'коли відстань < ($1)'],
      ['when tilted \\[up v\\]', 'коли нахилено [вгору v]'],
      ['when tilted \\[down v\\]', 'коли нахилено [вниз v]'],
      ['when tilted \\[left v\\]', 'коли нахилено [ліворуч v]'],
      ['when tilted \\[right v\\]', 'коли нахилено [праворуч v]'],
      ['\\(distance :: wedo\\)', '(відстань :: wedo)'],
      ['play note \\(([^)]+)\\) for \\(([^)]+)\\) beats', 'програти ноту ($1) ($2) тактів']
    ],
    ru: [
      ['set light color to \\(([^)]+)\\)', 'установить цвет индикатора ($1)'],
      ['set motor power to \\(([^)]+)\\)', 'установить мощность мотора ($1)'],
      ['set motor direction to \\[this way v\\]', 'установить направление мотора [сюда v]'],
      ['set motor direction to \\[that way v\\]', 'установить направление мотора [туда v]'],
      ['turn motor on for \\(([^)]+)\\) seconds', 'включить мотор на ($1) секунд'],
      ['turn motor on', 'включить мотор'],
      ['turn motor off', 'выключить мотор'],
      ['when distance < \\(([^)]+)\\)', 'когда расстояние < ($1)'],
      ['when tilted \\[up v\\]', 'когда наклонен [вверх v]'],
      ['when tilted \\[down v\\]', 'когда наклонен [вниз v]'],
      ['when tilted \\[left v\\]', 'когда наклонен [налево v]'],
      ['when tilted \\[right v\\]', 'когда наклонен [направо v]'],
      ['\\(distance :: wedo\\)', '(расстояние :: wedo)'],
      ['play note \\(([^)]+)\\) for \\(([^)]+)\\) beats', 'играть ноту ($1) ($2) тактов']
    ],
    pl: [
      ['set light color to \\(([^)]+)\\)', 'ustaw kolor światła na ($1)'],
      ['set motor power to \\(([^)]+)\\)', 'ustaw moc silnika na ($1)'],
      ['set motor direction to \\[this way v\\]', 'ustaw kierunek silnika na [w tę stronę v]'],
      ['set motor direction to \\[that way v\\]', 'ustaw kierunek silnika na [w tamtą stronę v]'],
      ['turn motor on for \\(([^)]+)\\) seconds', 'włącz silnik na ($1) s'],
      ['turn motor on', 'włącz silnik'],
      ['turn motor off', 'wyłącz silnik'],
      ['when distance < \\(([^)]+)\\)', 'kiedy dystans < ($1)'],
      ['when tilted \\[up v\\]', 'kiedy przechylony [w górę v]'],
      ['when tilted \\[down v\\]', 'kiedy przechylony [w dół v]'],
      ['when tilted \\[left v\\]', 'kiedy przechylony [w lewo v]'],
      ['when tilted \\[right v\\]', 'kiedy przechylony [w prawo v]'],
      ['\\(distance :: wedo\\)', '(dystans :: wedo)'],
      ['play note \\(([^)]+)\\) for \\(([^)]+)\\) beats', 'zagraj nutę ($1) przez ($2) taktów']
    ],
    ko: [
      ['set light color to \\(([^)]+)\\)', '불빛 색을 ($1)번으로 정하기'],
      ['set motor power to \\(([^)]+)\\)', '모터 파워를 ($1)로 정하기'],
      ['set motor direction to \\[this way v\\]', '모터 방향을 [이쪽 v]으로 정하기'],
      ['set motor direction to \\[that way v\\]', '모터 방향을 [저쪽 v]으로 정하기'],
      ['turn motor on for \\(([^)]+)\\) seconds', '모터를 ($1)초 동안 켜기'],
      ['turn motor on', '모터 켜기'],
      ['turn motor off', '모터 끄기'],
      ['when distance < \\(([^)]+)\\)', '거리가 ($1)보다 작을 때'],
      ['when tilted \\[up v\\]', '[위쪽 v]으로 기울어졌을 때'],
      ['when tilted \\[down v\\]', '[아래쪽 v]으로 기울어졌을 때'],
      ['when tilted \\[left v\\]', '[왼쪽 v]으로 기울어졌을 때'],
      ['when tilted \\[right v\\]', '[오른쪽 v]으로 기울어졌을 때'],
      ['\\(distance :: wedo\\)', '(거리 :: wedo)'],
      ['play note \\(([^)]+)\\) for \\(([^)]+)\\) beats', '($1)번 음을 ($2)박자 연주하기']
    ]
  };

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function loadBlocks(lang) {
    if (!loading) {
      loading = loadScript(vendor + 'scratchblocks.min.js').then(function () {
        return lang === 'en' ? null : loadScript(vendor + lang + '.js').catch(function () { return null; });
      });
    }
    return loading;
  }

  function translateWedo(text, lang) {
    var pairs = WEDO_DICT[lang];
    if (!pairs) return text;
    var out = text;
    for (var i = 0; i < pairs.length; i++) {
      out = out.replace(new RegExp(pairs[i][0], 'g'), pairs[i][1]);
    }
    return out;
  }

  function renderBox(box) {
    var pre = box.querySelector('.wedo-blocks-raw');
    if (!pre || pre.getAttribute('data-done')) return;
    var sb = window.scratchblocks;
    var lang = box.getAttribute('data-lang') || 'en';
    var rawText = pre.textContent;
    var doc = sb.parse(rawText, { languages: ['en'] });
    if (lang !== 'en' && sb.allLanguages[lang]) {
      doc.translate(sb.allLanguages[lang]);
      var translated = translateWedo(doc.stringify(), lang);
      doc = sb.parse(translated, { languages: [lang, 'en'] });
    } else if (lang !== 'en') {
      var fallback = translateWedo(rawText, lang);
      doc = sb.parse(fallback, { languages: ['en'] });
    }
    // Style WeDo 2.0 extension blocks in Scratch 3.0 extension green (#0FBD8C)
    var textForSvg = doc.stringify().replace(/:: wedo/g, ':: #0FBD8C');
    doc = sb.parse(textForSvg, { languages: lang === 'en' ? ['en'] : [lang, 'en'] });

    var scale = box.clientWidth >= 600 ? 0.85 : 0.7;
    var svg = sb.newView(doc, { style: 'scratch3', scale: scale }).render();
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', rawText);

    var target = document.createElement('div');
    target.className = 'wedo-blocks-svg';
    target.appendChild(svg);
    pre.setAttribute('data-done', '1');
    pre.hidden = true;
    pre.parentNode.insertBefore(target, pre.nextSibling);
  }

  function wireCopy(box) {
    var btn = box.querySelector('.wedo-copy-btn');
    var pre = box.querySelector('.wedo-blocks-raw');
    if (!btn || !pre) return;
    btn.addEventListener('click', function () {
      var text = pre.textContent.replace(/\s*::\s*wedo\b/g, '').trim();
      var doneLabel = btn.getAttribute('data-copied') || '✓';
      var origLabel = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = doneLabel;
          setTimeout(function () { btn.textContent = origLabel; }, 1600);
        }).catch(function () {});
      }
    });
  }

  function initBox(box) {
    wireCopy(box);
    var lang = box.getAttribute('data-lang') || 'en';
    var go = function () {
      loadBlocks(lang).then(function () { renderBox(box); }).catch(function (e) {
        console.warn('wedo-blocks failed, keeping text fallback', e);
      });
    };
    if (!('IntersectionObserver' in window)) { go(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); go(); }
    }, { rootMargin: '600px 0px' });
    io.observe(box);
  }

  for (var i = 0; i < boxes.length; i++) initBox(boxes[i]);
})();
