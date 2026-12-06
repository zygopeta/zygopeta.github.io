/* ============================================================
 * 全站统一组件 · site-ui.js
 *   1) 所有子页面左下角注入统一的「← 返回主站」悬浮胶囊
 *   2) 把页面里零散的旧返回链接文案统一为「← 返回主站」
 *   3) 隐藏 c-learner 页自带的旧浮动按钮，避免双按钮
 * 六级单词按钮由同目录的 cet6.js 提供，两行脚本一起引入即可。
 *
 * 用法（放在 </body> 前）：
 *   <script src="site-ui.js"></script>
 *   <script src="cet6.js"></script>
 * 子目录（如 manuscript/）用 ../ 前缀。
 * 首页（index.html）自动不显示返回按钮。
 * ============================================================ */
(function () {
  "use strict";
  if (window.__SITE_UI_LOADED__) return;
  window.__SITE_UI_LOADED__ = 1;

  /* 用脚本自身的 URL 推出站点根：子目录页面也能正确回主站 */
  var cur = document.currentScript;
  var base = (cur && cur.src) ? cur.src.replace(/site-ui\.js.*$/, "") : "";
  var HOME = base + "index.html";

  var rootPath = "/";
  try { if (base) rootPath = new URL(base).pathname; } catch (e) {}
  var path = location.pathname;
  var isHome = (path === rootPath || path === rootPath + "index.html");

  /* ---------- 统一样式（自带色值，不依赖页面 CSS 变量） ---------- */
  var CSS = [
    '.wb-home{position:fixed;left:16px;bottom:18px;z-index:99999;',
    '  display:inline-flex;align-items:center;gap:7px;',
    '  height:40px;padding:0 16px;border-radius:999px;border:0;',
    '  background:linear-gradient(135deg,#3563e9,#7c3aed);color:#fff!important;',
    '  font:700 13px/1 -apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;',
    '  letter-spacing:.02em;text-decoration:none!important;white-space:nowrap;',
    '  box-shadow:0 8px 24px -8px rgba(53,86,224,.6);cursor:pointer;',
    '  transition:transform .16s ease,box-shadow .16s ease,filter .16s ease}',
    '.wb-home:hover{transform:translateY(-2px);filter:brightness(1.07);',
    '  box-shadow:0 12px 28px -8px rgba(53,86,224,.72)}',
    '.wb-home .wb-ar{font-size:15px;font-weight:400;line-height:1}',
    /* c-learner 自带的浮动按钮与全站统一按钮重复，收掉 */
    'button#cetFab{display:none!important}',
    '@media (max-width:640px){',
    '  .wb-home{left:12px;bottom:14px;height:37px;padding:0 13px;font-size:12.5px}',
    '}',
    '@media print{.wb-home{display:none!important}}'
  ].join("\n");
  var st = document.createElement("style");
  st.id = "wb-site-ui-css";
  st.textContent = CSS;
  (document.head || document.documentElement).appendChild(st);

  /* ---------- 页面内旧返回链接：只统一文案，不改颜色/字号 ---------- */
  function normalizeLinks() {
    var as = document.querySelectorAll("a[href]");
    for (var i = 0; i < as.length; i++) {
      var a = as[i], h = a.getAttribute("href") || "";
      if (!/(^|\/)index\.html$/.test(h)) continue;       /* 只处理指向主站首页的链接 */
      var t = (a.textContent || "").trim();
      if (!/返回|博客|首页|主站|←/.test(t)) continue;      /* 站名 / 栏目名保持原样 */
      a.classList.add("wb-legacy");
      a.textContent = "← 返回主站";
    }
  }

  /* ---------- 注入统一「返回主站」悬浮按钮 ---------- */
  function addHome() {
    if (isHome) return;
    var a = document.createElement("a");
    a.className = "wb-home";
    a.href = HOME;
    a.setAttribute("aria-label", "返回主站");
    a.innerHTML = '<span class="wb-ar">←</span><span>返回主站</span>';
    document.body.appendChild(a);
  }

  function boot() { normalizeLinks(); addHome(); }
  if (document.body) boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
