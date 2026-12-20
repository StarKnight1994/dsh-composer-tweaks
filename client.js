window.__ModuleLoader__.load({
  id: 'dsh-composer-tweaks',
  factory: function (require) {
    var module = { exports: {} }
    var exports = module.exports
    var STYLE_ID = 'dsh-composer-tweaks-style'
    var WHALE_SVG = '<svg class="dsh-cmt-whale" viewBox="0 0 23.16 17.04" fill="none" aria-hidden="true"><path d="M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z" fill="currentColor"></path></svg>'
    var WHALE_D = (WHALE_SVG.match(/<path d="([^"]+)"/) || [])[1] || ''
    // 上层蓝色鲸鱼 = 纯蓝底 + 两股反向流动的波浪（水纹）。波浪用 clipPath 裁进鲸鱼轮廓，
    // 只在鱼身内部可见；波浪周期 14（q 3.5 ± 7 0 各一段，8 段 → 56 宽），平移动画刚好无缝循环。
    var WAVE_BAND_D = 'M-28 14.4 q 3.5 -2.2 7 0 t 7 0 t 7 0 t 7 0 t 7 0 t 7 0 t 7 0 t 7 0 L 28 18 L -28 18 Z'
    var WAVE_LINE_A = 'M-14 10.8 q 3.5 -1.9 7 0 t 7 0 t 7 0 t 7 0 t 7 0 t 7 0 t 7 0 t 7 0'
    var WAVE_LINE_B = 'M-14 6.8 q 3.5 -1.6 7 0 t 7 0 t 7 0 t 7 0 t 7 0 t 7 0 t 7 0 t 7 0'
    var WHALE_FILL_SVG = '<svg class="dsh-cmt-whale dsh-cmt-whale-blue" viewBox="0 0 23.16 17.04" fill="none" aria-hidden="true">'
      + '<defs><clipPath id="dsh-cmt-whale-clip"><path d="' + WHALE_D + '"></path></clipPath></defs>'
      + '<g clip-path="url(#dsh-cmt-whale-clip)">'
      + '<rect x="0" y="0" width="23.16" height="17.04" fill="#4d6bfe"></rect>'
      + '<g class="dsh-cmt-wave-band"><path d="' + WAVE_BAND_D + '" fill="rgba(255,255,255,0.17)"></path></g>'
      + '<g class="dsh-cmt-wave-line"><path d="' + WAVE_LINE_A + '" stroke="rgba(255,255,255,0.55)" stroke-width="0.9" stroke-linecap="round"></path><path d="' + WAVE_LINE_B + '" stroke="rgba(255,255,255,0.34)" stroke-width="0.8" stroke-linecap="round"></path></g>'
      + '</g></svg>'
    var CSS = [
      '/* hide composer permission dropdown (always full access) */',
      '[data-composer-card] [data-slot="conversation.input.permission"]{display:none !important}',
      '/* compact model trigger: whale icon whose color fill shows reasoning effort 1/3-3/3; original children hidden, menu behavior untouched */',
      '[data-composer-card] [data-slot="conversation.input.model"] button[data-dsh-composer-model]{gap:4px !important;padding-left:7px !important;padding-right:7px !important;min-width:0 !important}',
      '[data-composer-card] [data-slot="conversation.input.model"] button[data-dsh-composer-model] > :not(.dsh-cmt-model){display:none !important}',
      '.dsh-cmt-model{display:inline-flex;align-items:center;justify-content:center;line-height:1;pointer-events:none;white-space:nowrap}',
      '.dsh-cmt-whale-wrap{position:relative;display:inline-block;width:22px;height:16px;flex:none}',
      '.dsh-cmt-whale-wrap > .dsh-cmt-whale{position:absolute;left:0;top:0;display:block;width:22px;height:16px;color:var(--dsw-alias-label-tertiary,#adb2b8);opacity:.38}',
      '.dsh-cmt-whale-fill{position:absolute;left:0;top:0;width:22px;height:16px;overflow:hidden;color:#4d6bfe;clip-path:inset(100% 0 0 0);transition:clip-path .18s ease}',
      '.dsh-cmt-whale-fill > .dsh-cmt-whale{display:block;width:22px;height:16px;color:#4d6bfe}',
      '/* 蓝色鱼身内的水纹：波浪带向右缓慢流动，细波纹反向流动，两层不同速度形成水波荡漾感 */',
      '.dsh-cmt-whale-fill .dsh-cmt-wave-band,.dsh-cmt-whale-fill .dsh-cmt-wave-line{will-change:transform}',
      '.dsh-cmt-wave-band{animation:dsh-cmt-wave-flow 2.1s linear infinite}',
      '.dsh-cmt-wave-line{animation:dsh-cmt-wave-flow 3.4s linear infinite reverse}',
      '@keyframes dsh-cmt-wave-flow{from{transform:translateX(0)}to{transform:translateX(14px)}}',
      '@media (prefers-reduced-motion:reduce){.dsh-cmt-wave-band,.dsh-cmt-wave-line{animation:none}}',
    ].join('\n')
    var observer = null
    var raf = 0
    // 推理等级 → 进度档位（1/3、2/3、3/3）。当前 DSH 为 Low / High / Max 三档：
    // Low→1/3，High→2/3，Max→3/3；从下往上填充（液位/电量式），未填部分显示灰色，不再显示 L/H/M 字母。
    // 其他模型若出现不同的等级名，按最接近的档位归一（图标兼容性后续再补）。
    function effortLevel(raw) {
      var s = String(raw || '').trim().toLowerCase()
      if (!s) return 0
      if (s === 'low' || s === 'l' || s === 'minimal' || s === 'min' || s === 'light') return 1
      if (s === 'medium' || s === 'med' || s === 'm' || s === 'normal' || s === 'default') return 2
      if (s === 'high' || s === 'h') return 2
      if (s === 'max' || s === 'maximum' || s === 'xhigh' || s === 'x' || s === 'highest' || s === 'ultra') return 3
      return 0
    }
    function progressPct(level) {
      if (level <= 0) return 0
      if (level >= 3) return 100
      return Math.round((level / 3) * 10000) / 100
    }
    function decorateButton(btn) {
      var effortEl = null
      var children = btn.children
      for (var i = 0; i < children.length; i++) {
        var c = children[i]
        if (c.classList && c.classList.contains('dsh-cmt-model')) continue
        var cls = typeof c.className === 'string' ? c.className : ''
        if (/triggerEffort/.test(cls)) { effortEl = c; break }
      }
      if (!effortEl) {
        for (var k = 0; k < children.length; k++) {
          var c2 = children[k]
          if (c2.classList && c2.classList.contains('dsh-cmt-model')) continue
          var t = (c2.textContent || '').trim()
          if (/^(low|medium|high|max|minimal|xhigh)$/i.test(t)) { effortEl = c2; break }
        }
      }
      var raw = effortEl ? (effortEl.textContent || '').trim() : ''
      var level = effortLevel(raw)
      var flag = level ? 'effort' : 'plain'
      if (btn.getAttribute('data-dsh-composer-model') !== flag) btn.setAttribute('data-dsh-composer-model', flag)
      var badges = btn.querySelectorAll(':scope > .dsh-cmt-model')
      var badge = badges[0] || null
      for (var j = 1; j < badges.length; j++) badges[j].remove()
      if (!badge) {
        badge = document.createElement('span')
        badge.className = 'dsh-cmt-model'
        badge.setAttribute('data-dsh-cmt-model', '')
        badge.setAttribute('aria-hidden', 'true')
        badge.innerHTML = '<span class="dsh-cmt-whale-wrap">' + WHALE_SVG + '<span class="dsh-cmt-whale-fill">' + WHALE_FILL_SVG + '</span></span>'
        btn.appendChild(badge)
      }
      var wrap = badge.querySelector('.dsh-cmt-whale-wrap')
      var fillEl = badge.querySelector('.dsh-cmt-whale-fill')
      var pct = progressPct(level)
      if (fillEl) {
        var clip = 'inset(' + (100 - pct) + '% 0 0 0)'
        if (fillEl.style.clipPath !== clip) fillEl.style.clipPath = clip
      }
      if (wrap) {
        if (wrap.getAttribute('data-level') !== String(level)) wrap.setAttribute('data-level', String(level))
        if (wrap.getAttribute('data-pct') !== String(pct)) wrap.setAttribute('data-pct', String(pct))
      }
      var tip = level ? ('推理强度：' + raw + '（' + level + '/3）· 点击切换模型/等级') : '点击选择模型'
      if (badge.getAttribute('title') !== tip) badge.setAttribute('title', tip)
    }
    function decorate() {
      var buttons = document.querySelectorAll('[data-composer-card] [data-slot="conversation.input.model"] button')
      for (var i = 0; i < buttons.length; i++) decorateButton(buttons[i])
    }
    function schedule() {
      if (raf) return
      raf = window.requestAnimationFrame(function () { raf = 0; decorate() })
    }
    function start() {
      var style = document.getElementById(STYLE_ID)
      if (!style) {
        style = document.createElement('style')
        style.id = STYLE_ID
        style.textContent = CSS
        document.head.appendChild(style)
      }
      decorate()
      if (!observer && document.body) {
        observer = new MutationObserver(schedule)
        observer.observe(document.body, { subtree: true, childList: true, characterData: true })
      }
      return function cleanup() {
        if (observer) { observer.disconnect(); observer = null }
        if (raf) { window.cancelAnimationFrame(raf); raf = 0 }
        var st = document.getElementById(STYLE_ID); if (st) st.remove()
        var badges = document.querySelectorAll('.dsh-cmt-model'); for (var i = 0; i < badges.length; i++) badges[i].remove()
        var btns = document.querySelectorAll('button[data-dsh-composer-model]'); for (var j = 0; j < btns.length; j++) btns[j].removeAttribute('data-dsh-composer-model')
      }
    }
    function apply(ctx) {
      var cleanup = start()
      try { if (ctx && typeof ctx.effect === 'function') ctx.effect(function () { return cleanup }) } catch (e) {}
    }
    exports.inject = []
    exports.apply = apply
    return module.exports
  },
})
