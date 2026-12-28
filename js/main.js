(function () {
  'use strict';

  var motionOK = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* 首页插画：鼠标视差（只改 transform，rAF 平滑跟随） */
  var bgDrift = document.getElementById('bg-drift');
  var finePointer = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  if (bgDrift && document.body.classList.contains('is-home') && motionOK && finePointer) {
    var dCurX = 0, dCurY = 0, dTgtX = 0, dTgtY = 0, dRaf = 0;
    var dVW = window.innerWidth, dVH = window.innerHeight;
    var driftPaint = function () {
      dRaf = 0;
      dCurX += (dTgtX - dCurX) * 0.09;
      dCurY += (dTgtY - dCurY) * 0.09;
      if (Math.abs(dTgtX - dCurX) < 0.05) dCurX = dTgtX;
      if (Math.abs(dTgtY - dCurY) < 0.05) dCurY = dTgtY;
      bgDrift.style.transform = 'translate3d(' + dCurX.toFixed(2) + 'px,' + dCurY.toFixed(2) + 'px,0) scale(1.02)';
      if (dCurX !== dTgtX || dCurY !== dTgtY) dRaf = window.requestAnimationFrame(driftPaint);
    };
    var queueDrift = function () { if (!dRaf) dRaf = window.requestAnimationFrame(driftPaint); };
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var ampX = Math.min(9, dVW * 0.006);
      var ampY = Math.min(6, dVH * 0.005);
      dTgtX = -((e.clientX / dVW) - 0.5) * 2 * ampX;
      dTgtY = -((e.clientY / dVH) - 0.5) * 2 * ampY;
      queueDrift();
    }, { passive: true });
    var resetDrift = function () { dTgtX = 0; dTgtY = 0; queueDrift(); };
    document.addEventListener('mouseleave', resetDrift);
    window.addEventListener('blur', resetDrift);
    window.addEventListener('resize', function () {
      dVW = window.innerWidth;
      dVH = window.innerHeight;
    }, { passive: true });
  }

  /* 首页翻页计时器：本站已存在（天 / 时 / 分 / 秒，逐秒翻页） */
  var uptime = document.querySelector('.uptime');
  var uptimeClock = uptime ? uptime.querySelector('.uptime__clock') : null;
  if (uptime && uptimeClock) {
    var sinceMs = Date.parse(uptime.getAttribute('data-since') || '');
    if (isNaN(sinceMs)) sinceMs = Date.now();
    var uptimeTimer = 0;
    var pad2 = function (n) { return n < 10 ? '0' + n : String(n); };

    var flipCardHTML = function (ch) {
      return '<span class="flip__half flip__half--top"><b>' + ch + '</b></span>' +
        '<span class="flip__half flip__half--bottom"><b>' + ch + '</b></span>' +
        '<span class="flip__leaf flip__leaf--top" aria-hidden="true"><b>' + ch + '</b></span>' +
        '<span class="flip__leaf flip__leaf--bottom" aria-hidden="true"><b>' + ch + '</b></span>';
    };
    var makeFlip = function (ch) {
      var el = document.createElement('span');
      el.className = 'flip';
      el.setAttribute('data-value', ch);
      el.innerHTML = flipCardHTML(ch);
      return el;
    };

    /* 把一张牌的所有层收尾到它的 data-value（跳过 / 结束翻页动画时用） */
    var finishDigit = function (card) {
      if (card._uT) { clearTimeout(card._uT); card._uT = 0; }
      if (card._uEnd) { clearTimeout(card._uEnd); card._uEnd = 0; }
      var v = card.getAttribute('data-value');
      card.classList.remove('is-flipping');
      var parts = card.querySelectorAll('.flip__half b, .flip__leaf b');
      for (var i = 0; i < parts.length; i++) parts[i].textContent = v;
    };

    var setDigit = function (card, ch, animate) {
      var old = card.getAttribute('data-value');
      if (old === ch) return;
      if (card._uT || card._uEnd) finishDigit(card);
      card.setAttribute('data-value', ch);
      if (!animate || !motionOK) { finishDigit(card); return; }

      var top = card.querySelector('.flip__half--top b');
      var bot = card.querySelector('.flip__half--bottom b');
      var lTop = card.querySelector('.flip__leaf--top b');
      var lBot = card.querySelector('.flip__leaf--bottom b');
      // 上半片先露出新数字；上翻页叶带旧数字翻走，下翻页叶带新数字翻落盖住旧的下半片
      top.textContent = ch;
      bot.textContent = old;
      lTop.textContent = old;
      lBot.textContent = ch;
      card.classList.remove('is-flipping');
      void card.offsetWidth;
      card.classList.add('is-flipping');
      card._uT = setTimeout(function () { card._uT = 0; bot.textContent = ch; }, 265);
      card._uEnd = setTimeout(function () {
        card._uEnd = 0;
        card.classList.remove('is-flipping');
        lTop.textContent = ch;
        bot.textContent = ch;
      }, 560);
    };

    var uptimeGroups = {};
    Array.prototype.forEach.call(uptimeClock.querySelectorAll('.uptime__group'), function (g) {
      uptimeGroups[g.getAttribute('data-unit')] = g.querySelector('.uptime__digits');
    });

    var setGroup = function (wrap, str, animate) {
      if (!wrap) return;
      // 天数涨到三位数时在最前面补一张牌
      while (wrap.children.length < str.length) wrap.insertBefore(makeFlip('0'), wrap.firstChild);
      var cards = wrap.children;
      for (var i = 0; i < cards.length && i < str.length; i++) setDigit(cards[i], str.charAt(i), animate);
    };

    var paintUptime = function (animate) {
      var diff = Math.max(0, Date.now() - sinceMs);
      var d = Math.floor(diff / 86400000); diff -= d * 86400000;
      var h = Math.floor(diff / 3600000); diff -= h * 3600000;
      var m = Math.floor(diff / 60000); diff -= m * 60000;
      var s = Math.floor(diff / 1000);
      setGroup(uptimeGroups.d, d < 10 ? '0' + d : String(d), animate);
      setGroup(uptimeGroups.h, pad2(h), animate);
      setGroup(uptimeGroups.m, pad2(m), animate);
      setGroup(uptimeGroups.s, pad2(s), animate);
      uptimeClock.setAttribute('aria-label', '本站已存在 ' + d + ' 天 ' + h + ' 小时 ' + m + ' 分 ' + s + ' 秒');
    };

    var nextTick = function () {
      var ms = ((Date.now() - sinceMs) % 1000 + 1000) % 1000;
      clearTimeout(uptimeTimer);
      uptimeTimer = setTimeout(function () {
        paintUptime(true);
        nextTick();
      }, 1000 - ms + 12);
    };

    paintUptime(false); // 先无动画对齐真实时间（静态 HTML 的数字是构建时的）
    nextTick();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        clearTimeout(uptimeTimer);
        uptimeTimer = 0;
      } else if (!uptimeTimer) {
        paintUptime(false);
        nextTick();
      }
    });
    window.addEventListener('pageshow', function () { paintUptime(false); nextTick(); });
  }

  /* 列表卡片：滚入视口时逐张浮现 */
  var revealCards = Array.prototype.slice.call(document.querySelectorAll('.list__items .card'));
  if (motionOK && revealCards.length && 'IntersectionObserver' in window) {
    var revealIO = new IntersectionObserver(function (entries) {
      var shown = entries.filter(function (en) { return en.isIntersecting; }).sort(function (a, b) {
        return a.boundingClientRect.top - b.boundingClientRect.top;
      });
      shown.forEach(function (en, i) {
        var el = en.target;
        revealIO.unobserve(el);
        el.style.setProperty('--rd', (Math.min(i, 5) * 0.06).toFixed(2) + 's');
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () { el.classList.add('is-in'); });
        });
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealCards.forEach(function (card) {
      card.classList.add('is-reveal');
      revealIO.observe(card);
    });
  }

  /* 列表贴纸：只让视口附近的卡片跑呼吸 / 眨眼动画，滚出屏幕即暂停（省合成与解码开销） */
  if (motionOK && 'IntersectionObserver' in window) {
    var liveCards = Array.prototype.slice.call(document.querySelectorAll('.list__items .card'));
    if (liveCards.length) {
      document.documentElement.classList.add('js-live');
      var liveIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          en.target.classList.toggle('is-live', en.isIntersecting);
        });
      }, { rootMargin: '140px 0px' });
      liveCards.forEach(function (card) { liveIO.observe(card); });
    }
  }

  /* 自定义光标：箭头尖端即命中点，贴纸挂在箭尾；按下压扁，松开回弹 */
  var cursor = document.getElementById('cursor');
  if (cursor) {
    var curX = 0, curY = 0, paintedX = -999, paintedY = -999, rafId = 0, cursorOn = false, bounceTimer = 0;

    var paintCursor = function () {
      rafId = 0;
      if (curX === paintedX && curY === paintedY) return;
      paintedX = curX;
      paintedY = curY;
      cursor.style.transform = 'translate3d(' + curX + 'px,' + curY + 'px,0)';
    };

    var showCursor = function () {
      if (cursorOn) return;
      cursorOn = true;
      cursor.classList.add('is-on');
    };

    var hideCursor = function () {
      cursorOn = false;
      cursor.classList.remove('is-on', 'is-press', 'is-bounce');
    };

    var track = function (e) {
      curX = e.clientX;
      curY = e.clientY;
      showCursor();
      if (!rafId) rafId = requestAnimationFrame(paintCursor);
    };

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      track(e);
    }, { passive: true });

    document.addEventListener('pointerover', function (e) {
      if (e.pointerType === 'touch') return;
      track(e);
    });

    document.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch' || e.button !== 0) return;
      clearTimeout(bounceTimer);
      cursor.classList.remove('is-bounce');
      cursor.classList.add('is-press');
    });

    var releaseWink = function () {
      if (!cursor.classList.contains('is-press')) return;
      cursor.classList.remove('is-press');
      clearTimeout(bounceTimer);
      cursor.classList.add('is-bounce');
      bounceTimer = setTimeout(function () {
        cursor.classList.remove('is-bounce');
      }, 560);
    };
    window.addEventListener('pointerup', releaseWink);
    window.addEventListener('pointercancel', releaseWink);

    document.addEventListener('mouseleave', hideCursor);
    window.addEventListener('mouseout', function (e) {
      if (!e.relatedTarget) hideCursor();
    });
    window.addEventListener('blur', hideCursor);

    /* 光标初始化成功后才隐藏系统光标（CSS 里挂在 html.has-cursor 上） */
    document.documentElement.classList.add('has-cursor');
  }

  /* 页面内滚动珠：跟随滚动位置，可拖动 */
  var rail = document.getElementById('scroll-rail');
  var bead = document.getElementById('scroll-bead');
  if (rail && bead) {
    var railTop = 0, railH = 0, beadH = 18, maxScroll = 0;
    var railRaf = 0, dragging = false, dragTop = 0, dragH = 0;

    var updateRail = function () {
      railRaf = 0;
      if (!railH) return;
      var p = maxScroll ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bead.style.transform = 'translate3d(0,' + (p * (railH - beadH)) + 'px,0)';
    };

    var queueRail = function () {
      if (!railRaf) railRaf = window.requestAnimationFrame(updateRail);
    };

    var measureRail = function () {
      maxScroll = Math.max(0, (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight);
      var rect = rail.getBoundingClientRect();
      railTop = rect.top;
      railH = rect.height;
      beadH = bead.offsetHeight || 18;
      var on = maxScroll > 80 && railH > 160;
      rail.classList.toggle('is-on', on);
      if (on) updateRail();
    };

    window.addEventListener('scroll', queueRail, { passive: true });
    window.addEventListener('resize', measureRail);
    window.addEventListener('load', measureRail);
    window.addEventListener('pageshow', measureRail);
    window.setTimeout(measureRail, 300);

    bead.addEventListener('pointerdown', function (e) {
      if (!rail.classList.contains('is-on')) return;
      e.preventDefault();
      measureRail();
      var rect = rail.getBoundingClientRect();
      dragTop = rect.top;
      dragH = rect.height;
      dragging = true;
      bead.classList.add('is-grab');
      try { bead.setPointerCapture(e.pointerId); } catch (err) {}
    });

    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var y = e.clientY - dragTop - beadH / 2;
      y = Math.max(0, Math.min(dragH - beadH, y));
      var p = (dragH - beadH) ? y / (dragH - beadH) : 0;
      bead.style.transform = 'translate3d(0,' + y + 'px,0)';
      window.scrollTo(0, p * maxScroll);
    }, { passive: true });

    var endRailDrag = function () {
      if (!dragging) return;
      dragging = false;
      bead.classList.remove('is-grab');
    };
    window.addEventListener('pointerup', endRailDrag);
    window.addEventListener('pointercancel', endRailDrag);

    measureRail();
  }

  /* 回到顶部 */
  var topBtn = document.querySelector('.to-top');
  if (topBtn) {
    var syncTopBtn = function () {
      topBtn.classList.toggle('is-visible', window.scrollY > 180);
    };
    window.addEventListener('scroll', syncTopBtn, { passive: true });
    syncTopBtn();
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-top]'), function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* 列表页搜索：读取全站索引 search.json，按标题 / 分类 / 标签 / 正文匹配 */
  var input = document.getElementById('search-input');
  var list = document.getElementById('post-list');
  var results = document.getElementById('search-results');
  var hint = document.getElementById('search-hint');
  var sortLinks = Array.prototype.slice.call(document.querySelectorAll('.sort__opt'));
  var indexUrl = results ? results.getAttribute('data-index-url') : '';
  var indexData = null;
  var indexPromise = null;

  var loadIndex = function () {
    if (indexData) return Promise.resolve(indexData);
    if (!indexPromise) {
      indexPromise = fetch(indexUrl, { credentials: 'same-origin' })
        .then(function (res) { return res.json(); })
        .then(function (data) { indexData = data; return data; })
        .catch(function () { indexPromise = null; return []; });
    }
    return indexPromise;
  };

  var snippetOf = function (text, q) {
    var i = text.toLowerCase().indexOf(q);
    if (i < 0) {
      return text.length > 90 ? text.slice(0, 90) + '…' : text;
    }
    var start = Math.max(0, i - 28);
    var end = Math.min(text.length, i + q.length + 56);
    return (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
  };

  var buildResult = function (item, q) {
    var a = document.createElement('a');
    a.className = 'result';
    a.href = item.url;

    var title = document.createElement('span');
    title.className = 'result__title';
    title.textContent = item.title;
    a.appendChild(title);

    var metaText = [item.date, (item.categories || []).join(' · '), (item.tags || []).join(' · ')]
      .filter(Boolean).join('  ·  ');
    if (metaText) {
      var meta = document.createElement('span');
      meta.className = 'result__meta';
      meta.textContent = metaText;
      a.appendChild(meta);
    }

    var snip = document.createElement('span');
    snip.className = 'result__snippet';
    snip.textContent = snippetOf(item.content || '', q);
    a.appendChild(snip);

    return a;
  };

  var scoreOf = function (item, q) {
    var score = 0;
    if ((item.title || '').toLowerCase().indexOf(q) !== -1) score += 30;
    if ((item.categories || []).join(' ').toLowerCase().indexOf(q) !== -1) score += 15;
    if ((item.tags || []).join(' ').toLowerCase().indexOf(q) !== -1) score += 15;
    if ((item.content || '').toLowerCase().indexOf(q) !== -1) score += 10;
    return score;
  };

  var runSearch = function () {
    if (!input || !results || !list) return;
    var q = input.value.trim();

    sortLinks.forEach(function (a) {
      var base = a.getAttribute('data-base');
      a.href = q ? base + '?q=' + encodeURIComponent(q) : base;
    });

    if (!q) {
      results.hidden = true;
      results.textContent = '';
      list.hidden = false;
      if (hint) { hint.hidden = true; hint.textContent = ''; }
      return;
    }

    list.hidden = true;
    results.hidden = false;

    if (hint) { hint.hidden = false; hint.textContent = '搜索中…'; }

    var ql = q.toLowerCase();
    loadIndex().then(function (data) {
      if (input.value.trim() !== q) return;

      var hits = [];
      data.forEach(function (item) {
        var score = scoreOf(item, ql);
        if (score > 0) hits.push({ item: item, score: score });
      });
      hits.sort(function (a, b) {
        return b.score - a.score || (b.item.time || 0) - (a.item.time || 0);
      });

      results.textContent = '';
      if (!hits.length) {
        var empty = document.createElement('p');
        empty.className = 'search-results__empty';
        empty.textContent = '没有找到相关的文章。';
        results.appendChild(empty);
      } else {
        hits.slice(0, 30).forEach(function (hit) {
          results.appendChild(buildResult(hit.item, ql));
        });
      }

      if (hint) { hint.textContent = hits.length ? '找到 ' + hits.length + ' 篇' : '没有匹配的文章'; }
    });
  };

  if (input && results && list) {
    var searchTimer = null;
    input.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(runSearch, 150);
    });
    var preset = new URLSearchParams(window.location.search).get('q');
    if (preset) {
      input.value = preset;
      runSearch();
    }
  }

  /* 排序切换：页内重排（不刷新页面），地址用 pushState 同步，前进 / 后退可还原 */
  var sortReady = sortLinks.length > 0 && list;
  var isAscPath = function (p) { return /\/posts\/asc(\/index\.html)?\/?$/.test(p); };
  var setSortState = function (order) {
    sortLinks.forEach(function (a) {
      var on = a.getAttribute('data-order') === order;
      a.classList.toggle('is-active', on);
      if (on) { a.setAttribute('aria-current', 'true'); } else { a.removeAttribute('aria-current'); }
    });
  };
  var applySort = function (order) {
    if (!sortReady) return;
    var asc = order === 'asc';
    var cards = Array.prototype.slice.call(list.children).filter(function (el) {
      return el.classList && el.classList.contains('card');
    });
    cards.sort(function (a, b) {
      var da = Number(a.getAttribute('data-date')) || 0;
      var db = Number(b.getAttribute('data-date')) || 0;
      return asc ? da - db : db - da;
    });
    var frag = document.createDocumentFragment();
    cards.forEach(function (c) { frag.appendChild(c); });
    list.appendChild(frag);
    setSortState(order);
  };
  if (sortReady) {
    sortLinks.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.defaultPrevented || (e.button && e.button !== 0)) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        var order = a.getAttribute('data-order') === 'asc' ? 'asc' : 'desc';
        e.preventDefault();
        applySort(order);
        var base = a.getAttribute('data-base');
        var q = input ? input.value.trim() : '';
        var next = q ? base + '?q=' + encodeURIComponent(q) : base;
        try { window.history.pushState({ sort: order }, '', next); } catch (err) {}
      });
    });
    window.addEventListener('popstate', function () {
      applySort(isAscPath(window.location.pathname) ? 'asc' : 'desc');
      if (input) {
        var q = new URLSearchParams(window.location.search).get('q') || '';
        if ((input.value.trim() || '') !== q) {
          input.value = q;
          runSearch();
        }
      }
    });
  }

  /* 「返回上级」：有同源来源页时回退到上一页，否则走 href 兜底 */
  var backLinks = document.querySelectorAll('[data-back-history="true"]');
  Array.prototype.forEach.call(backLinks, function (link) {
    link.addEventListener('click', function (e) {
      var ref = document.referrer;
      if (ref && ref.indexOf(window.location.origin) === 0 && window.history.length > 1) {
        e.preventDefault();
        window.history.back();
      }
    });
  });

  /* 文章目录：从正文 h2 / h3 生成，滚动时高亮 */
  var content = document.querySelector('.post__content');
  var toc = document.getElementById('toc');
  var tocList = document.getElementById('toc-list');
  if (content && toc && tocList) {
    var heads = Array.prototype.slice.call(content.querySelectorAll('h2, h3'));
    if (heads.length >= 2) {
      heads.forEach(function (h, i) {
        if (!h.id) h.id = 'h-' + i;
        var li = document.createElement('li');
        if (h.tagName === 'H3') li.className = 'is-sub';
        var a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        tocList.appendChild(li);
      });
      toc.hidden = false;

      var links = Array.prototype.slice.call(tocList.querySelectorAll('a'));
      var setActive = function () {
        var idx = 0;
        heads.forEach(function (h, i) {
          if (h.getBoundingClientRect().top <= 120) idx = i;
        });
        links.forEach(function (a, i) {
          a.classList.toggle('is-active', i === idx);
        });
      };
      window.addEventListener('scroll', setActive, { passive: true });
      setActive();

      links.forEach(function (a) {
        a.addEventListener('click', function (e) {
          var target = document.getElementById(a.getAttribute('href').slice(1));
          if (!target) return;
          e.preventDefault();
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - 24,
            behavior: 'smooth'
          });
        });
      });
    }
  }
})();
