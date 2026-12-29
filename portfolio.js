const navToggle = document.querySelector('#nav-toggle');
const navLinks = document.querySelector('#nav-links');

navToggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navToggle.innerHTML = `<i class="fa-solid ${open ? 'fa-xmark' : 'fa-bars'}"></i>`;
});

navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle?.setAttribute('aria-expanded', 'false');
  if (navToggle) navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}));

document.querySelector('#year').textContent = new Date().getFullYear();

const safeText = (value, fallback = '') => typeof value === 'string' && value.trim() ? value.trim() : fallback;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealObserver = 'IntersectionObserver' in window && !reducedMotion
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
  : null;

document.documentElement.classList.add('motion-ready');
function revealOnScroll(element, index = 0) {
  element.classList.add('reveal');
  element.style.setProperty('--reveal-delay', `${(index % 4) * 65}ms`);
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add('is-visible');
}

document.querySelectorAll('.hero-copy,.hero-portrait,.section-heading,.stat,.achievement-card,.paper-card')
  .forEach((element, index) => revealOnScroll(element, index));

function renderVideos(videos) {
  const grid = document.querySelector('#video-grid');
  if (!grid) return;
  grid.replaceChildren();
  videos.forEach(video => {
    const card = document.createElement('a');
    card.className = 'video-card';
    card.href = video.url || `https://www.youtube.com/watch?v=${encodeURIComponent(video.id)}`;
    card.target = '_blank';
    card.rel = 'noopener';
    card.setAttribute('aria-label', `Watch ${safeText(video.title, 'YouTube video')}`);

    const thumb = document.createElement('div');
    thumb.className = 'video-thumb';
    const image = document.createElement('img');
    image.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/hqdefault.jpg`;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.onerror = () => { image.src = `https://i.ytimg.com/vi/${encodeURIComponent(video.id)}/mqdefault.jpg`; };
    const play = document.createElement('span');
    play.className = 'play-button';
    play.innerHTML = '<i class="fa-solid fa-play"></i>';
    thumb.append(image, play);
    if (video.durationLabel && video.durationLabel !== '0:00') {
      const duration = document.createElement('span');
      duration.className = 'video-duration';
      duration.textContent = video.durationLabel;
      thumb.append(duration);
    }
    const title = document.createElement('h3');
    title.className = 'video-title';
    title.textContent = safeText(video.title, 'Untitled video');
    const meta = document.createElement('p');
    meta.className = 'video-meta';
    meta.textContent = video.isShort ? 'YouTube Short' : 'YouTube video';
    card.append(thumb, title, meta);
    grid.append(card);
    revealOnScroll(card, grid.children.length - 1);
  });
}

async function loadVideos() {
  try {
    const response = await fetch('assets/youtube.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Video list unavailable');
    const feed = await response.json();
    renderVideos(Array.isArray(feed.videos) ? feed.videos : []);
  } catch (error) {
    const grid = document.querySelector('#video-grid');
    grid.innerHTML = '<p class="loading-note">Videos are temporarily unavailable. <a href="https://www.youtube.com/@PrashannaDeveloper">Open the channel →</a></p>';
  }
}

const pinnedNames = ['JERRY-V4', 'CYPHEX', 'PROMPT-GUARDRAILS', 'NEURAQUIRE', 'Spatial_Preception', 'Project_BALANCE', 'NATERIDA'];
const repoApi = 'https://api.github.com/repos/dev-prashanna';

async function readmeCover(repo) {
  const branch = repo.default_branch || 'main';
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);
    const response = await fetch(`https://raw.githubusercontent.com/dev-prashanna/${encodeURIComponent(repo.name)}/${encodeURIComponent(branch)}/README.md`, { signal: controller.signal });
    clearTimeout(timeout);
    if (!response.ok) return null;
    const markdown = await response.text();
    const candidates = [];
    for (const match of markdown.matchAll(/!\[[^\]]*\]\(([^\s)]+)(?:\s+[^)]*)?\)/g)) candidates.push(match[1]);
    for (const match of markdown.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)) candidates.push(match[1]);
    const candidate = candidates.find(value => !/shields\.io|badgen|badge/i.test(value));
    if (!candidate) return null;
    if (/^https?:\/\//i.test(candidate)) return candidate;
    if (candidate.startsWith('//')) return `https:${candidate}`;
    const clean = candidate.replace(/^\.\//, '').replace(/^\//, '');
    return `https://raw.githubusercontent.com/dev-prashanna/${encodeURIComponent(repo.name)}/${encodeURIComponent(branch)}/${clean.split('/').map(encodeURIComponent).join('/')}`;
  } catch { return null; }
}

