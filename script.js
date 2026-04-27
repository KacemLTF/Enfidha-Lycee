/* =========================================================
   Study Hub — page renderer (vanilla HTML/CSS/JS)
   Each page calls renderXxx() at the bottom of the HTML.
   ========================================================= */

/* ---------- Tiny DOM helpers ---------- */
function el(tag, attrs, children) {
  attrs = attrs || {};
  const node = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'class') node.className = attrs[k];
    else if (k === 'html') node.innerHTML = attrs[k];
    else if (k.startsWith('on') && typeof attrs[k] === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
    } else node.setAttribute(k, attrs[k]);
  }
  (Array.isArray(children) ? children : [children]).forEach(c => {
    if (c == null || c === false) return;
    node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  });
  return node;
}

function svg(name) {
  const i = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    arrowUR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    sigma: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 4H6l6 8-6 8h12"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></svg>',
    atom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="11" ry="4.5"/><ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.5" transform="rotate(-60 12 12)"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg>',
    bookOpen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6"/><path d="M2 10 12 5l10 5-10 5z"/><path d="M6 12v5a6 3 0 0 0 12 0v-5"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m20 6-11 11-5-5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
  };
  const wrap = document.createElement('span');
  wrap.innerHTML = i[name] || '';
  return wrap.firstChild;
}

/* ---------- Shared chrome ---------- */
function renderNavBar(activePath) {
  const links = [
    { href: 'index.html', key: 'nav.home', shortKey: 'nav.home', match: ['index.html', 'home'] },
    { href: 'year.html?year=2nd-year', key: 'nav.2nd-year', shortKey: 'nav.2nd-year.short', match: ['2nd-year'] },
    { href: 'year.html?year=3rd-year', key: 'nav.3rd-year', shortKey: 'nav.3rd-year.short', match: ['3rd-year'] },
    { href: 'year.html?year=4th-year', key: 'nav.4th-year', shortKey: 'nav.4th-year.short', match: ['4th-year'] }
  ];
  const isActive = (m) => m.some(tok => activePath.includes(tok));

  const brand = el('a', { href: 'index.html', class: 'brand' }, [
    el('span', { class: 'brand-mark' }, [svg('cap')]),
    el('span', { class: 'brand-name' }, t('brand.name'))
  ]);

  const desktop = el('nav', { class: 'nav-links glass-soft' }, links.map(l =>
    el('a', { href: l.href, class: isActive(l.match) ? 'active' : '' }, t(l.key))
  ));

  const mobile = el('nav', { class: 'nav-links-mobile glass-soft' }, links.slice(1).map(l =>
    el('a', { href: l.href, class: isActive(l.match) ? 'active' : '' }, t(l.shortKey))
  ));

  return el('header', { class: 'navbar' }, [
    el('div', { class: 'navbar-inner' }, [brand, desktop, mobile])
  ]);
}

function renderBackButton(href, label) {
  const ico = svg(getDir() === 'rtl' ? 'arrowRight' : 'arrowLeft');
  return el('a', { href, class: 'back-btn glass-soft' }, [
    ico,
    el('span', {}, label || t('back.home'))
  ]);
}

function renderSignature() {
  return el('div', { class: 'signature' }, t('signature'));
}

/* ---------- Settings (gear icon + popup) ---------- */
function renderSettings() {
  const root = el('div', { class: 'settings-root' });

  const button = el('button', {
    type: 'button',
    class: 'settings-btn glass-soft',
    'aria-label': t('settings.open'),
    onClick: () => {
      panel.classList.toggle('open');
    }
  }, [svg('settings')]);

  const langButtons = LANGS.map(lng => {
    const active = lng.code === getLang();
    return el('button', {
      type: 'button',
      class: 'lang-row' + (active ? ' active' : ''),
      onClick: () => applyLang(lng.code)
    }, [
      el('span', { class: 'lang-row-left' }, [
        el('span', { class: 'flag' + (active ? ' active' : '') }, lng.flag),
        el('span', {}, lng.label)
      ]),
      active ? svg('check') : null
    ]);
  });

  const themeGroup = el('div', { class: 'theme-group' }, [
    el('button', {
      type: 'button',
      class: 'theme-btn' + (getTheme() === 'dark' ? ' active' : ''),
      onClick: () => applyTheme('dark')
    }, [svg('moon'), el('span', {}, t('settings.theme.dark'))]),
    el('button', {
      type: 'button',
      class: 'theme-btn' + (getTheme() === 'light' ? ' active' : ''),
      onClick: () => applyTheme('light')
    }, [svg('sun'), el('span', {}, t('settings.theme.light'))])
  ]);

  const panel = el('div', { class: 'settings-panel glass' }, [
    el('p', { class: 'settings-title' }, t('settings.title')),
    el('p', { class: 'settings-label' }, t('settings.language')),
    el('div', { class: 'lang-list' }, langButtons),
    el('p', { class: 'settings-label' }, t('settings.theme')),
    themeGroup
  ]);

  root.appendChild(button);
  root.appendChild(panel);

  // Click outside to close
  setTimeout(() => {
    document.addEventListener('mousedown', function onDoc(e) {
      if (!root.contains(e.target)) panel.classList.remove('open');
    });
  }, 0);

  return root;
}

