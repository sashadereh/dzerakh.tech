const main = document.querySelector('#main');

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function link(href, content, className) {
  const anchor = element('a', className, content);
  anchor.href = href;
  return anchor;
}

function image(src, alt) {
  const img = element('img');
  img.src = src;
  img.alt = alt;
  return img;
}

function caseUrl(project) {
  return `case.html?id=${project.id}`;
}

function metric(project) {
  const group = element('div', 'metric');
  group.append(element('strong', 'metric-value', project.highlight));
  group.append(element('span', 'metric-label', project.label));
  if (project.metricNote) group.append(element('small', 'metric-note', project.metricNote));
  return group;
}

function projectCard(project) {
  const card = link(caseUrl(project), undefined, 'project-card');
  if (project.feature) card.classList.add('featured');
  if (project.visual === 'watch') card.classList.add('watch-card');

  const copy = element('div', 'card-copy');
  copy.append(element('h3', '', project.title), element('p', '', project.summary));
  if (project.highlight) copy.append(metric(project));
  card.append(copy);

  if (project.visual === 'watch') {
    const photo = element('div', 'card-watch');
    photo.append(image('assets/app_store_event_2.PNG', ''));
    card.append(photo);
  } else if (project.illustration?.showOnCard) {
    const { src, width, height } = project.illustration;
    const picture = image(src, '');
    picture.className = 'card-illustration';
    picture.width = width;
    picture.height = height;
    picture.loading = 'lazy';
    card.classList.add('illustrated-card');
    card.append(picture);
  }

  const action = element('span', 'case-action', '+');
  action.setAttribute('aria-hidden', 'true');
  card.append(action);
  return card;
}

function renderCompanyNav(currentCompany) {
  const nav = document.querySelector('.company-nav');
  const isCareer = document.body.dataset.page === 'career';
  const entries = companies.map((company) => {
    const anchor = link(`${isCareer ? '' : 'career.html'}#${company.id}`, company.name);
    nav.append(anchor);
    return [company.id, anchor];
  });

  let selected;
  function markCurrent(active) {
    if (active === selected) return;
    selected = active;
    for (const [id, anchor] of entries) {
      if (id === active) {
        anchor.setAttribute('aria-current', 'location');
        nav.scrollLeft = anchor.offsetLeft - nav.offsetLeft;
      } else {
        anchor.removeAttribute('aria-current');
      }
    }
  }

  if (!isCareer) {
    markCurrent(currentCompany);
    return;
  }

  const sections = [...main.querySelectorAll('.company')];
  const header = nav.closest('.topbar');
  let anchorScrollY;

  function updateCurrent() {
    if (window.scrollY === anchorScrollY) return;
    anchorScrollY = undefined;
    const readingLine = header.getBoundingClientRect().bottom + 56;
    const atBottom = window.scrollY > 0
      && document.documentElement.scrollHeight - window.scrollY - window.innerHeight <= 2;
    const active = atBottom
      ? sections[sections.length - 1]
      : sections.findLast((section) => section.getBoundingClientRect().top <= readingLine);
    markCurrent(active?.id);
  }

  function selectAnchor() {
    const id = location.hash.slice(1);
    if (sections.some((section) => section.id === id)) {
      anchorScrollY = window.scrollY;
      markCurrent(id);
    } else {
      updateCurrent();
    }
  }

  window.addEventListener('scroll', updateCurrent, { passive: true });
  window.addEventListener('resize', () => {
    anchorScrollY = undefined;
    updateCurrent();
  });
  window.addEventListener('hashchange', selectAnchor);
  nav.addEventListener('click', (event) => {
    const anchor = event.target.closest('a');
    if (anchor?.hash === location.hash) requestAnimationFrame(selectAnchor);
  });
  selectAnchor();
}