function repoCard(repo, index, cover) {
  const card = document.createElement('article');
  card.className = `repo-card${index === 0 ? ' featured' : ''}`;
  const coverWrap = document.createElement('div');
  coverWrap.className = 'repo-cover';
  const image = document.createElement('img');
  image.src = cover || `https://opengraph.githubassets.com/1/dev-prashanna/${encodeURIComponent(repo.name)}`;
  image.alt = `${repo.name} repository preview`;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.onerror = () => {
    const fallback = `https://opengraph.githubassets.com/1/dev-prashanna/${encodeURIComponent(repo.name)}`;
    if (image.src !== fallback) image.src = fallback;
  };
  coverWrap.append(image);

  const info = document.createElement('div');
  info.className = 'repo-info';
  const top = document.createElement('div');
  top.className = 'repo-topline';
  const name = document.createElement('h3');
  name.className = 'repo-name';
  name.textContent = repo.name;
  const open = document.createElement('a');
  open.className = 'repo-open';
  open.href = repo.html_url || `https://github.com/dev-prashanna/${encodeURIComponent(repo.name)}`;
  open.target = '_blank'; open.rel = 'noopener'; open.setAttribute('aria-label', `Open ${repo.name} on GitHub`);
  open.innerHTML = '<i class="fa-brands fa-github"></i>';
  top.append(name, open);
  const description = document.createElement('p');
  description.className = 'repo-description';
  description.textContent = safeText(repo.description, 'Open the repository to learn more about this project.');
  const meta = document.createElement('div');
  meta.className = 'repo-meta';
  const language = document.createElement('span');
  language.className = 'repo-language';
  language.textContent = safeText(repo.language, 'Repository');
  const stars = document.createElement('span');
  stars.innerHTML = `<i class="fa-regular fa-star"></i> ${Number(repo.stargazers_count) || 0}`;
  const forks = document.createElement('span');
  forks.innerHTML = `<i class="fa-solid fa-code-fork"></i> ${Number(repo.forks_count) || 0}`;
  meta.append(language, stars, forks);
  info.append(top, description, meta);
  card.append(coverWrap, info);
  return card;
}

async function loadRepos() {
  const grid = document.querySelector('#repo-grid');
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    const response = await fetch('https://api.github.com/users/dev-prashanna/repos?per_page=100&sort=updated', { signal: controller.signal });
    clearTimeout(timeout);
    if (!response.ok) throw new Error('GitHub API unavailable');
    const repos = await response.json();
    const byName = new Map(repos.map(repo => [repo.name.toLowerCase(), repo]));
    const selected = pinnedNames.map(name => byName.get(name.toLowerCase())).filter(Boolean);
    await renderRepos(selected);
  } catch {
    try {
      const response = await fetch('assets/repos-fallback.json');
      const fallback = await response.json();
      await renderRepos(fallback);
    } catch {
      grid.innerHTML = '<p class="loading-note">Repositories are temporarily unavailable. <a href="https://github.com/dev-prashanna">Open GitHub →</a></p>';
    }
  }
}

function renderRepos(repos) {
  const grid = document.querySelector('#repo-grid');
  grid.replaceChildren();
  repos.forEach((repo, index) => {
    const card = repoCard(repo, index, null);
    const image = card.querySelector('.repo-cover img');
    grid.append(card);
    revealOnScroll(card, index);
    readmeCover(repo).then(cover => {
      if (cover && image.isConnected) image.src = cover;
    });
  });
}

loadVideos();
loadRepos();

const sectionLinks = [...document.querySelectorAll('.nav-link')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    sectionLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-25% 0px -65% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));