/* ---------- Page renderers ---------- */
function clearBody() {
  while (document.body.firstChild) document.body.removeChild(document.body.firstChild);
}

function renderHome() {
  window.__rerender = renderHome;
  clearBody();
  document.body.appendChild(renderNavBar('home'));
  document.body.appendChild(renderSettings());

  const hero = el('div', { class: 'hero' }, [
    el('span', { class: 'eyebrow glass-soft fade-up' }, [
      el('span', { class: 'dot' }), t('home.eyebrow')
    ]),
    el('h1', { class: 'fade-up delay-1', html:
      `${escapeHtml(t('home.title.before'))} <span class="text-gradient">${escapeHtml(t('home.title.gradient'))}</span>${escapeHtml(t('home.title.after'))}` }),
    el('p', { class: 'fade-up delay-2' }, t('home.subtitle'))
  ]);

  const grid = el('div', { class: 'grid-3' }, CURRICULUM.map((year, i) => {
    const num = year.slug.replace(/\D/g, '');
    return el('a', {
      href: `year.html?year=${year.slug}`,
      class: `card glass year-${num} fade-up delay-${i + 3}`
    }, [
      el('div', { class: 'wash' }),
      el('div', { class: 'ghost-num' }, num),
      el('span', { class: 'tag' }, t('level.' + year.level)),
      el('h2', { class: 'year-title' }, t(year.nameKey)),
      el('div', { class: 'card-foot' }, [
        el('span', { class: 'meta' }, [svg('book'), t('home.card.meta')]),
        el('span', { class: 'arrow' }, [svg('arrowUR')])
      ])
    ]);
  }));

  const tip = el('p', { class: 'foot-tip fade-up delay-6' }, t('home.tip'));

  document.body.appendChild(el('main', { class: 'page' }, [
    el('div', { class: 'container' }, [hero, grid, tip])
  ]));
  document.body.appendChild(renderSignature());
}

function renderYearPage() {
  window.__rerender = renderYearPage;
  clearBody();
  const params = new URLSearchParams(location.search);
  const year = getYear(params.get('year') || '');
  document.body.appendChild(renderNavBar(`year=${params.get('year') || ''}`));
  document.body.appendChild(renderSettings());

  if (!year) { renderNotFoundBody(); return; }

  document.body.appendChild(renderBackButton('index.html', t('nav.home')));

  const header = el('div', { class: 'hero' }, [
    el('span', { class: 'eyebrow glass-soft fade-up' },
      t('year.eyebrow', { level: t('level.' + year.level) })
    ),
    el('h1', { class: 'fade-up delay-1', html:
      `<span class="text-gradient">${escapeHtml(t(year.nameKey))}</span>${escapeHtml(t('year.title.suffix'))}` }),
    el('p', { class: 'fade-up delay-2' }, t('year.subtitle'))
  ]);

  const subjectIconMap = {
    'mathematics': 'sigma',
    'computer-science': 'code',
    'physics': 'atom'
  };

  const grid = el('div', { class: 'grid-3' }, year.subjects.map((subject, i) =>
    el('a', {
      href: `subject.html?year=${year.slug}&subject=${subject.slug}`,
      class: `card glass subj-${subject.slug} fade-up delay-${i + 3}`
    }, [
      el('div', { class: 'wash' }),
      el('div', { class: 'subj-icon' }, [svg(subjectIconMap[subject.slug] || 'file')]),
      el('h3', { class: 'subject-title' }, t(subject.nameKey)),
      el('p', { class: 'subj-blurb' }, t(subject.blurbKey, { level: t('level.' + year.level) })),
      el('div', { class: 'card-foot' }, [
        el('div', { class: 'chip-row' }, [
          el('span', { class: 'chip' }, t('subject.section.courses')),
          el('span', { class: 'chip' }, t('subject.section.exercises'))
        ]),
        el('span', { class: 'arrow' }, [svg('arrowUR')])
      ])
    ])
  ));

  document.body.appendChild(el('main', { class: 'page' }, [
    el('div', { class: 'container' }, [header, grid])
  ]));
  document.body.appendChild(renderSignature());
}

