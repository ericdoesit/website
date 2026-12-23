const titleHTML = p.title.replace('\n', '<br>');
document.getElementById('project-category').textContent = p.categoryLabel || p.tags.map(t => t.charAt(0).toUpperCase() + t.slice(1)).join(' / ');
document.getElementById('project-title').innerHTML = titleHTML;
document.getElementById('project-deliverable').textContent = p.deliverable || '';
document.getElementById('project-challenge').textContent = p.challenge || '';
document.getElementById('project-solution').textContent = p.solution || '';
document.getElementById('project-logic').textContent = p.logic || '';
if (p.imageNote) {
  const noteEl = document.createElement('p');
  noteEl.className = 'image-note fade-in';
  noteEl.innerHTML = p.imageNote;
  document.getElementById('image-grid').insertAdjacentElement('afterend', noteEl);
}

if (p.motionSection) {
  document.getElementById('motion-label').textContent = 'Motion';
  document.getElementById('motion-intro').style.display = 'none';
  document.getElementById('motion-concepts').innerHTML = (p.motionSection.concepts || [])
    .map(c => `<div><p class="motion-concept__title">${c.title}</p><p class="motion-concept__body">${c.body}</p></div>`)
    .join('');
} else {
  if (!p.videos || !p.videos.length) {
    document.querySelector('.movie-section').style.display = 'none';
  } else {
    if (p.categoryLabel === 'Motion') {
      document.querySelector('.movie-section .section-header').style.display = 'none';
    }
    document.getElementById('motion-intro').style.display = 'none';
    document.getElementById('motion-concepts').style.display = 'none';
  }
}

if (p.images && p.images.length) {
  const grid = document.getElementById('image-grid');
  const cols = p.imageColumns || 2;
  grid.classList.add(`image-grid-${cols}`);
  if (p.imageMaxHeight) {
    grid.style.setProperty('--image-max-height', `${p.imageMaxHeight}px`);
    grid.style.setProperty('--image-columns', cols);
    grid.classList.add('image-grid--capped');
  }
  grid.innerHTML = p.images
    .map((src, idx) => `<img class="image-thumb" src="${src}" loading="eager" alt="${p.title.replace('\n', ' ')} - image ${idx + 1}">`)
    .join('');
} else {
  document.getElementById('image-grid').style.display = 'none';
}

if (p.videos && p.videos.length) {
  const media = document.getElementById('movie-media');
  if (p.videoMaxHeight) {
    const [rw, rh] = (p.videos[0].ratio || '16/9').split('/').map(Number);
    const maxW = Math.round(p.videoMaxHeight * rw / rh);
    media.style.gridTemplateColumns = '1fr';
    media.style.maxWidth = `${maxW}px`;
    media.style.margin = '0 auto';
  }
  media.innerHTML = p.videos
    .map(v => {
      const [rw, rh] = (v.ratio || '16/9').split('/').map(Number);
      const span = rw > rh ? 'grid-column:1/-1;' : '';
      const src = v.platform === 'youtube' ? `https://www.youtube.com/embed/${v.id}` : `https://player.vimeo.com/video/${v.id}?title=0&byline=0&portrait=0`;
      const allow = v.platform === 'youtube' ? 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' : 'autoplay; fullscreen; picture-in-picture';
      const ref = v.platform === 'youtube' ? ' referrerpolicy="strict-origin-when-cross-origin"' : '';
      return `<div class="video-embed" style="${span}aspect-ratio:${v.ratio || '16/9'}"><iframe src="${src}" title="Video player" allow="${allow}"${ref} allowfullscreen></iframe></div>`;
    })
    .join('');
}

