/* Crystallography & Diffraction Suite — shared theme color palette switcher (zero dependencies) */
(() => {
  'use strict';

  const PALETTE_KEY = 'jliu-suite-palette';
  const DEFAULT_ID = 'mineral-jade';

  const hexRgb = h => {
    const n = parseInt(String(h || '').replace('#', ''), 16);
    return Number.isNaN(n) ? [8, 121, 110] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const rgbaOf = (h, a) => { const [r, g, b] = hexRgb(h); return `rgba(${r}, ${g}, ${b}, ${a})`; };
  const mixHex = (a, b, t) => {
    const [r1, g1, b1] = hexRgb(a), [r2, g2, b2] = hexRgb(b);
    const c = (x, y) => Math.round(x + (y - x) * t).toString(16).padStart(2, '0');
    return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`;
  };
  const lumOf = h => {
    const s = hexRgb(h).map(v => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const PALETTES = [
    // Default (original Mineral Jade)
    {
      id: 'mineral-jade', group: 'default', name: 'Default (Mineral Jade)', surface: 'light', plotMode: 'dark',
      swatches: ['#f5f6f5', '#192f43', '#08796e', '#50d4ba', '#ffd166'],
      trace: '#50d4ba', peak: '#ffd166', beam: '#ff9566', sphere: '#56cfe1',
      detBg: '#0b1725', detGrid: '#243b50', detDot: '#ffdf91',
      vars: {
        '--paper': '#f5f6f5', '--band': '#ffffff', '--sheet': '#ffffff', '--paper-2': '#eaf0f3',
        '--line': '#dce3e7', '--line-strong': '#b8c6cf',
        '--ink': '#17283b', '--ink-2': '#354b60', '--muted': '#526477', '--faint': '#60758a',
        '--jade': '#08796e', '--accent': '#285fa8', '--amber': '#a66a1e', '--on-accent': '#ffffff',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #192f43, #0b111a)',
        '--vp-card-bg': 'radial-gradient(ellipse at 50% 45%, #192f43, #0b111a)',
        '--vp-line': '#252830',
        '--det-bg': '#101923', '--det-fg': '#f5f3ea', '--det-out': '#ffda87',
        '--play-bg': '#ffd166', '--play-fg': '#101923', '--vec-cap': '#ffd166',
        '--footer-ink': '#586878', '--footer-link': '#37556b', '--copy-bg': '#ffffff', '--copy-border': '#b8c6cf', '--footer-fade': '#a6b6bf',
      }
    },

    // Daylight (sunlit workspace + crisp light 2D cards + color-harmonized optical wells for 3D WebGL)
    {
      id: 'paper-editorial', group: 'daylight', name: 'Paper Editorial', surface: 'light', plotMode: 'light',
      swatches: ['#faf9f5', '#eeece5', '#1e4b7a', '#1d64a8', '#c24136'],
      trace: '#58b4f5', peak: '#f0b85c', beam: '#ef7b5b', sphere: '#58b4f5',
      detBg: '#15273d', detGrid: '#2a4563', detDot: '#ffe094',
      vars: {
        '--paper': '#faf9f5', '--band': '#ffffff', '--sheet': '#ffffff', '--paper-2': '#f1eee6',
        '--line': '#e2dfd5', '--line-strong': '#c6c1b4',
        '--ink': '#182230', '--ink-2': '#3f4958', '--muted': '#616b79', '--faint': '#808996',
        '--jade': '#1e4b7a', '--accent': '#b83b2e', '--amber': '#9a6412', '--on-accent': '#ffffff',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #1f3956, #122236)',
        '--vp-card-bg': 'linear-gradient(180deg, #ffffff 0%, #f7f5ee 100%)',
        '--vp-line': '#d4cfc1',
        '--det-bg': '#172b42', '--det-fg': '#f5f3ea', '--det-out': '#ffd884',
        '--play-bg': '#1e4b7a', '--play-fg': '#ffffff', '--vec-cap': '#ffe094',
        '--footer-ink': '#616b79', '--footer-link': '#1e4b7a', '--copy-bg': '#ffffff', '--copy-border': '#c6c1b4', '--footer-fade': '#b9b3a4',
      }
    },
    {
      id: 'arctic-slate', group: 'daylight', name: 'Arctic Daylight', surface: 'light', plotMode: 'light',
      swatches: ['#f4f7fb', '#e5eef6', '#1b5fb8', '#0284c7', '#6d28d9'],
      trace: '#38bdf8', peak: '#c4b5fd', beam: '#f48c72', sphere: '#38bdf8',
      detBg: '#122945', detGrid: '#244870', detDot: '#e9d5ff',
      vars: {
        '--paper': '#f4f7fb', '--band': '#ffffff', '--sheet': '#ffffff', '--paper-2': '#e8eff7',
        '--line': '#dbe5f0', '--line-strong': '#bacbdf',
        '--ink': '#0f233c', '--ink-2': '#354b66', '--muted': '#556c86', '--faint': '#788ea7',
        '--jade': '#1b5fb8', '--accent': '#6d28d9', '--amber': '#b45309', '--on-accent': '#ffffff',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #1c3d63, #0f243d)',
        '--vp-card-bg': 'linear-gradient(180deg, #ffffff 0%, #eff5fc 100%)',
        '--vp-line': '#c5d6e8',
        '--det-bg': '#142c49', '--det-fg': '#f0f6fc', '--det-out': '#d8b4fe',
        '--play-bg': '#1b5fb8', '--play-fg': '#ffffff', '--vec-cap': '#d8b4fe',
        '--footer-ink': '#556c86', '--footer-link': '#1b5fb8', '--copy-bg': '#ffffff', '--copy-border': '#bacbdf', '--footer-fade': '#b2c3d6',
      }
    },
    {
      id: 'botanical-light', group: 'daylight', name: 'Sage Daylight', surface: 'light', plotMode: 'light',
      swatches: ['#f4f7f5', '#e4efe9', '#00786e', '#0d7a6f', '#b45309'],
      trace: '#4fd1b5', peak: '#f0be63', beam: '#f08a6c', sphere: '#4fd1b5',
      detBg: '#112a24', detGrid: '#21483f', detDot: '#ffe299',
      vars: {
        '--paper': '#f4f7f5', '--band': '#ffffff', '--sheet': '#ffffff', '--paper-2': '#e7f0eb',
        '--line': '#d6e5dd', '--line-strong': '#b2cbbd',
        '--ink': '#132a24', '--ink-2': '#355149', '--muted': '#516e66', '--faint': '#739088',
        '--jade': '#00786e', '--accent': '#b45309', '--amber': '#b45309', '--on-accent': '#ffffff',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #183b32, #0d221d)',
        '--vp-card-bg': 'linear-gradient(180deg, #ffffff 0%, #eef6f1 100%)',
        '--vp-line': '#bed6ca',
        '--det-bg': '#132d27', '--det-fg': '#eff7f4', '--det-out': '#ffd984',
        '--play-bg': '#00786e', '--play-fg': '#ffffff', '--vec-cap': '#ffd984',
        '--footer-ink': '#516e66', '--footer-link': '#006b61', '--copy-bg': '#ffffff', '--copy-border': '#b2cbbd', '--footer-fade': '#a8c1b4',
      }
    },
    {
      id: 'monochrome-lab', group: 'daylight', name: 'Grayscale Print', surface: 'light', plotMode: 'light',
      swatches: ['#f6f6f7', '#e6e7ea', '#1f2328', '#111317', '#6e7781'],
      trace: '#cbd5e1', peak: '#f8fafc', beam: '#e2e8f0', sphere: '#cbd5e1',
      detBg: '#1a1d23', detGrid: '#343a44', detDot: '#ffffff',
      vars: {
        '--paper': '#f6f6f7', '--band': '#ffffff', '--sheet': '#ffffff', '--paper-2': '#ececef',
        '--line': '#dfe1e5', '--line-strong': '#c2c5cb',
        '--ink': '#14161a', '--ink-2': '#3f444c', '--muted': '#626872', '--faint': '#858b95',
        '--jade': '#1f2328', '--accent': '#3f444c', '--amber': '#57606a', '--on-accent': '#ffffff',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #262a33, #16181e)',
        '--vp-card-bg': 'linear-gradient(180deg, #ffffff 0%, #f5f5f7 100%)',
        '--vp-line': '#c9cdd4',
        '--det-bg': '#1c1f26', '--det-fg': '#f3f4f6', '--det-out': '#e5e7eb',
        '--play-bg': '#1f2328', '--play-fg': '#ffffff', '--vec-cap': '#f3f4f6',
        '--footer-ink': '#626872', '--footer-link': '#1f2328', '--copy-bg': '#ffffff', '--copy-border': '#c2c5cb', '--footer-fade': '#b8bcc4',
      }
    },

    // Dark Optics (light workspace × themed deep optical chamber)
    {
      id: 'nordic-pine', group: 'optics', name: 'Nordic Pine', surface: 'light', plotMode: 'dark',
      swatches: ['#f2f6f3', '#10261f', '#1f6f54', '#74e3b8', '#f0c472'],
      trace: '#74e3b8', peak: '#f0c472', beam: '#f0946d', sphere: '#74e3b8',
      detBg: '#0b1c16', detGrid: '#1f4236', detDot: '#f7d894',
      vars: {
        '--paper': '#f2f6f3', '--band': '#ffffff', '--sheet': '#ffffff', '--paper-2': '#e4eee8',
        '--line': '#d4e2da', '--line-strong': '#aec4b7',
        '--ink': '#132a21', '--ink-2': '#355045', '--muted': '#536e63', '--faint': '#738f84',
        '--jade': '#1f6f54', '--accent': '#9e3e2a', '--amber': '#a16207', '--on-accent': '#ffffff',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #153529, #091712)',
        '--vp-card-bg': 'radial-gradient(ellipse at 50% 45%, #153529, #091712)',
        '--vp-line': '#24473a',
        '--det-bg': '#0c1f18', '--det-fg': '#edf7f2', '--det-out': '#f0c472',
        '--play-bg': '#74e3b8', '--play-fg': '#0a241b', '--vec-cap': '#f0c472',
        '--footer-ink': '#536e63', '--footer-link': '#1f6f54', '--copy-bg': '#ffffff', '--copy-border': '#aec4b7', '--footer-fade': '#a5bdb0',
      }
    },
    {
      id: 'copper-amber', group: 'optics', name: 'Copper Amber', surface: 'light', plotMode: 'dark',
      swatches: ['#f8f5f0', '#231b16', '#b45309', '#f5b041', '#68d8c8'],
      trace: '#f5b041', peak: '#68d8c8', beam: '#ff8a5b', sphere: '#f5b041',
      detBg: '#1c1510', detGrid: '#403126', detDot: '#92ece0',
      vars: {
        '--paper': '#f8f5f0', '--band': '#ffffff', '--sheet': '#ffffff', '--paper-2': '#efe9df',
        '--line': '#e3dacd', '--line-strong': '#c8bba7',
        '--ink': '#2a1d15', '--ink-2': '#524034', '--muted': '#746154', '--faint': '#948173',
        '--jade': '#b45309', '--accent': '#9e3e2a', '--amber': '#b45309', '--on-accent': '#ffffff',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #2f221a, #140f0c)',
        '--vp-card-bg': 'radial-gradient(ellipse at 50% 45%, #2f221a, #140f0c)',
        '--vp-line': '#443327',
        '--det-bg': '#1b1410', '--det-fg': '#f7efe6', '--det-out': '#68d8c8',
        '--play-bg': '#f5b041', '--play-fg': '#23170b', '--vec-cap': '#68d8c8',
        '--footer-ink': '#746154', '--footer-link': '#92400e', '--copy-bg': '#ffffff', '--copy-border': '#c8bba7', '--footer-fade': '#bfb09c',
      }
    },
    {
      id: 'royal-plum', group: 'optics', name: 'Fluorite Plum', surface: 'light', plotMode: 'dark',
      swatches: ['#f7f4f8', '#24182e', '#7c2d6e', '#e38ad0', '#80d8ff'],
      trace: '#e38ad0', peak: '#80d8ff', beam: '#ff9b85', sphere: '#e38ad0',
      detBg: '#1a1122', detGrid: '#3b284d', detDot: '#a3e4ff',
      vars: {
        '--paper': '#f7f4f8', '--band': '#ffffff', '--sheet': '#ffffff', '--paper-2': '#eee7f1',
        '--line': '#e0d6e5', '--line-strong': '#c4b4cc',
        '--ink': '#271730', '--ink-2': '#4f3c5a', '--muted': '#6f5b7a', '--faint': '#8f7b9a',
        '--jade': '#7c2d6e', '--accent': '#a21caf', '--amber': '#a16207', '--on-accent': '#ffffff',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #311d3f, #140c1c)',
        '--vp-card-bg': 'radial-gradient(ellipse at 50% 45%, #311d3f, #140c1c)',
        '--vp-line': '#462c58',
        '--det-bg': '#1c1224', '--det-fg': '#f6eef8', '--det-out': '#80d8ff',
        '--play-bg': '#e38ad0', '--play-fg': '#261028', '--vec-cap': '#80d8ff',
        '--footer-ink': '#6f5b7a', '--footer-link': '#7c2d6e', '--copy-bg': '#ffffff', '--copy-border': '#c4b4cc', '--footer-fade': '#baa8c3',
      }
    },

    // Full Dark (dark workspace + deep optical chamber)
    {
      id: 'midnight-carbon', group: 'dark', name: 'Midnight Carbon', surface: 'dark', plotMode: 'dark',
      swatches: ['#0d1117', '#161b22', '#58a6ff', '#58a6ff', '#f2b866'],
      trace: '#58a6ff', peak: '#f2b866', beam: '#ff8e6e', sphere: '#58a6ff',
      detBg: '#090d13', detGrid: '#1e293b', detDot: '#ffd58a',
      vars: {
        '--paper': '#0d1117', '--band': '#151b23', '--sheet': '#151b23', '--paper-2': '#1c2430',
        '--line': '#273140', '--line-strong': '#3a475c',
        '--ink': '#e6edf3', '--ink-2': '#b6c2cf', '--muted': '#8b97a7', '--faint': '#657283',
        '--jade': '#58a6ff', '--accent': '#f0883e', '--amber': '#e3b341', '--on-accent': '#09111d',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #162234, #090d13)',
        '--vp-card-bg': 'radial-gradient(ellipse at 50% 45%, #162234, #090d13)',
        '--vp-line': '#273447',
        '--det-bg': '#111822', '--det-fg': '#e6edf3', '--det-out': '#f2b866',
        '--play-bg': '#58a6ff', '--play-fg': '#09111d', '--vec-cap': '#f2b866',
        '--footer-ink': '#8b97a7', '--footer-link': '#79b8ff', '--copy-bg': '#1c2430', '--copy-border': '#3a475c', '--footer-fade': '#3a475c',
      }
    },
    {
      id: 'obsidian-jade', group: 'dark', name: 'Obsidian Jade', surface: 'dark', plotMode: 'dark',
      swatches: ['#0b1317', '#122026', '#3dd6bf', '#52e0ca', '#c5b3ff'],
      trace: '#52e0ca', peak: '#c5b3ff', beam: '#ff9678', sphere: '#52e0ca',
      detBg: '#071014', detGrid: '#1a353d', detDot: '#d8cbff',
      vars: {
        '--paper': '#0b1317', '--band': '#111d23', '--sheet': '#111d23', '--paper-2': '#17272f',
        '--line': '#223741', '--line-strong': '#314e5b',
        '--ink': '#e4f0f2', '--ink-2': '#b3c9ce', '--muted': '#839ea5', '--faint': '#5d7880',
        '--jade': '#3dd6bf', '--accent': '#ff9678', '--amber': '#e5b54f', '--on-accent': '#06201c',
        '--vp-bg': 'radial-gradient(ellipse at 50% 45%, #132c36, #071015)',
        '--vp-card-bg': 'radial-gradient(ellipse at 50% 45%, #132c36, #071015)',
        '--vp-line': '#223d47',
        '--det-bg': '#0d1a20', '--det-fg': '#e4f0f2', '--det-out': '#c5b3ff',
        '--play-bg': '#3dd6bf', '--play-fg': '#06201c', '--vec-cap': '#c5b3ff',
        '--footer-ink': '#839ea5', '--footer-link': '#52e0ca', '--copy-bg': '#17272f', '--copy-border': '#314e5b', '--footer-fade': '#314e5b',
      }
    },
  ];

  const ALL_KEYS = Array.from(new Set(PALETTES.flatMap(p => Object.keys(p.vars))));

  const CSS = `
/* Theme Colors dropdown (PowerPoint-style palette switcher) */
.theme-wrap { position: relative; margin-left: auto; }
.topbar .inner .theme-wrap + .gh-pill,
.panel-head .theme-wrap + .gh-pill { margin-left: 0; }
.topbar .inner:has(.theme-wrap) { gap: 12px; }
.topbar .inner .brand { margin-right: 12px; }
.color-btn {
  display: inline-flex; align-items: center; gap: 7px;
  height: 28px; padding: 0 10px;
  background: var(--band); color: var(--ink-2);
  border: 1px solid var(--line-strong); border-radius: 999px;
  font: 500 12px/1 var(--sans); cursor: pointer; white-space: nowrap;
  transition: border-color .15s, color .15s, background .15s;
}
.panel-head { flex-wrap: nowrap !important; gap: 6px !important; }
.panel-head .here { min-width: 0; font-size: 11.5px; }
@media (min-width: 861px) {
  .panel-head .sep, .panel-head .here { display: none !important; }
}
.panel-head .gh-pill { height: 26px; padding: 0 9px; font-size: 11.5px; }
.panel-head .color-btn { height: 26px; padding: 0 9px; gap: 6px; font-size: 11.5px; }
.color-btn:hover, .color-btn[aria-expanded="true"] {
  border-color: var(--jade); color: var(--ink); background: var(--paper-2);
}
.color-quad {
  display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr;
  width: 13px; height: 13px; border-radius: 3px; overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(128, 128, 128, 0.28); flex: none;
}
.color-quad i { display: block; width: 100%; height: 100%; }
.color-caret { font-size: 10px; opacity: .68; line-height: 1; }
.color-menu {
  position: fixed; z-index: 1200;
  width: min(296px, calc(100vw - 20px)); max-height: min(84vh, 690px); overflow-y: auto;
  padding: 8px; background: var(--band); color: var(--ink);
  border: 1px solid var(--line-strong); border-radius: 12px;
  box-shadow: 0 18px 44px rgba(10, 22, 34, 0.24), 0 2px 6px rgba(10, 22, 34, 0.10);
}
.color-menu[hidden] { display: none !important; }
.pal-group-label {
  padding: 6px 8px 4px; font: 600 10.5px/1.2 var(--sans);
  letter-spacing: .04em; text-transform: uppercase; color: var(--faint);
}
.pal-group-label:first-child { padding-top: 3px; }
.pal-list { display: grid; gap: 1px; }
.pal-item {
  display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 10px;
  width: 100%; padding: 5px 8px; border: 1px solid transparent; border-radius: 7px;
  background: transparent; color: var(--ink); font: 500 12.5px/1.25 var(--sans);
  text-align: left; cursor: pointer; transition: background .1s, border-color .1s;
}
.pal-item:hover, .pal-item:focus-visible { background: var(--paper-2); outline: none; }
.pal-item.selected { background: rgba(128, 128, 128, 0.12); border-color: var(--jade); font-weight: 600; }
.pal-swatches {
  display: inline-grid; grid-auto-flow: column; grid-auto-columns: 12px; gap: 2px;
  padding: 2px; border-radius: 4px; background: rgba(128, 128, 128, 0.12);
  border: 1px solid rgba(128, 128, 128, 0.2);
}
.pal-swatches i { display: block; width: 12px; height: 12px; border-radius: 2px; box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12); }
.pal-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pal-check { font-size: 12px; color: var(--jade); opacity: 0; }
.pal-item.selected .pal-check { opacity: 1; }
.pal-sep { height: 1px; background: var(--line); margin: 5px 4px; }
.pal-foot { display: flex; align-items: center; justify-content: space-between; gap: 6px; padding: 2px 2px 0; }
.pal-custom-btn, .pal-reset-btn {
  padding: 6px 8px; border: 0; border-radius: 6px; background: transparent;
  font: 500 12px/1.2 var(--sans); color: var(--ink-2); cursor: pointer;
}
.pal-custom-btn:hover, .pal-reset-btn:hover { background: var(--paper-2); color: var(--ink); }
.pal-custom-btn[aria-expanded="true"] { color: var(--jade); font-weight: 600; }
.custom-panel {
  margin-top: 6px; padding: 10px; border-radius: 8px;
  background: var(--paper); border: 1px solid var(--line); display: grid; gap: 9px;
}
.custom-panel[hidden] { display: none !important; }
.cp-seg { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; padding: 2px; border-radius: 7px; background: var(--paper-2); border: 1px solid var(--line); }
.cp-seg button {
  padding: 5px 4px; border: 0; border-radius: 5px; background: transparent;
  font: 500 11px/1.2 var(--sans); color: var(--muted); cursor: pointer;
}
.cp-seg button.on { background: var(--band); color: var(--ink); font-weight: 600; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08); }
.cp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.cp-field { display: flex; flex-direction: column; gap: 4px; font: 500 11px/1.2 var(--sans); color: var(--muted); }
.cp-input { display: flex; align-items: center; gap: 5px; padding: 3px 5px; border: 1px solid var(--line-strong); border-radius: 6px; background: var(--band); }
.cp-input input[type="color"] { width: 20px; height: 20px; padding: 0; border: 0; background: transparent; cursor: pointer; flex: none; }
.cp-input span { font-family: var(--mono); font-size: 10px; color: var(--ink-2); overflow: hidden; text-overflow: ellipsis; }
@media (max-width: 640px) {
  .color-btn { height: 26px; padding: 0 7px; gap: 5px; }
  .color-btn .color-label { display: none; }
}
.panel-head .color-btn .color-label { display: inline; }
@media (max-width: 420px) {
  .panel-head .color-btn .color-label { display: none; }
}

/* Connect Crystallography Simulators rules to theme tokens */
body[data-palette] .card-art { background: var(--vp-card-bg, var(--vp-bg)) !important; border-color: var(--vp-line) !important; }
body[data-palette] a.card:hover .card-art, body[data-palette] a.card:focus-visible .card-art { border-color: var(--jade) !important; }
body[data-palette] .det, body[data-palette] .playback { background: var(--det-bg) !important; color: var(--det-fg) !important; }
body[data-palette] .det { font-size: 14.5px !important; }
body[data-palette] .det output { color: var(--det-out) !important; font-size: 13.5px !important; font-weight: 600; }
body[data-palette] .playback button { background: var(--play-bg) !important; color: var(--play-fg) !important; font-weight: 600; }
body[data-palette] .playback input { accent-color: var(--play-bg) !important; }
body[data-palette] #vector-caption { color: var(--vec-cap) !important; font-size: 13.5px !important; font-weight: 600; }
body[data-palette] .vp-tag { font-size: 15.5px !important; color: rgba(245, 243, 234, 0.92) !important; }
body[data-palette] .vp-tag span, body[data-palette] .vp-sys { font-size: 13px !important; color: rgba(245, 243, 234, 0.68) !important; }
body[data-palette] .vp-hint { font-size: 12.5px !important; color: rgba(245, 243, 234, 0.56) !important; }
body[data-palette] .key { font-size: 12.5px !important; color: var(--ink-2) !important; }
body[data-palette] .field-ends { font-size: 11.5px !important; }
body[data-palette] footer .inner,
body[data-palette] footer .inner > * { color: var(--footer-ink) !important; }
body[data-palette] footer .inner::before { background: linear-gradient(90deg, transparent, var(--footer-fade), transparent) !important; }
body[data-palette] footer .inner a { color: var(--footer-link) !important; }
body[data-palette] footer .inner .cite-copy { background: var(--copy-bg) !important; border-color: var(--copy-border) !important; color: var(--footer-link) !important; }

/* Card SVG colors & readable label sizes across ALL themes */
body[data-palette] .card-art svg text[font-size="11"],
body[data-palette] .card-art svg g[font-size="11"] { font-size: 13px !important; font-weight: 500; }
body[data-palette] .card-art svg text[font-size="12"] { font-size: 14px !important; font-weight: 500; }
body[data-palette] .card-art svg text[font-size="13"],
body[data-palette] .card-art svg g[font-size="13"] { font-size: 15px !important; font-weight: 600; }
body[data-palette]:not([data-plot-mode="light"]) .card-art svg g[fill="#50d4ba"] { fill: var(--card-trace, #50d4ba) !important; stroke: var(--card-trace, #8bd1c1) !important; }
body[data-palette]:not([data-plot-mode="light"]) .card-art svg line[stroke="#e5b567"],
body[data-palette]:not([data-plot-mode="light"]) .card-art svg circle[stroke="#ffd166"] { stroke: var(--card-peak, #ffd166) !important; }
body[data-palette]:not([data-plot-mode="light"]) .card-art svg polygon[fill="#e5b567"],
body[data-palette]:not([data-plot-mode="light"]) .card-art svg circle[fill="#e5b567"],
body[data-palette]:not([data-plot-mode="light"]) .card-art svg text[fill="#e5b567"],
body[data-palette]:not([data-plot-mode="light"]) .card-art svg circle[fill="#ffd166"],
body[data-palette]:not([data-plot-mode="light"]) .card-art svg text[fill="#ffd166"] { fill: var(--card-peak, #ffd166) !important; }

/* Daylight 2D card SVG adjustments on index.html */
body[data-plot-mode="light"] .card-art svg line[stroke="#252830"] { stroke: var(--line-strong) !important; }
body[data-plot-mode="light"] .card-art svg g[fill="rgba(235,232,224,.55)"],
body[data-plot-mode="light"] .card-art svg text[fill="rgba(235,232,224,.55)"] { fill: var(--ink-2) !important; }
body[data-plot-mode="light"] .card-art svg g[fill="#f5f3ea"],
body[data-plot-mode="light"] .card-art svg circle[fill="#f5f3ea"],
body[data-plot-mode="light"] .card-art svg polygon[fill="#f5f3ea"],
body[data-plot-mode="light"] .card-art svg text[fill="#f5f3ea"] { fill: var(--ink) !important; }
body[data-plot-mode="light"] .card-art svg line[stroke="#f5f3ea"] { stroke: var(--ink) !important; }
body[data-plot-mode="light"] .card-art svg g[fill="#6e7482"] { fill: #64748b !important; }
body[data-plot-mode="light"] .card-art svg g[fill="#50d4ba"] { fill: var(--jade) !important; stroke: var(--jade) !important; fill-opacity: .18 !important; stroke-opacity: .78 !important; }
body[data-plot-mode="light"] .card-art svg line[stroke="#ff9566"] { stroke: var(--accent) !important; }
body[data-plot-mode="light"] .card-art svg polygon[fill="#ff9566"],
body[data-plot-mode="light"] .card-art svg text[fill="#e8957f"] { fill: var(--accent) !important; }
body[data-plot-mode="light"] .card-art svg line[stroke="#e5b567"],
body[data-plot-mode="light"] .card-art svg circle[stroke="#ffd166"] { stroke: var(--amber) !important; stroke-width: 1.5px; }
body[data-plot-mode="light"] .card-art svg polygon[fill="#e5b567"],
body[data-plot-mode="light"] .card-art svg circle[fill="#e5b567"],
body[data-plot-mode="light"] .card-art svg text[fill="#e5b567"],
body[data-plot-mode="light"] .card-art svg circle[fill="#ffd166"],
body[data-plot-mode="light"] .card-art svg text[fill="#ffd166"] { fill: var(--amber) !important; }
body[data-plot-mode="light"] #ewald-live g:first-of-type circle:not([fill="#f0c27a"]) { fill: #64748b !important; }
body[data-plot-mode="light"] #ewald-live g:nth-of-type(2) line,
body[data-plot-mode="light"] #ewald-live g:nth-of-type(2) circle { stroke: var(--accent) !important; }
body[data-plot-mode="light"] #ewald-live circle[fill="#f0c27a"] { fill: var(--accent) !important; }

/* Full Dark chrome adjustments */
body[data-surface="dark"] .seg button.active,
body[data-surface="dark"] .seg label:has(input:checked) { background: var(--jade); color: var(--on-accent); }
body[data-surface="dark"] input[type=range].range::-webkit-slider-thumb { background: var(--band); }
body[data-surface="dark"] input[type=range].range::-moz-range-thumb { background: var(--band); }
body[data-surface="dark"] .sd-trigger { border-color: var(--line-strong) !important; color: var(--muted) !important; }
body[data-surface="dark"] .sd-trigger:hover, body[data-surface="dark"] .sd-trigger:focus-visible { border-color: var(--ink) !important; color: var(--ink) !important; }
body[data-surface="dark"] .sd-trigger[aria-expanded="true"] { background: var(--paper-2) !important; border-color: var(--ink) !important; color: var(--ink) !important; }
body[data-surface="dark"] .sd-drawer { background: var(--band) !important; border-color: var(--line) !important; }
body[data-surface="dark"] .sd-card { background: var(--paper-2) !important; border-color: var(--line) !important; }
body[data-surface="dark"] .sd-title { color: var(--ink) !important; }
body[data-surface="dark"] .sd-sub, body[data-surface="dark"] .sd-no, body[data-surface="dark"] .sd-suite, body[data-surface="dark"] .sd-close { color: var(--muted) !important; }
body[data-surface="dark"] .sd-card.current { border-color: var(--jade) !important; }
`;

  let activeCfg = { id: DEFAULT_ID };
  let customDraft = { surface: 'optics', accent: '#08796e', trace: '#50d4ba', peak: '#ffd166' };
  let customExpanded = false;

  function buildCustomPalette(cfg) {
    const surfaceMode = cfg.surface || 'optics';
    const baseId = surfaceMode === 'daylight' ? 'botanical-light' : surfaceMode === 'dark' ? 'midnight-carbon' : 'mineral-jade';
    const base = PALETTES.find(p => p.id === baseId) || PALETTES[0];
    const isFullDark = surfaceMode === 'dark';
    const isLightPlot = surfaceMode === 'daylight';
    const accent = cfg.accent || '#08796e';
    const trace = cfg.trace || '#50d4ba';
    const peak = cfg.peak || '#ffd166';
    const onAccent = lumOf(accent) > 0.42 ? '#0e141a' : '#ffffff';
    const onPeak = lumOf(peak) > 0.42 ? '#101923' : '#ffffff';
    const trace3d = lumOf(trace) < 0.18 ? mixHex(trace, '#ffffff', 0.48) : trace;
    const peak3d = lumOf(peak) < 0.18 ? mixHex(peak, '#ffffff', 0.5) : peak;
    const vars = {
      ...base.vars,
      '--jade': accent,
      '--on-accent': onAccent,
      '--amber': peak,
      '--play-bg': isLightPlot ? accent : peak3d,
      '--play-fg': isLightPlot ? onAccent : onPeak,
      '--det-out': peak3d,
      '--vec-cap': peak3d,
    };
    return {
      id: 'custom',
      name: 'Custom',
      surface: isFullDark ? 'dark' : 'light',
      plotMode: isLightPlot ? 'light' : 'dark',
      swatches: [vars['--paper'], isLightPlot ? '#e4efe9' : '#192f43', accent, trace, peak],
      trace: trace3d,
      peak: peak3d,
      beam: peak3d,
      sphere: trace3d,
      detBg: base.detBg,
      detGrid: base.detGrid,
      detDot: peak3d,
      vars,
    };
  }

  function resolvePalette(cfg) {
    if (cfg && cfg.id === 'custom') return buildCustomPalette(cfg);
    return PALETTES.find(p => p.id === (cfg && cfg.id)) || PALETTES[0];
  }

  function updateQuad(swatches) {
    const q = [swatches[0], swatches[1], swatches[2], swatches[3]];
    document.querySelectorAll('#colorBtn .color-quad i').forEach((el, i) => {
      el.style.backgroundColor = q[i] || swatches[0];
    });
  }

  function positionMenu() {
    const btn = document.getElementById('colorBtn');
    const menu = document.getElementById('colorMenu');
    if (!btn || !menu || menu.hidden) return;
    const r = btn.getBoundingClientRect();
    const mw = menu.offsetWidth || 288;
    const left = Math.max(10, Math.min(window.innerWidth - mw - 10, r.right - mw));
    menu.style.left = `${left}px`;
    const spaceBelow = window.innerHeight - r.bottom - 16;
    const spaceAbove = r.top - 16;
    if (spaceBelow < 280 && spaceAbove > spaceBelow) {
      menu.style.top = 'auto';
      menu.style.bottom = `${window.innerHeight - r.top + 6}px`;
      menu.style.maxHeight = `${Math.max(200, Math.min(680, spaceAbove))}px`;
    } else {
      menu.style.bottom = 'auto';
      menu.style.top = `${r.bottom + 6}px`;
      menu.style.maxHeight = `${Math.max(220, Math.min(680, spaceBelow))}px`;
    }
  }

  function renderMenuState() {
    const menu = document.getElementById('colorMenu');
    if (!menu) return;
    menu.querySelectorAll('.pal-item').forEach(btn => {
      const on = btn.dataset.palId === activeCfg.id;
      btn.classList.toggle('selected', on);
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    const panel = document.getElementById('customPanel');
    if (panel) panel.hidden = !customExpanded;
    const customBtn = document.getElementById('palCustomBtn');
    if (customBtn) customBtn.setAttribute('aria-expanded', customExpanded ? 'true' : 'false');
    menu.querySelectorAll('.cp-seg button').forEach(b => b.classList.toggle('on', b.dataset.surfaceMode === customDraft.surface));
    const aEl = document.getElementById('cpAccent'), tEl = document.getElementById('cpTrace'), pEl = document.getElementById('cpPeak');
    if (aEl) { aEl.value = customDraft.accent; document.getElementById('cpAccentHex').textContent = customDraft.accent; }
    if (tEl) { tEl.value = customDraft.trace; document.getElementById('cpTraceHex').textContent = customDraft.trace; }
    if (pEl) { pEl.value = customDraft.peak; document.getElementById('cpPeakHex').textContent = customDraft.peak; }
  }

  function applyPalette(cfg, { persist = false, preview = false } = {}) {
    const pal = resolvePalette(cfg);
    const rootStyle = document.documentElement.style;
    ALL_KEYS.forEach(k => rootStyle.removeProperty(k));
    Object.entries(pal.vars).forEach(([k, v]) => rootStyle.setProperty(k, v));
    rootStyle.setProperty('--card-trace', pal.trace || '#50d4ba');
    rootStyle.setProperty('--card-peak', pal.peak || '#ffd166');
    if (document.body) {
      document.body.dataset.surface = pal.surface;
      document.body.dataset.plotMode = pal.plotMode;
      document.body.dataset.palette = pal.id;
    }
    updateQuad(pal.swatches);
    if (!preview) {
      activeCfg = cfg && cfg.id === 'custom' ? { ...cfg } : { id: pal.id };
      if (persist) {
        try { localStorage.setItem(PALETTE_KEY, JSON.stringify(activeCfg)); } catch (e) {}
      }
      renderMenuState();
      if (customExpanded) document.getElementById('customPanel')?.scrollIntoView({ block: 'nearest' });
    }
    window.__suitePalette = pal;
    window.dispatchEvent(new CustomEvent('suite-theme-change', { detail: pal }));
  }

  function init() {
    const host = document.querySelector('.topbar .inner') || document.querySelector('.panel-head');
    if (!host || document.getElementById('themeWrap')) return;

    const style = document.createElement('style');
    style.id = 'suite-theme-css';
    style.textContent = CSS;
    document.head.appendChild(style);

    const wrap = document.createElement('div');
    wrap.className = 'theme-wrap';
    wrap.id = 'themeWrap';
    wrap.innerHTML = `
      <button type="button" id="colorBtn" class="color-btn" aria-haspopup="menu" aria-expanded="false" aria-controls="colorMenu" title="Theme colors">
        <span class="color-quad" aria-hidden="true"><i data-q="0"></i><i data-q="1"></i><i data-q="2"></i><i data-q="3"></i></span>
        <span class="color-label">Colors</span>
        <span class="color-caret" aria-hidden="true">▾</span>
      </button>`;

    const gh = host.querySelector('.gh-pill');
    if (gh) host.insertBefore(wrap, gh);
    else host.appendChild(wrap);

    const menu = document.createElement('div');
    menu.id = 'colorMenu';
    menu.className = 'color-menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Theme Colors');
    menu.hidden = true;
    document.body.appendChild(menu);

    const groups = [
      ['default', 'Default'],
      ['daylight', 'Daylight'],
      ['optics', 'Dark Optics'],
      ['dark', 'Full Dark'],
    ];
    menu.innerHTML = groups.map(([key, label]) => {
      const items = PALETTES.filter(p => p.group === key).map(p => `
        <button type="button" class="pal-item" role="menuitemradio" aria-checked="false" data-pal-id="${p.id}">
          <span class="pal-swatches" aria-hidden="true">${p.swatches.map(c => `<i style="background:${c}"></i>`).join('')}</span>
          <span class="pal-name">${esc(p.name)}</span>
          <span class="pal-check" aria-hidden="true">✓</span>
        </button>`).join('');
      return `<div class="pal-group-label">${label}</div><div class="pal-list">${items}</div>`;
    }).join('<div class="pal-sep"></div>') + `
      <div class="pal-sep"></div>
      <div class="pal-foot">
        <button type="button" class="pal-custom-btn" id="palCustomBtn" aria-expanded="false">Customize Colors…</button>
        <button type="button" class="pal-reset-btn" id="palResetBtn">Reset</button>
      </div>
      <div class="custom-panel" id="customPanel" hidden>
        <div class="cp-seg" role="group" aria-label="Surface mode">
          <button type="button" data-surface-mode="daylight">Daylight</button>
          <button type="button" data-surface-mode="optics">Dark Optics</button>
          <button type="button" data-surface-mode="dark">Full Dark</button>
        </div>
        <div class="cp-grid">
          <label class="cp-field">Accent<span class="cp-input"><input type="color" id="cpAccent" /><span id="cpAccentHex"></span></span></label>
          <label class="cp-field">Planes<span class="cp-input"><input type="color" id="cpTrace" /><span id="cpTraceHex"></span></span></label>
          <label class="cp-field">Vectors<span class="cp-input"><input type="color" id="cpPeak" /><span id="cpPeakHex"></span></span></label>
        </div>
      </div>`;

    const closeMenu = (restore = true) => {
      const btn = document.getElementById('colorBtn');
      if (!menu || menu.hidden) return;
      menu.hidden = true;
      btn?.setAttribute('aria-expanded', 'false');
      if (restore) applyPalette(activeCfg, { preview: true });
    };
    const openMenu = () => {
      renderMenuState();
      menu.hidden = false;
      document.getElementById('colorBtn')?.setAttribute('aria-expanded', 'true');
      positionMenu();
    };

    menu.querySelectorAll('.pal-item').forEach(btn => {
      btn.addEventListener('pointerenter', e => {
        if (e.pointerType === 'mouse') applyPalette({ id: btn.dataset.palId }, { preview: true });
      });
      btn.addEventListener('click', () => {
        applyPalette({ id: btn.dataset.palId }, { persist: true });
        closeMenu(false);
      });
    });
    menu.querySelectorAll('.pal-list').forEach(list => {
      list.addEventListener('pointerleave', e => {
        if (e.pointerType === 'mouse') applyPalette(activeCfg, { preview: true });
      });
    });

    document.getElementById('palCustomBtn').addEventListener('click', () => {
      customExpanded = !customExpanded;
      if (customExpanded && activeCfg.id !== 'custom') {
        const cur = resolvePalette(activeCfg);
        customDraft = {
          surface: cur.surface === 'dark' ? 'dark' : cur.plotMode === 'light' ? 'daylight' : 'optics',
          accent: cur.vars['--jade'] || '#08796e',
          trace: cur.trace || '#50d4ba',
          peak: cur.peak || '#ffd166',
        };
      }
      renderMenuState();
      positionMenu();
      if (customExpanded) document.getElementById('customPanel')?.scrollIntoView({ block: 'nearest' });
    });

    document.getElementById('palResetBtn').addEventListener('click', () => {
      customExpanded = false;
      customDraft = { surface: 'optics', accent: '#08796e', trace: '#50d4ba', peak: '#ffd166' };
      applyPalette({ id: DEFAULT_ID }, { persist: true });
      closeMenu(false);
    });

    menu.querySelectorAll('.cp-seg button').forEach(btn => {
      btn.addEventListener('click', () => {
        customDraft.surface = btn.dataset.surfaceMode;
        applyPalette({ id: 'custom', ...customDraft }, { persist: true });
      });
    });

    [['cpAccent', 'accent'], ['cpTrace', 'trace'], ['cpPeak', 'peak']].forEach(([id, field]) => {
      document.getElementById(id).addEventListener('input', e => {
        customDraft[field] = e.target.value;
        applyPalette({ id: 'custom', ...customDraft }, { persist: true });
      });
    });

    document.getElementById('colorBtn').addEventListener('click', e => {
      e.stopPropagation();
      if (menu.hidden) openMenu(); else closeMenu();
    });
    document.addEventListener('click', e => {
      if (!wrap.contains(e.target) && !menu.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', positionMenu);
    window.addEventListener('scroll', positionMenu, true);

    let saved = null;
    try { const raw = localStorage.getItem(PALETTE_KEY); if (raw) saved = JSON.parse(raw); } catch (e) {}
    if (saved && saved.id === 'custom') {
      customDraft = {
        surface: saved.surface || 'optics',
        accent: saved.accent || '#08796e',
        trace: saved.trace || '#50d4ba',
        peak: saved.peak || '#ffd166',
      };
    }
    applyPalette(saved || { id: DEFAULT_ID }, { persist: false });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