function renderSubjectPage() {
  window.__rerender = renderSubjectPage;
  clearBody();
  const params = new URLSearchParams(location.search);
  const yearSlug = params.get('year') || '';
  const subjectSlug = params.get('subject') || '';
  document.body.appendChild(renderNavBar(`year=${yearSlug}`));
  document.body.appendChild(renderSettings());

  const data = getSubject(yearSlug, subjectSlug);
  if (!data) { renderNotFoundBody(); return; }
  const { year, subject } = data;

  document.body.appendChild(renderBackButton(`year.html?year=${year.slug}`, t(year.nameKey)));

  const subjectIconMap = {
    'mathematics': 'sigma',
    'computer-science': 'code',
    'physics': 'atom'
  };

  const header = el('div', { class: 'subject-header fade-up' }, [
    el('div', { class: 'left' }, [
      el('div', { class: 'subj-icon' }, [svg(subjectIconMap[subject.slug] || 'file')]),
      el('div', {}, [
        el('p', { class: 'eyebrow-sm' }, t(year.nameKey)),
        el('h1', {}, t(subject.nameKey))
      ])
    ]),
    el('p', { class: 'right' }, t(subject.blurbKey, { level: t('level.' + year.level) }))
  ]);

  const courses = subject.sections.find(s => s.type === 'courses');
  const exercises = subject.sections.find(s => s.type === 'exercises');

  function renderSection(section, titleKey, descKey, icon, accent) {
    const head = el('div', { class: 'section-head' }, [
      el('div', { class: 'ico ' + (accent === 'accent' ? 'accent' : '') }, [svg(icon)]),
      el('div', {}, [
        el('h2', {}, t(titleKey)),
        el('p', {}, t(descKey))
      ])
    ]);

    const list = el('div', { class: 'trimester-list' },
      section.trimesters.map((tr, i) =>
        el('div', { class: `trimester glass fade-up delay-${i + 2}` }, [
          el('div', { class: 'trimester-head' }, [
            el('h3', {}, t(trimesterKey(tr.trimester))),
            el('span', { class: 'count ' + (accent === 'accent' ? 'accent' : '') },
              t('subject.trimester.count', { n: tr.trimester, count: tr.items.length }))
          ]),
          el('ul', { class: 'item-list' },
            tr.items.map(item =>
              el('li', {},
                el('a', { href: item.file, download: '', class: 'item' }, [
                  el('span', { class: 'left' }, [
                    (() => { const f = svg('file'); f.classList = 'file-ico'; return f; })(),
                    el('span', { class: 'title' }, t(item.key))
                  ]),
                  el('span', { class: 'badge' }, [svg('download'), t('subject.badge.pdf')])
                ])
              )
            )
          )
        ])
      )
    );

    return el('section', { class: 'fade-up delay-1' }, [head, list]);
  }

  const sections = el('div', { class: 'sections' }, [
    courses ? renderSection(courses, 'subject.section.courses', 'subject.section.courses.desc', 'bookOpen', 'primary') : null,
    exercises ? renderSection(exercises, 'subject.section.exercises', 'subject.section.exercises.desc', 'wrench', 'accent') : null
  ]);

  document.body.appendChild(el('main', { class: 'page' }, [
    el('div', { class: 'container' }, [header, sections])
  ]));
  document.body.appendChild(renderSignature());
}

function renderNotFoundBody() {
  document.body.appendChild(el('main', { class: 'page' }, [
    el('div', { class: 'container hero' }, [
      el('h1', { class: 'fade-up' }, t('notfound.title')),
      el('p', { class: 'fade-up delay-1' }, t('notfound.subtitle')),
      el('a', { href: 'index.html', class: 'eyebrow glass-soft fade-up delay-2', style: 'margin-top:2rem;' },
        t('notfound.back'))
    ])
  ]));
  document.body.appendChild(renderSignature());
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}
