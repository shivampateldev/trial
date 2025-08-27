// Data for subjects, summaries, and subtopics
const SUBJECTS = {
  math: {
    title: 'Mathematics',
    summary: 'Study of numbers, patterns, shapes, and logical structures used to model and solve problems.',
    subtopics: [
      { name: 'Algebra', details: [ 'Variables and expressions', 'Equations and inequalities', 'Functions and graphs' ] },
      { name: 'Geometry', details: [ 'Angles and triangles', 'Circles and polygons', 'Coordinate geometry' ] },
      { name: 'Calculus', details: [ 'Limits and continuity', 'Derivatives and optimization', 'Integrals and areas' ] },
      { name: 'Probability', details: [ 'Random variables', 'Distributions', 'Bayes theorem' ] },
      { name: 'Statistics', details: [ 'Descriptive statistics', 'Hypothesis testing', 'Regression analysis' ] },
    ],
  },
  science: {
    title: 'Science',
    summary: 'Systematic enterprise that builds and organizes knowledge in the form of testable explanations and predictions.',
    subtopics: [
      { name: 'Physics', details: [ 'Classical mechanics', 'Electricity and magnetism', 'Quantum concepts' ] },
      { name: 'Chemistry', details: [ 'Atomic structure', 'Chemical bonding', 'Reactions and stoichiometry' ] },
      { name: 'Biology', details: [ 'Cells and genetics', 'Evolution and ecosystems', 'Human anatomy' ] },
      { name: 'Earth Science', details: [ 'Geology and rocks', 'Weather and climate', 'Astronomy basics' ] },
    ],
  },
  history: {
    title: 'History',
    summary: 'Exploration of past events, societies, and cultures to understand change and continuity over time.',
    subtopics: [
      { name: 'Ancient', details: [ 'Mesopotamia and Egypt', 'Greece and Rome', 'Classical philosophies' ] },
      { name: 'Medieval', details: [ 'Feudal Europe', 'Islamic Golden Age', 'Crusades and trade' ] },
      { name: 'Modern', details: [ 'Renaissance and Enlightenment', 'Industrial revolutions', 'World wars and beyond' ] },
    ],
  },
  literature: {
    title: 'Literature',
    summary: 'Written works of lasting artistic merit that express ideas, emotions, and human experiences.',
    subtopics: [
      { name: 'Poetry', details: [ 'Forms and meter', 'Imagery and symbolism', 'Notable poets' ] },
      { name: 'Drama', details: [ 'Tragedy and comedy', 'Stagecraft and dialogue', 'Playwrights' ] },
      { name: 'Prose', details: [ 'Narrative structures', 'Character and theme', 'Literary movements' ] },
    ],
  },
  art: {
    title: 'Art',
    summary: 'Human expression through visual, auditory, or performance artifacts that communicate ideas and emotions.',
    subtopics: [
      { name: 'Painting', details: [ 'Color theory', 'Mediums and techniques', 'Art history eras' ] },
      { name: 'Sculpture', details: [ 'Materials and methods', 'Form and space', 'Public installations' ] },
      { name: 'Design', details: [ 'Principles and elements', 'Typography and layout', 'Digital design' ] },
    ],
  },
  technology: {
    title: 'Technology',
    summary: 'Application of scientific knowledge to create tools and systems that solve real-world problems.',
    subtopics: [
      { name: 'Programming', details: [ 'Algorithms and data structures', 'Languages and paradigms', 'Best practices' ] },
      { name: 'Web', details: [ 'HTML, CSS, JS', 'Client-server model', 'APIs and security' ] },
      { name: 'AI', details: [ 'Machine learning basics', 'Neural networks', 'Ethics and fairness' ] },
      { name: 'Cloud', details: [ 'IaaS, PaaS, SaaS', 'Containers and orchestration', 'Monitoring and scaling' ] },
    ],
  },
};

function byId(id) { return document.getElementById(id); }

function openModalForSubject(subjectKey) {
  const data = SUBJECTS[subjectKey];
  if (!data) return;

  const modal = byId('subject-modal');
  const titleEl = byId('modal-title');
  const summaryEl = byId('modal-summary');
  const moonsContainer = byId('moons-container');
  const detailsPanel = byId('details-panel');

  titleEl.textContent = data.title;
  summaryEl.textContent = data.summary;
  moonsContainer.innerHTML = '';
  detailsPanel.innerHTML = '';

  const count = data.subtopics.length;
  data.subtopics.forEach((sub, index) => {
    const moon = document.createElement('div');
    moon.className = 'moon';
    moon.style.setProperty('--moon-index', String(index));
    moon.style.setProperty('--moon-count', String(count));
    moon.style.setProperty('--ring-size', index % 2 === 0 ? '6.5rem' : '4.25rem');

    const btn = document.createElement('button');
    btn.setAttribute('type', 'button');
    btn.setAttribute('aria-label', sub.name);

    const label = document.createElement('span');
    label.className = 'moon-label';
    label.textContent = sub.name;

    btn.addEventListener('click', () => showDetails(sub));
    moon.appendChild(btn);
    moon.appendChild(label);
    moonsContainer.appendChild(moon);
  });

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  // Focus the close button for accessibility
  modal.querySelector('.modal-close')?.focus();
}

function showDetails(subtopic) {
  const panel = byId('details-panel');
  panel.innerHTML = '';
  const h3 = document.createElement('h3');
  h3.textContent = subtopic.name;
  const ul = document.createElement('ul');
  subtopic.details.forEach(point => {
    const li = document.createElement('li');
    li.textContent = point;
    ul.appendChild(li);
  });
  panel.appendChild(h3);
  panel.appendChild(ul);
}

function closeModal() {
  const modal = byId('subject-modal');
  modal.hidden = true;
  document.body.style.overflow = '';
}

function setupModal() {
  const modal = byId('subject-modal');
  modal.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target.matches('[data-close]')) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !byId('subject-modal').hidden) {
      closeModal();
    }
  });
}

function setupPlanets() {
  const planets = document.querySelectorAll('.planet');
  planets.forEach((planet) => {
    const key = planet.getAttribute('data-subject');
    const data = key ? SUBJECTS[key] : undefined;
    if (data) {
      planet.setAttribute('aria-label', data.title);
      planet.addEventListener('click', () => openModalForSubject(key));
    }
  });
}

function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = /** @type {HTMLInputElement} */(document.getElementById('name')).value.trim();
    const email = /** @type {HTMLInputElement} */(document.getElementById('email')).value.trim();
    const message = /** @type {HTMLTextAreaElement} */(document.getElementById('message')).value.trim();
    const subject = encodeURIComponent(`Message from ${name || 'Solar Subjects visitor'}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:developer@example.com?subject=${subject}&body=${body}`;
  });
}

function updateYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

document.addEventListener('DOMContentLoaded', () => {
  setupPlanets();
  setupModal();
  setupContactForm();
  updateYear();
});

