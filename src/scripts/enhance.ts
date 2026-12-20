const STORAGE_KEY = 'chriserus-theme';
const LIGHT = '#f2ebe0';
const DARK = '#101317';

type Theme = 'dark' | 'light';

function currentTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function setTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* private mode */
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? LIGHT : DARK);
  syncThemeControls(theme);
}

function syncThemeControls(theme: Theme) {
  const nextLight = theme !== 'light';
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((button) => {
    const label = nextLight ? button.dataset.labelLight : button.dataset.labelDark;
    if (label) button.setAttribute('aria-label', label);
    button.setAttribute('aria-pressed', String(theme === 'light'));
  });
  document.querySelectorAll<HTMLElement>('[data-cmd-action="theme"] .cmd-label').forEach((el) => {
    const dialog = document.getElementById('command-palette');
    const label = nextLight ? dialog?.dataset.themeLight : dialog?.dataset.themeDark;
    if (label) el.textContent = label;
  });
}

function toggleTheme() {
  setTheme(currentTheme() === 'light' ? 'dark' : 'light');
}

const dialog = document.getElementById('command-palette') as HTMLDialogElement | null;
const openers = document.querySelectorAll('[data-cmd-open]');
const input = dialog?.querySelector<HTMLInputElement>('[data-cmd-input]');
const list = dialog?.querySelector<HTMLElement>('[data-cmd-list]');
const empty = dialog?.querySelector<HTMLElement>('[data-cmd-empty]');
const live = dialog?.querySelector<HTMLElement>('[data-cmd-status]');
const items = () => Array.from(dialog?.querySelectorAll<HTMLElement>('.cmd-item') ?? []);

function isTypingTarget(el: EventTarget | null) {
  if (!(el instanceof HTMLElement)) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}

function visibleItems() {
  return items().filter((item) => !item.hidden);
}

function setActive(index: number) {
  const vis = visibleItems();
  vis.forEach((item) => item.removeAttribute('data-active'));
  const current = vis[index];
  if (!current) return;
  current.setAttribute('data-active', 'true');
  current.scrollIntoView({ block: 'nearest' });
  const optionId = current.id;
  input?.setAttribute('aria-activedescendant', optionId);
}

function activeIndex() {
  return visibleItems().findIndex((item) => item.getAttribute('data-active') === 'true');
}

function filterList(query: string) {
  const q = query.trim().toLowerCase();
  let shown = 0;
  items().forEach((item) => {
    const hay = (item.dataset.label ?? '').toLowerCase();
    const match = !q || hay.includes(q);
    item.hidden = !match;
    if (match) shown += 1;
  });
  if (empty) empty.hidden = shown !== 0;
  if (list) list.hidden = shown === 0;
  if (live) live.textContent = shown === 0 ? (empty?.textContent ?? '') : '';
  setActive(0);
}

function runItem(item: HTMLElement | undefined) {
  if (!item) return;
  const actionBtn = item.querySelector<HTMLElement>('[data-cmd-action]');
  const link = item.querySelector<HTMLAnchorElement>('a');
  if (actionBtn) {
    runAction(actionBtn.dataset.cmdAction);
    return;
  }
  if (link) {
    closePalette();
    if (link.target === '_blank') {
      window.open(link.href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.assign(link.href);
    }
  }
}

async function copyUrl() {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    /* clipboard may be blocked */
  }
  if (live && dialog) {
    live.textContent = dialog.dataset.copyDone ?? '';
  }
}

function runAction(action: string | undefined) {
  if (action === 'theme') {
    toggleTheme();
    closePalette();
    return;
  }
  if (action === 'copy') {
    void copyUrl();
    closePalette();
    return;
  }
  if (action === 'print') {
    closePalette();
    window.print();
    return;
  }
  if (action === 'help') {
    if (input) {
      input.value = '';
      filterList('');
      input.focus();
    }
  }
}

function openPalette() {
  if (!dialog) return;
  if (!dialog.open) dialog.showModal();
  syncThemeControls(currentTheme());
  filterList('');
  if (input) {
    input.value = '';
    input.focus();
  }
  setActive(0);
}

function closePalette() {
  if (dialog?.open) dialog.close();
}

openers.forEach((el) => {
  el.addEventListener('click', (event) => {
    event.preventDefault();
    openPalette();
  });
});

dialog?.querySelector('[data-cmd-close]')?.addEventListener('click', () => closePalette());
dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) closePalette();
});

input?.addEventListener('input', () => filterList(input.value));

dialog?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const vis = visibleItems();
    if (!vis.length) return;
    const delta = event.key === 'ArrowDown' ? 1 : -1;
    const next = (activeIndex() + delta + vis.length) % vis.length;
    setActive(next);
  }
  if (event.key === 'Enter') {
    event.preventDefault();
    runItem(visibleItems()[Math.max(0, activeIndex())]);
  }
});

document.addEventListener('keydown', (event) => {
  const metaK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';
  const slash = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey;
  if (metaK) {
    event.preventDefault();
    dialog?.open ? closePalette() : openPalette();
    return;
  }
  if (slash && !isTypingTarget(event.target) && !dialog?.open) {
    event.preventDefault();
    openPalette();
  }
});

dialog?.querySelectorAll('[data-cmd-action]').forEach((button) => {
  button.addEventListener('click', () => runAction((button as HTMLElement).dataset.cmdAction));
});

document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
  button.addEventListener('click', () => toggleTheme());
});

document.querySelectorAll('.anchor-link').forEach((link) => {
  link.addEventListener('click', async (event) => {
    const href = (link as HTMLAnchorElement).getAttribute('href');
    if (!href?.startsWith('#')) return;
    const url = new URL(href, window.location.href).href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      return;
    }
    event.preventDefault();
    history.replaceState(null, '', href);
  });
});

syncThemeControls(currentTheme());