function renderCareer() {
  const sections = document.querySelector('#companies');

  for (const company of companies) {
    const section = element('section', 'company');
    section.id = company.id;
    section.dataset.theme = company.theme;
    section.setAttribute('aria-labelledby', `${company.id}-title`);

    const heading = element('div', 'company-heading');
    const title = element('h2', '', company.name);
    title.id = `${company.id}-title`;
    heading.append(title, element('p', 'period', company.period), element('p', 'role', company.role));
    if (company.source) {
      const [label, url] = company.source;
      heading.append(link(url, label, 'company-source'));
    }

    const cards = element('div', 'bento');
    for (const project of company.cases) cards.append(projectCard(project));
    section.append(heading, cards);
    sections.append(section);
  }

  if (window.location.hash) {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }
}

function renderWatch() {
  const section = element('section', 'watch-demo');
  section.setAttribute('aria-labelledby', 'watch-heading');
  const heading = element('h2', 'section-title', 'Product walkthrough');
  heading.id = 'watch-heading';

  const controls = element('div', 'flow-controls');
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Walkthrough chapters');

  const display = element('div', 'flow-display');
  display.id = 'watch-display';
  const narrative = element('div', 'flow-narrative');
  const description = element('div', 'flow-description');
  description.setAttribute('aria-live', 'polite');
  const note = element('p', 'watch-note');
  note.setAttribute('role', 'status');
  const navigation = element('div', 'flow-navigation');
  const previous = element('button', 'pill quiet', 'Previous screen');
  const next = element('button', 'pill', 'Next screen');
  for (const button of [previous, next]) {
    button.type = 'button';
    button.setAttribute('aria-controls', display.id);
    navigation.append(button);
  }

  const stage = element('div', 'flow-stage');
  narrative.append(description, note, navigation);
  display.append(narrative, stage);
  section.append(heading, controls, display);

  let current = 0;
  const buttons = watchChapters.map(([chapter, label]) => {
    const button = element('button', 'flow-step', label);
    button.type = 'button';
    button.setAttribute('aria-controls', display.id);
    button.addEventListener('click', () => select(watchSteps.findIndex((step) => step.chapter === chapter)));
    controls.append(button);
    return button;
  });

  function advance() {
    select((current + 1) % watchSteps.length);
  }

  function showFromStage(index) {
    select(index);
    stage.querySelector('.screen-button').focus({ preventScroll: true });
  }

  function select(index) {
    current = index;
    const step = watchSteps[index];
    const chapter = watchChapters.findIndex(([id]) => id === step.chapter);
    buttons.forEach((button, buttonIndex) => {
      button.setAttribute('aria-pressed', String(chapter === buttonIndex));
    });
    previous.disabled = index === 0;
    next.textContent = index === watchSteps.length - 1 ? 'Restart walkthrough' : 'Next screen';
    note.textContent = '';

    const paragraphs = Array.isArray(step.text) ? step.text : [step.text];
    description.replaceChildren(
      element('p', 'flow-source', watchChapters[chapter][1]),
      element('h3', '', step.title),
      ...paragraphs.map((paragraph) => element('p', 'flow-text', paragraph))
    );

    const frame = element('div', `flow-media ${step.type}`);
    const screen = element('button', 'screen-button');
    screen.type = 'button';
    screen.setAttribute('aria-label', `${step.alt} ${next.textContent}`);
    const picture = image(step.src, '');
    if (step.screenText) {
      const screenCopy = element('div', 'watch-sign-in');
      screenCopy.append(picture, element('span', '', step.screenText));
      screen.append(screenCopy);
    } else {
      screen.append(picture);
    }
    screen.addEventListener('click', () => showFromStage((current + 1) % watchSteps.length));
    frame.append(screen);

    for (const action of step.hotspots ?? []) {
      const hotspot = element('button', 'hotspot');
      hotspot.type = 'button';
      hotspot.setAttribute('aria-label', action.label);
      hotspot.style.left = `${action.x}%`;
      hotspot.style.top = `${action.y}%`;
      hotspot.style.width = `${action.width}%`;
      hotspot.style.height = `${action.height}%`;
      hotspot.addEventListener('click', () => {
        if (action.note) {
          note.textContent = action.note;
          return;
        }
        showFromStage(action.target
          ? watchSteps.findIndex((item) => item.id === action.target)
          : current + 1);
      });
      frame.append(hotspot);
    }
    if (step.caption) {
      const figure = element('figure', 'flow-figure');
      figure.append(frame, element('figcaption', '', step.caption));
      stage.replaceChildren(figure);
    } else {
      stage.replaceChildren(frame);
    }
  }

  controls.addEventListener('keydown', (event) => {
    const offset = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!offset) return;
    event.preventDefault();
    const chapter = buttons.indexOf(document.activeElement);
    const target = (chapter + offset + buttons.length) % buttons.length;
    buttons[target].click();
    buttons[target].focus();
  });
  stage.addEventListener('keydown', (event) => {
    const offset = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!offset) return;
    event.preventDefault();
    showFromStage((current + offset + watchSteps.length) % watchSteps.length);
  });
  previous.addEventListener('click', () => select(current - 1));
  next.addEventListener('click', advance);
  select(0);
  return section;
}

