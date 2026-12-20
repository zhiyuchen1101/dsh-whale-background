window.__ModuleLoader__.load({
  id: 'dsh-whale-ocean-glass',
  factory(require) {
    const image = 'url("/dsh-whale-ocean-glass/image.jpg")'
    const css = `
html,
body {
  background: transparent !important;
}

body {
  background-image:
    linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.14)),
    ${image} !important;
  background-size: cover !important;
  background-position: center 42% !important;
  background-repeat: no-repeat !important;
  background-attachment: fixed !important;
  --dsw-alias-label-tertiary: #424b58;
  --dsw-alias-label-caption: #5b6674;
  --dsw-alias-link: #1f55a8;
  --dsw-alias-state-business-primary: #2a62b8;
}

body[data-ds-dark-theme] {
  background-image:
    linear-gradient(180deg, rgba(2, 7, 18, 0.30), rgba(2, 7, 18, 0.46)),
    ${image} !important;
}

/* Dark-mode type refinement (option B): softer primary text plus a slightly
   thicker bold. No extra font is loaded. */
html body[data-ds-dark-theme] {
  --dsw-alias-label-primary: #e3e7ee;
  --dsw-alias-label-primary-dimmed: #d5dbe6;
}

body[data-ds-dark-theme] strong,
body[data-ds-dark-theme] b {
  font-weight: 700;
  -webkit-text-stroke: 0.25px currentColor;
}

[data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_frame"] {
  background: transparent !important;
}

[data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_mainPanel"] {
  background: rgba(255, 255, 255, 0.24) !important;
  backdrop-filter: blur(10px) saturate(1.35) !important;
}

[data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_sidebarCol"] {
  background: rgba(255, 255, 255, 0.50) !important;
  backdrop-filter: blur(22px) saturate(1.4) !important;
  border-right-color: rgba(255, 255, 255, 0.45) !important;
}

[data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_sidebarCol"] [class*="_root"] {
  background: transparent !important;
}

[data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_sidebarCol"] [class*="_scrollFade"] {
  display: none !important;
}

/* Desktop app: the Electron window paints the centre and right tracks with
   the opaque base fill when it needs to cover macOS sidebar vibrancy or the
   Windows caption. Let the wallpaper through there too, exactly as on Web. */
[data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_centerCol"],
[data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_rightbarCol"] {
  background: transparent !important;
}

/* macOS moves the sidebar/centre hairline to the centre column's left edge. */
html[data-platform="darwin"] [data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_centerCol"] {
  border-left-color: rgba(255, 255, 255, 0.45) !important;
}

html[data-platform="darwin"] body[data-ds-dark-theme] [data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_centerCol"] {
  border-left-color: rgba(255, 255, 255, 0.12) !important;
}

/* Windows keeps a web-side caption band above the frame. The native window
   controls overlay is still Electron-owned, but the web band need not paint
   an opaque block over the wallpaper. */
html[data-windows-titlebar] [data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_frame"]::before {
  background: transparent !important;
}

[data-plugin="@deepseek-ai/dsh-client-ui-conversation"] [data-phase] {
  background: transparent !important;
}

[data-composer-card] {
  background: rgba(255, 255, 255, 0.62) !important;
  backdrop-filter: blur(26px) saturate(1.45) !important;
  box-shadow:
    0 14px 40px rgba(10, 30, 70, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.55) !important;
}

[data-phase]:not([data-phase="hero"]) [data-composer-seat] {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.28)) !important;
}

[data-plugin="@deepseek-ai/dsh-client-ui-plugin-manager"] [class*="_pageBar"]::before {
  background: rgba(255, 255, 255, 0.40) !important;
  backdrop-filter: blur(18px) saturate(1.3) !important;
}

[data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_root"][data-expanded] [data-open] [data-disclosure-header] {
  background: rgba(255, 255, 255, 0.45) !important;
  backdrop-filter: blur(14px) saturate(1.3) !important;
}

body[data-ds-dark-theme] [data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_mainPanel"] {
  background: rgba(2, 7, 18, 0.06) !important;
  backdrop-filter: none !important;
}

body[data-ds-dark-theme] [data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_sidebarCol"] {
  background: rgba(6, 12, 26, 0.52) !important;
  border-right-color: rgba(255, 255, 255, 0.12) !important;
}

body[data-ds-dark-theme] [data-composer-card] {
  background: rgba(10, 18, 34, 0.62) !important;
  box-shadow:
    0 14px 40px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;
}

body[data-ds-dark-theme] [data-phase]:not([data-phase="hero"]) [data-composer-seat] {
  background: linear-gradient(180deg, rgba(4, 10, 24, 0), rgba(4, 10, 24, 0.38)) !important;
}

body[data-ds-dark-theme] [data-plugin="@deepseek-ai/dsh-client-ui-plugin-manager"] [class*="_pageBar"]::before {
  background: rgba(4, 10, 24, 0.45) !important;
}

body[data-ds-dark-theme] [data-plugin="@deepseek-ai/dsh-client-ui-layout"] [class$="_root"][data-expanded] [data-open] [data-disclosure-header] {
  background: rgba(6, 12, 26, 0.55) !important;
}
`

    return {
      inject: [],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.dshWhaleBackground = ''
          style.textContent = css
          document.head.appendChild(style)
          return () => style.remove()
        }, 'whale-background: stylesheet')
      },
    }
  },
})
