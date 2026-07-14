/*
 * theme-core.js — shared between the site pages and the CMS admin preview.
 * Turns content/theme.json into CSS custom-property overrides.
 *
 * The compiled stylesheet (assets/css/site.css) derives its entire palette
 * from a handful of root tokens (--ploy-neutral-primary/-secondary/-inverse,
 * --ploy-text-inverse, --ploy-accent-primary) via var() references and
 * color-mix(). Overriding just those tokens re-colors every derived surface
 * (borders, secondary text, card tints, buttons) consistently.
 */
(function (global) {
  var FONT_PRESETS = {
    inter: '"Inter Variable", system-ui, sans-serif',
    playfair: '"Playfair Display Variable", Georgia, serif',
    georgia: 'Georgia, "Times New Roman", serif',
    times: '"Times New Roman", Times, serif',
    arial: 'Arial, Helvetica, sans-serif',
    system: 'system-ui, -apple-system, sans-serif',
    courier: '"Courier New", Courier, monospace',
  };

  var FONT_OPTIONS = [
    { id: 'inter', label: 'Inter (default body)' },
    { id: 'playfair', label: 'Playfair Display (default heading)' },
    { id: 'georgia', label: 'Georgia (serif)' },
    { id: 'times', label: 'Times New Roman (serif)' },
    { id: 'arial', label: 'Arial (sans-serif)' },
    { id: 'system', label: 'System UI (sans-serif)' },
    { id: 'courier', label: 'Courier New (monospace)' },
    { id: 'custom', label: 'Custom…' },
  ];

  function fontStack(preset, custom) {
    if (preset === 'custom') return custom || FONT_PRESETS.inter;
    return FONT_PRESETS[preset] || FONT_PRESETS.inter;
  }

  function cssVars(theme) {
    var c = (theme && theme.colors) || {};
    var f = (theme && theme.fonts) || {};
    var heading = fontStack(f.headingPreset, f.headingCustom);
    var body = fontStack(f.bodyPreset, f.bodyCustom);
    return {
      '--ploy-neutral-primary': c.background,
      '--ploy-neutral-secondary': c.surface,
      '--ploy-neutral-inverse': c.ink,
      '--ploy-text-inverse': c.onDark,
      '--ploy-accent-primary': c.accent,
      '--font-heading': heading,
      '--font-body': body,
      '--font-mono': body,
      '--font-eyebrow': body,
      '--font-button': body,
    };
  }

  function apply(doc, theme) {
    if (!theme) return;
    var vars = cssVars(theme);
    var root = doc.documentElement;
    Object.keys(vars).forEach(function (k) {
      var v = vars[k];
      if (v) root.style.setProperty(k, v);
    });
  }

  global.PloyTheme = {
    FONT_PRESETS: FONT_PRESETS,
    FONT_OPTIONS: FONT_OPTIONS,
    fontStack: fontStack,
    cssVars: cssVars,
    apply: apply,
  };
})(window);
