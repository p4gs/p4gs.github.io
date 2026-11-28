/** One theme-independent disclosure. Native links and opening work without JS. */
export const THEME_PICKER_CSS = `
body { padding-block-end: var(--theme-clearance, calc(70px + env(safe-area-inset-bottom, 0px))); }
#site-theme-picker {
  --theme-edge: 12px;
  position: fixed; z-index: 10000;
  inset-inline-end: max(var(--theme-edge), env(safe-area-inset-right, 0px));
  inset-block-end: max(var(--theme-edge), env(safe-area-inset-bottom, 0px));
  color: #f7f9fb; color-scheme: dark; direction: ltr;
  font: 400 14px/1.4 system-ui, sans-serif;
  letter-spacing: normal; text-transform: none; isolation: isolate;
}
#site-theme-picker *, #site-theme-picker *::before { box-sizing: border-box; }
#site-theme-picker > summary {
  display: flex; align-items: center; gap: 10px; width: max-content; margin-inline-start: auto;
  min-block-size: 44px; padding: 8px 12px; list-style: none; cursor: pointer;
  background: #17212c; color: #f7f9fb; border: 1px solid #526577; border-radius: 9px;
}
#site-theme-picker > summary::-webkit-details-marker { display: none; }
#site-theme-picker > summary:hover { background: #233242; }
#site-theme-picker :is(summary, a):focus-visible { outline: 2px solid #9edcff; outline-offset: 2px; }
#site-theme-picker .tp-icon { flex: none; inline-size: 16px; block-size: 16px; }
#site-theme-picker .tp-current { color: #b9cedd; border-inline-start: 1px solid #526577; padding-inline-start: 10px; }
#site-theme-picker[open] .tp-caret { transform: rotate(180deg); }
#site-theme-picker > .tp-panel {
  position: absolute; inset-inline-end: 0; inset-block-end: calc(100% + 8px);
  inline-size: min(292px, calc(100vw - 28px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
  max-block-size: min(470px, calc(100dvh - 88px - env(safe-area-inset-bottom, 0px)));
  overflow: auto; overscroll-behavior: contain; padding: 10px;
  background: #17212c; color: #f7f9fb; border: 1px solid #526577; border-radius: 12px;
}
#site-theme-picker:not([open]) > .tp-panel { display: none; }
#site-theme-picker .tp-group { display: grid; gap: 2px; margin: 0; padding: 0; }
#site-theme-picker .tp-group + .tp-group { margin-block-start: 10px; padding-block-start: 8px; border-block-start: 1px solid #526577; }
#site-theme-picker .tp-heading {
  margin: 0; padding: 4px 9px; color: #b9cedd; font: 600 12px/1.4 system-ui, sans-serif;
}
#site-theme-picker a {
  margin: 0; min-block-size: 44px; display: flex; align-items: center; justify-content: space-between;
  gap: 6px; padding: 6px 9px; border-radius: 6px; color: #f7f9fb; font: inherit; text-decoration: none;
}
#site-theme-picker a:hover, #site-theme-picker a[aria-current="true"] { background: #283b4d; color: #f7f9fb; }
#site-theme-picker .tp-selected { color: #c5e7ff; font-size: 12px; }
`;
