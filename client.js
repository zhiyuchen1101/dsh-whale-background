window.__ModuleLoader__.load({
  id: 'dsh-whale-ocean-glass',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'whaleBackground'
    const ROW_ID = 'whale-background'
    const ROW_CONFIG_KEY = 'dsh-whale-ocean-glass#whale-background'
    const BASE = '/dsh-whale-ocean-glass'
    const DEFAULT_IMAGE = '2'
    const WALLPAPER_IDS = ['1', '2', '3', '4', '5', '6', '7']
    const WALLPAPER_VAR = '--dsh-whale-wallpaper'

    const locale = {
      zh: {
        summary: '在下方选一张蓝鲸照片，点选即可替换整个 DSH 界面的背景。',
        pickerTitle: '选择壁纸',
        pickerHint: '点选后立即生效，并保存在当前 DSH 配置中。',
        photoName: '蓝鲸 {number}',
        choose: '选择{name} 作为背景',
        currentLabel: '当前：{name}',
        saved: '已保存',
        saving: '保存中…',
        saveFailed: '保存失败，请重试',
        unavailable: '当前 DSH 版本没有提供可保存的插件配置。',
        loading: '正在读取当前选择…',
        readOnly: '当前配置不可修改。',
      },
      en: {
        summary: 'Pick one of the blue-whale photos below; a click replaces the background across the DSH interface.',
        pickerTitle: 'Choose a wallpaper',
        pickerHint: 'Your pick applies immediately and is saved to this DSH profile.',
        photoName: 'Blue whale {number}',
        choose: 'Use {name} as the background',
        currentLabel: 'Current: {name}',
        saved: 'Saved',
        saving: 'Saving…',
        saveFailed: 'Could not save. Try again.',
        unavailable: 'This DSH version does not expose a configurable plugin field.',
        loading: 'Reading your current choice…',
        readOnly: 'This configuration is read-only.',
      },
    }

    function imageId(value) {
      return WALLPAPER_IDS.includes(value) ? value : DEFAULT_IMAGE
    }

    function wallpaperUrl(id) {
      return `${BASE}/wallpapers/${id}.jpg`
    }

    function thumbnailUrl(id) {
      return `${BASE}/thumbs/${id}.jpg`
    }

    const css = `
html,
body {
  background: transparent !important;
}

body {
  background-image:
    linear-gradient(180deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.14)),
    var(--dsh-whale-wallpaper, url("/dsh-whale-ocean-glass/image.jpg")) !important;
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
    var(--dsh-whale-wallpaper, url("/dsh-whale-ocean-glass/image.jpg")) !important;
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

/* Wallpaper picker shown on the plugin row's configuration page. */
.dsh-whale-picker {
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  min-width: 0;
}

.dsh-whale-picker__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 6px 16px;
}

.dsh-whale-picker__heading {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.dsh-whale-picker__title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.dsh-whale-picker__hint {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-whale-picker__current {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-whale-picker__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
}

.dsh-whale-picker__item {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-width: 0;
  padding: 0;
  overflow: hidden;
  color: inherit;
  font: inherit;
  text-align: left;
  background: var(--dsw-alias-bg-layer-2);
  border: 1.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-md, 12px);
  cursor: pointer;
  transition:
    transform 0.16s ease,
    border-color 0.16s ease,
    box-shadow 0.16s ease;
}

@media (hover: hover) {
  .dsh-whale-picker__item[data-ready="true"]:hover {
    transform: translateY(-1px);
    border-color: var(--dsw-alias-label-caption);
    box-shadow: 0 6px 18px rgba(3, 18, 46, 0.18);
  }

  .dsh-whale-picker__item[data-ready="true"]:hover img {
    transform: scale(1.035);
  }
}

.dsh-whale-picker__item:has(input:focus-visible) {
  outline: 2px solid var(--dsw-alias-state-business-primary);
  outline-offset: 2px;
}

.dsh-whale-picker__item[data-selected="true"] {
  border-color: var(--dsw-alias-state-business-primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary) 30%, transparent);
}

.dsh-whale-picker__item:has(input:disabled) {
  opacity: 0.6;
  cursor: default;
}

.dsh-whale-picker__input {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  white-space: nowrap;
  border: 0;
  clip: rect(0 0 0 0);
  clip-path: inset(50%);
}

.dsh-whale-picker__item img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: #0b315d;
  transition: transform 0.35s ease;
}

.dsh-whale-picker__caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 12px 10px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.dsh-whale-picker__check {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--dsw-alias-state-business-primary);
  color: #fff;
  visibility: hidden;
}

.dsh-whale-picker__item[data-selected="true"] .dsh-whale-picker__check {
  visibility: visible;
}

.dsh-whale-picker__notice,
.dsh-whale-picker__status {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}

.dsh-whale-picker__status[data-tone="error"] {
  color: var(--dsw-alias-state-error-primary);
}

@media (prefers-reduced-motion: reduce) {
  .dsh-whale-picker__item,
  .dsh-whale-picker__item img {
    transition: none;
  }
}
`

    function CheckMark() {
      return h(
        'svg',
        {
          viewBox: '0 0 16 16',
          width: 12,
          height: 12,
          fill: 'none',
          'aria-hidden': true,
        },
        h('path', {
          d: 'M3.2 8.3l3 3 6.6-7',
          stroke: 'currentColor',
          strokeWidth: 2,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      )
    }

    function WallpaperPicker(props) {
      const { t, view, configForm } = props
      const [, forceUpdate] = React.useReducer((value) => value + 1, 0)
      const [busy, setBusy] = React.useState(false)
      const [message, setMessage] = React.useState(null)

      React.useEffect(
        () => (configForm === undefined ? undefined : configForm.subscribe(forceUpdate)),
        [configForm],
      )

      if (view === 'summary') return t('summary')

      const snapshot = configForm === undefined ? undefined : configForm.getSnapshot()

      if (snapshot === undefined || snapshot.status === 'loading') {
        return h(
          'div',
          { className: 'dsh-whale-picker' },
          h('p', { className: 'dsh-whale-picker__notice', role: 'status' }, t('loading')),
        )
      }

      if (snapshot.status === 'unavailable') {
        return h(
          'div',
          { className: 'dsh-whale-picker' },
          h('p', { className: 'dsh-whale-picker__notice', role: 'status' }, t('unavailable')),
        )
      }

      const selectedId = imageId(snapshot.value && snapshot.value.image)
      const writable = snapshot.writable === true
      const canPick = writable && !busy
      const selectedName = t('photoName', { number: selectedId.padStart(2, '0') })

      async function choose(id) {
        if (!canPick || id === selectedId) return
        setBusy(true)
        setMessage(null)
        try {
          const accepted = await configForm.mutate(
            [{ op: 'set', path: ['image'], value: id }],
            snapshot.revision,
          )
          setMessage(accepted === false ? 'error' : 'saved')
        } catch {
          setMessage('error')
        } finally {
          setBusy(false)
        }
      }

      const statusKey = busy
        ? 'saving'
        : message === 'saved'
          ? 'saved'
          : message === 'error'
            ? 'saveFailed'
            : writable
              ? null
              : 'readOnly'
      const status = statusKey === null
        ? null
        : h(
            'p',
            {
              className: 'dsh-whale-picker__status',
              role: 'status',
              'aria-live': 'polite',
              'data-tone': statusKey === 'saveFailed' ? 'error' : undefined,
            },
            t(statusKey),
          )

      const cards = WALLPAPER_IDS.map((id) => {
        const name = t('photoName', { number: id.padStart(2, '0') })
        const selected = id === selectedId
        return h(
          'label',
          {
            key: id,
            className: 'dsh-whale-picker__item',
            'data-ready': canPick ? 'true' : 'false',
            'data-selected': selected ? 'true' : 'false',
          },
          h('input', {
            type: 'radio',
            name: 'dsh-whale-wallpaper',
            value: id,
            checked: selected,
            disabled: !writable,
            className: 'dsh-whale-picker__input',
            'aria-label': t('choose', { name }),
            onChange: () => {
              choose(id).catch(() => {
                setMessage('error')
                setBusy(false)
              })
            },
          }),
          h('img', {
            src: thumbnailUrl(id),
            alt: '',
            width: 640,
            height: 480,
            loading: 'lazy',
            decoding: 'async',
            draggable: false,
          }),
          h(
            'span',
            { className: 'dsh-whale-picker__caption' },
            h('span', null, name),
            h('span', { className: 'dsh-whale-picker__check', 'aria-hidden': true }, h(CheckMark)),
          ),
        )
      })

      return h(
        'div',
        { className: 'dsh-whale-picker' },
        h(
          'div',
          { className: 'dsh-whale-picker__head' },
          h(
            'div',
            { className: 'dsh-whale-picker__heading' },
            h('h3', { className: 'dsh-whale-picker__title' }, t('pickerTitle')),
            h('p', { className: 'dsh-whale-picker__hint' }, t('pickerHint')),
          ),
          h('span', { className: 'dsh-whale-picker__current' }, t('currentLabel', { name: selectedName })),
        ),
        h(
          'div',
          {
            className: 'dsh-whale-picker__grid',
            role: 'radiogroup',
            'aria-label': t('pickerTitle'),
            'aria-busy': busy ? 'true' : 'false',
          },
          cards,
        ),
        status,
      )
    }

    return {
      inject: ['slots', 'locale', 'configForms'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, locale), 'whale-background: dictionaries')

        const configForm = ctx.configForms.get(ROW_ID)

        ctx.effect(() => {
          const style = document.createElement('style')
          style.dataset.dshWhaleBackground = ''
          style.textContent = css
          document.head.appendChild(style)
          return () => style.remove()
        }, 'whale-background: stylesheet')

        ctx.effect(() => {
          const root = document.documentElement
          let currentUrl = null
          const sync = () => {
            const snapshot = configForm.getSnapshot()
            if (snapshot.status !== 'ready') {
              if (currentUrl !== null) {
                currentUrl = null
                root.style.removeProperty(WALLPAPER_VAR)
              }
              return
            }
            const url = wallpaperUrl(imageId(snapshot.value && snapshot.value.image))
            if (url === currentUrl) return
            currentUrl = url
            root.style.setProperty(WALLPAPER_VAR, `url("${url}")`)
          }
          sync()
          const dispose = configForm.subscribe(sync)
          return () => {
            dispose()
            root.style.removeProperty(WALLPAPER_VAR)
          }
        }, 'whale-background: selected image')

        ctx.effect(
          () =>
            ctx.configForms.whileServed([ROW_ID], () =>
              ctx.slots.inject('plugins.row.config', () =>
                ctx.slots.register(
                  {
                    name: 'plugins.row.config',
                    key: ROW_CONFIG_KEY,
                    locale: NS,
                    inject: () => ({ configForm }),
                  },
                  WallpaperPicker,
                ),
              ),
            ),
          'whale-background: wallpaper picker',
        )
      },
    }
  },
})