function renderSteps(steps) {
  const section = element('section', 'case-steps');
  section.append(element('h2', 'section-title', 'How it works'));
  const sequence = element('ol', 'sequence');
  for (const step of steps) sequence.append(element('li', '', step));
  section.append(sequence);
  return section;
}

function renderCaseDetails(project) {
  const details = element('section', 'case-details');
  details.append(element('h2', 'section-title', project.detailsTitle ?? 'Project details'));
  const panels = element('div', 'detail-grid');
  for (const [title, description, source] of project.details) {
    const panel = element('div', 'detail-panel');
    panel.append(element('h3', '', title), element('p', '', description));
    if (source) {
      const [label, url] = source;
      panel.append(link(url, label, 'detail-source'));
    }
    panels.append(panel);
  }
  details.append(panels);
  return details;
}

function renderCase() {
  const id = new URLSearchParams(location.search).get('id');
  const matchesId = (project) => project.id === id || project.aliases?.includes(id);
  const company = companies.find((entry) => entry.cases.some(matchesId));
  const project = company?.cases.find(matchesId);
  renderCompanyNav(company?.id);
  if (!project) {
    main.append(element('h1', '', 'Case unavailable'), link('career.html', 'Career', 'pill'));
    return;
  }

  document.title = `${project.title} · Alexander Dzerakh`;
  document.body.dataset.theme = company.theme;
  const companyUrl = `career.html#${company.id}`;

  const hero = element('section', 'case-hero');
  const text = element('div', 'case-copy');
  text.append(
    link(companyUrl, company.name, 'case-company'),
    element('h1', '', project.title),
    element('p', 'case-summary', project.caseSummary ?? project.summary)
  );
  hero.append(text);
  if (project.illustration) {
    const { src, alt, width, height } = project.illustration;
    const figure = element('figure', 'case-illustration');
    const picture = image(src, alt);
    picture.width = width;
    picture.height = height;
    figure.append(picture);
    hero.classList.add('with-illustration');
    hero.append(figure);
  } else if (project.highlight && project.visual !== 'watch') {
    hero.append(metric(project));
  }
  main.append(hero);

  if (project.steps) main.append(renderSteps(project.steps));
  if (project.details) main.append(renderCaseDetails(project));

  const customContent = document.getElementById(`${project.id}-content`);
  if (customContent) {
    const content = customContent.content.cloneNode(true);
    content.querySelector('[data-watch-walkthrough]')?.replaceWith(renderWatch());
    const video = content.querySelector('.video-embed');
    if (video && ['http:', 'https:'].includes(location.protocol)) {
      video.parentElement.replaceChildren(video.content.cloneNode(true));
    }
    main.append(content);
  }

  const footer = element('nav', 'case-footer');
  footer.setAttribute('aria-label', 'More work');
  footer.append(link(companyUrl, `Back to ${company.name}`, 'pill'));
  const index = company.cases.indexOf(project);
  const related = company.cases[index + 1] ?? company.cases[index - 1];
  if (related) footer.append(link(caseUrl(related), related.title, 'pill quiet'));
  main.append(footer);
}

if (document.body.dataset.page === 'career') {
  renderCareer();
  renderCompanyNav();
} else {
  renderCase();
}