function renderBlock(block) {
  switch (block.type) {
    case 'video':
      return `<div class="section-block-video fade-in"><div class="video-embed" style="aspect-ratio:${block.ratio||'16/9'}"><iframe src="https://player.vimeo.com/video/${block.id}?title=0&byline=0&portrait=0" title="Video player" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div></div>`;
    case 'videos': {
      const cols = block.columns || 2;
      const embeds = block.items.map(v =>
        `<div class="video-embed" style="aspect-ratio:${v.ratio||'1/1'}"><iframe src="https://player.vimeo.com/video/${v.id}?title=0&byline=0&portrait=0" title="Video player" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
      ).join('');
      return `<div class="fade-in" style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:10px;padding:10px 20px">${embeds}</div>`;
    }
    case 'credits':
      return `<div class="credits-block fade-in"><p class="credits-label">Credits</p>${block.lines.map(l=>`<p>${l}</p>`).join('')}</div>`;
    case 'text':
      return `<p class="section-text fade-in">${block.body}</p>`;
    case 'images': {
      const cols = block.columns || 2;
      return `<div class="image-grid image-grid-${cols} fade-in">${block.items.map((src,idx)=>`<img class="image-thumb" src="${src}" loading="lazy" alt="${p.title.replace('\n', ' ')} - section image ${idx + 1}">`).join('')}</div>`;
    }
    case 'quote':
      return `<div class="quote-block fade-in"><p>${block.text}</p></div>`;
    case 'caption':
      return `<p class="section-caption fade-in">${block.body}</p>`;
    case 'figma':
      return `<div class="figma-embed fade-in"><div class="figma-embed__inner"><iframe src="${block.src}" title="Figma design" allowfullscreen></iframe></div></div>`;
    case 'iframe':
      return `<div class="section-block-video fade-in"><div class="video-embed" style="aspect-ratio:${block.ratio||'16/9'}"><iframe src="${block.src}" title="${block.title || 'Interactive player'}" allow="autoplay; fullscreen" allowfullscreen></iframe></div></div>`;
    case 'link':
      return `<div class="section-link fade-in"><a class="section-link-btn" href="${block.url}" target="_blank" rel="noopener">${block.label}</a></div>`;
    case 'figures':
      return `<div class="ag-figures fade-in">${block.items.map(f => `<figure class="ag-figures__item" style="flex:${f.ratio}"><img class="image-thumb" src="${f.src}" alt="${f.alt || ''}" loading="lazy">${f.caption ? `<figcaption class="section-caption">${f.caption}</figcaption>` : ''}</figure>`).join('')}</div>`;
    case 'clips': {
      // Self-hosted MP4s. Clips sit in one row, widths proportional to their
      // aspect ratio so heights match. `autoplay` clips start muted with no
      // controls; all others wait for play. `loop` repeats once started.
      const clip = (c) => {
        const attrs = (c.autoplay ? 'autoplay muted' : 'controls preload="metadata"') +
          (c.loop ? ' loop' : '') + ' playsinline';
        return `<figure class="ag-figures__item clip" style="flex:${c.ratio}">` +
          `<video class="clip__video" src="${c.src}"${c.poster ? ` poster="${c.poster}"` : ''} ${attrs} style="aspect-ratio:${c.ratio}"></video>` +
          (c.caption ? `<figcaption class="section-caption">${c.caption}</figcaption>` : '') + `</figure>`;
      };
      return `<div class="ag-figures ag-figures--clips fade-in">${block.items.map(clip).join('')}</div>`;
    }
    case 'figure':
      return `<figure class="ag-figure fade-in" style="--figure-max:${block.maxWidth || 720}px"><img class="image-thumb" src="${block.src}" alt="${block.alt || ''}" loading="lazy">${block.caption ? `<figcaption class="section-caption">${block.caption}</figcaption>` : ''}</figure>`;
    case 'lede':
      return `<p class="ag-lede fade-in">${block.body}</p>`;
    case 'facts':
      return `<dl class="ag-facts fade-in">${block.items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
    case 'cards':
      return `<div class="ag-cards fade-in">${block.items.map(([t, b]) => `<div class="ag-card"><span class="ag-card__label">${t}</span><p class="ag-card__body">${b}</p></div>`).join('')}</div>`;
    case 'concepts':
      return `<div class="motion-concepts fade-in">${block.items.map(([t, b]) => `<div><p class="motion-concept__title">${t}</p><p class="motion-concept__body">${b}</p></div>`).join('')}</div>`;
    case 'steps':
      return `<ol class="ag-steps fade-in">${block.items.map(([t, b], i) => `<li class="ag-step"><span class="ag-step__num">${String(i + 1).padStart(2, '0')}</span><span class="ag-step__title">${t}</span><p class="ag-step__body">${b}</p></li>`).join('')}</ol>`;
    case 'pills':
      return `<ul class="ag-stack fade-in">${block.items.map(t => `<li>${t}</li>`).join('')}</ul>`;
    case 'pipeline': {
      const node = (n) => `<div class="ag-node${n.accent ? ' ag-node--agent' : ''}${n.app ? ' ag-node--app' : ''}">` +
        `<span class="ag-node__kicker">${n.kicker}</span><span class="ag-node__title">${n.title}</span>` +
        (n.body ? `<span class="ag-node__body">${n.body}</span>` : '') +
        (n.kit ? `<ul class="ag-node__kit">${n.kit.map(k => `<li>${k}</li>`).join('')}</ul>` : '') + `</div>`;
      const cells = block.nodes.map(n => n.stack
        ? `<div class="ag-pipe__apps">${n.stack.map(s => node({ ...s, app: true })).join('')}</div>`
        : node(n));
      const loop = block.loop ? `<div class="ag-pipe__loop" aria-hidden="true"><span class="ag-pipe__loop-label">${block.loop}</span></div>` : '';
      return `<figure class="ag-pipe fade-in" aria-label="${block.label || ''}"><div class="ag-pipe__row">${cells.join('<div class="ag-arrow" aria-hidden="true"></div>')}</div>${loop}</figure>`;
    }
    case 'storyboards':
      return `<div class="ag-boards">${block.items.map(b =>
        `<div class="ag-board fade-in" data-src="${b.src}" data-count="${b.count || 8}" data-title="${b.title}"${b.sync ? ` data-sync="${b.sync}"` : ''}>` +
        `<div class="ag-board__head"><span class="ag-board__title">${b.title}</span><span class="ag-board__count"></span></div></div>`).join('')}</div>`;
  }
  return '';
}

// Storyboard viewers: a main frame plus a thumbnail strip. Clicking the main
// frame steps forward (wrapping); clicking a thumbnail jumps to it. Boards that
// share data-sync step together. Thumbs live in <dir>/thumbs/<name>-N.webp.
function initStoryboards() {
  const boards = Array.from(document.querySelectorAll('.ag-board[data-src]'));
  const pad = (n) => String(n).padStart(2, '0');
  const show = (b, i) => {
    b._index = i;
    b._img.src = `${b._src}-${i + 1}.webp`;
    b._img.alt = `${b._title}, frame ${i + 1} of ${b._count}`;
    b._thumbs.forEach((t, k) => {
      t.classList.toggle('active', k === i);
      if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
    b._counter.textContent = `${pad(i + 1)} / ${pad(b._count)}`;
    new Image().src = `${b._src}-${(i + 1) % b._count + 1}.webp`;
  };
  const go = (b, i) => {
    const g = b.dataset.sync;
    (g ? boards.filter(x => x.dataset.sync === g) : [b]).forEach(x => show(x, Math.min(i, x._count - 1)));
  };
  boards.forEach(b => {
    const src = b.dataset.src, count = parseInt(b.dataset.count, 10), title = b.dataset.title;
    const cut = src.lastIndexOf('/');
    const thumbSrc = `${src.slice(0, cut)}/thumbs${src.slice(cut)}`;
    const main = document.createElement('button');
    main.type = 'button';
    main.className = 'ag-board__main';
    main.setAttribute('aria-label', `${title}: next frame`);
    const img = document.createElement('img');
    img.loading = 'lazy';
    main.appendChild(img);
    const strip = document.createElement('div');
    strip.className = 'ag-board__thumbs';
    const thumbs = [];
    for (let i = 1; i <= count; i++) {
      const t = document.createElement('button');
      t.type = 'button';
      t.className = 'ag-board__thumb';
      t.setAttribute('aria-label', `${title}: frame ${i}`);
      t.innerHTML = `<img src="${thumbSrc}-${i}.webp" alt="" loading="lazy">`;
      t.addEventListener('click', () => go(b, i - 1));
      strip.appendChild(t);
      thumbs.push(t);
    }
    main.addEventListener('click', () => go(b, (b._index + 1) % count));
    b.append(main, strip);
    Object.assign(b, { _src: src, _count: count, _title: title, _img: img, _thumbs: thumbs, _counter: b.querySelector('.ag-board__count') });
    show(b, 0);
  });
}

function renderSection(sec, i) {
  const header = !sec.label ? '' : `<div class="section-header fade-in"><span class="section-header__label">${sec.label}</span><div class="section-header__line"></div></div>`;
  return header + sec.blocks.map(renderBlock).join('');
}

const keys = Object.keys(window.PROJECTS);
const navIdx = keys.indexOf(id);
const prevId = navIdx > 0 ? keys[navIdx - 1] : null;
const nextId = navIdx < keys.length - 1 ? keys[navIdx + 1] : null;

const prevBtn = document.getElementById('nav-prev');
const nextBtn = document.getElementById('nav-next');

if (prevId) prevBtn.href = `project.html?id=${prevId}`;
else prevBtn.style.display = 'none';

if (nextId) nextBtn.href = `project.html?id=${nextId}`;
else nextBtn.style.display = 'none';

if (window.matchMedia('(min-width: 769px)').matches) {
  const navBtns = [prevBtn, nextBtn].filter(b => b.style.display !== 'none');
  const hoverTransition = 'background 0.3s cubic-bezier(.12,.23,.5,1), color 0.3s cubic-bezier(.12,.23,.5,1)';
  const returnTransition = `transform 1.25s cubic-bezier(0,0,0.15,1), ${hoverTransition}`;
  let offset = 0;
  let lastScrollY = window.scrollY;
  let returnTimer = null;

  window.addEventListener('scroll', () => {
    const delta = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    offset = Math.max(-800, Math.min(800, offset - delta * 0.22));

    navBtns.forEach(b => {
      b.style.transition = hoverTransition;
      b.style.transform = `translateY(calc(-50% + ${offset}px))`;
    });

    clearTimeout(returnTimer);
    returnTimer = setTimeout(() => {
      offset = 0;
      navBtns.forEach(b => {
        b.style.transition = returnTransition;
        b.style.transform = 'translateY(-50%)';
      });
    }, 80);
  });
}

if (p.credits && p.credits.length) {
  const lines = p.credits.map(c =>
    `<p>${c.role} — ${c.url ? `<a href="${c.url}" target="_blank" rel="noopener">${c.name}</a>` : c.name}</p>`
  ).join('');
  document.querySelector('.page-footer').insertAdjacentHTML('beforebegin',
    `<div class="credits-block fade-in"><p class="credits-label">Credits</p>${lines}</div>`
  );
}

if (p.sections) {
  document.getElementById('image-grid').style.display = 'none';
  const existingNote = document.querySelector('.image-note');
  if (existingNote) existingNote.style.display = 'none';
  document.querySelector('.movie-section').style.display = 'none';
  document.querySelector('.page-footer').insertAdjacentHTML('beforebegin', p.sections.map((sec, i) => renderSection(sec, i)).join(''));
  initStoryboards();
}
