/**
 * Bootstrap 5 講義 — 全站腳本
 * 功能：閱讀進度 · 程式碼複製 · 元件初始化 · 深色模式切換
 */
(function () {
  'use strict';

  /* ── 閱讀進度條（動態建立）─────────────────────── */
  const bar = document.createElement('div');
  bar.className = 'reading-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', function () {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop || document.body.scrollTop;
    const total = doc.scrollHeight - doc.clientHeight;
    bar.style.width = total > 0 ? (scrolled / total * 100) + '%' : '0%';
  }, { passive: true });

  /* ── DOMContentLoaded ────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {

    /* Bootstrap Tooltip 全域初始化 */
    document.querySelectorAll('[data-bs-toggle="tooltip"]')
      .forEach(function (el) { new bootstrap.Tooltip(el); });

    /* Bootstrap Popover 全域初始化 */
    document.querySelectorAll('[data-bs-toggle="popover"]')
      .forEach(function (el) { new bootstrap.Popover(el); });

    /* ── 深色 / 淺色模式切換（05-colors.html） ─── */
    var themeBtn = document.getElementById('toggleTheme');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var html   = document.documentElement;
        var isDark = html.getAttribute('data-bs-theme') === 'dark';
        html.setAttribute('data-bs-theme', isDark ? 'light' : 'dark');
        var icon = this.querySelector('i');
        if (icon) {
          icon.className = isDark
            ? 'bi bi-moon-stars-fill me-1'
            : 'bi bi-sun-fill me-1';
        }
        this.textContent = '';
        if (icon) this.prepend(icon);
        this.append(isDark ? '切換深色模式' : '切換淺色模式');
      });
    }

    /* ── Toast 示範按鈕（09-interactive.html） ─── */
    var toastBtn = document.getElementById('demoToastBtn');
    if (toastBtn) {
      toastBtn.addEventListener('click', function () {
        var el = document.getElementById('demoToast');
        if (el) new bootstrap.Toast(el, { delay: 5000 }).show();
      });
    }

    /* ── 程式碼複製按鈕（所有 pre.bs-code） ─────── */
    document.querySelectorAll('pre.bs-code').forEach(function (pre) {
      var btn = document.createElement('button');
      btn.className = 'bs-copy-btn';
      btn.title = '複製程式碼';
      btn.innerHTML = '<i class="bi bi-clipboard"></i>';
      pre.appendChild(btn);

      btn.addEventListener('click', function () {
        var code = pre.innerText.replace(/\n$/, '');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () {
            showCopied(btn, true);
          }).catch(function () {
            fallbackCopy(code, btn);
          });
        } else {
          fallbackCopy(code, btn);
        }
      });
    });

    /* ── 平滑捲動（頁內錨點） ────────────────────── */
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    /* ── 側邊欄目前頁亮起 ────────────────────────── */
    var current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.bs-sidebar-link').forEach(function (link) {
      if (link.getAttribute('href') === current) {
        link.classList.add('active');
      }
    });

  }); /* end DOMContentLoaded */

  /* ── 小工具函式 ──────────────────────────────── */
  function showCopied(btn, ok) {
    btn.innerHTML = ok
      ? '<i class="bi bi-clipboard-check"></i>'
      : '<i class="bi bi-clipboard-x"></i>';
    btn.classList.toggle('copied', ok);
    setTimeout(function () {
      btn.innerHTML = '<i class="bi bi-clipboard"></i>';
      btn.classList.remove('copied');
    }, 2000);
  }

  function fallbackCopy(text, btn) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showCopied(btn, true);
    } catch (_) {
      showCopied(btn, false);
    }
    document.body.removeChild(ta);
  }

})();
