import { FEATURE_FLAGS, applyFlagAttributes, enabledFlags, setFlag } from '../platform/featureFlags';

/** Small `?dev=1` popover listing the taste-experiment flags. Separate from the QA drawer on purpose. */
export function mountFlagsPanel(): void {
  document.getElementById('dev-flags-root')?.remove();
  const host = document.createElement('div');
  host.id = 'dev-flags-root';
  host.style.cssText =
    'position:fixed;left:12px;bottom:12px;z-index:2147483000;font:12px/1.4 ui-sans-serif,system-ui;color:#e8edf5';
  document.body.appendChild(host);

  let open = false;
  const render = (): void => {
    const on = enabledFlags();
    const rows = FEATURE_FLAGS.map(
      (f) => `<label style="display:block;padding:8px 0;border-top:1px solid #ffffff1a;cursor:pointer">
        <input type="checkbox" data-flag-id="${f.id}" ${on.has(f.id) ? 'checked' : ''} />
        <b>${f.label}</b><br /><span style="opacity:.8">${f.summary}</span><br />
        <span style="opacity:.6">Test: ${f.howToTest}</span></label>`
    ).join('');
    host.innerHTML = `
      <button type="button" id="dev-flags-toggle" style="background:#141a26e6;color:inherit;border:1px solid #ffffff33;border-radius:14px;padding:4px 10px;cursor:pointer">
        FLAGS · ${on.size} on</button>
      <div id="dev-flags-panel" style="display:${open ? 'block' : 'none'};margin-top:6px;width:320px;max-height:60vh;overflow:auto;background:#0d121ce6;border:1px solid #ffffff33;border-radius:10px;padding:4px 12px">
        <div style="padding:6px 0;opacity:.7">Experiments, off by default. Link form: ?flags=id1,id2</div>${rows}</div>`;
    host.querySelector('#dev-flags-toggle')?.addEventListener('click', () => {
      open = !open;
      render();
    });
    host.querySelectorAll<HTMLInputElement>('input[data-flag-id]').forEach((el) =>
      el.addEventListener('change', () => {
        setFlag(el.dataset.flagId!, el.checked);
        render();
      })
    );
  };
  applyFlagAttributes();
  render();
}
