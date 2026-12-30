function validateEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Email address is required.' };
  }
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true, error: null };
}

function escapeSvgText(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function createProjectPreview(title, subtitle) {
  const safeTitle = escapeSvgText(title);
  const safeSubtitle = escapeSvgText(subtitle);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F4F5FB"/>
        <stop offset="100%" stop-color="#E7E6FB"/>
      </linearGradient>
    </defs>
    <rect width="800" height="450" fill="url(#bg)"/>
    <rect x="48" y="42" width="704" height="366" rx="22" fill="#FFFFFF" stroke="#DCE0F2" stroke-width="2"/>
    <circle cx="82" cy="76" r="6" fill="#CBD0E3"/>
    <circle cx="102" cy="76" r="6" fill="#CBD0E3"/>
    <circle cx="122" cy="76" r="6" fill="#CBD0E3"/>
    <rect x="82" y="114" width="210" height="14" rx="7" fill="#7C6CF0" opacity="0.25"/>
    <text x="82" y="196" fill="#16181D" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="38" font-weight="800">${safeTitle}</text>
    <text x="82" y="236" fill="#525866" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="500">${safeSubtitle}</text>
    <rect x="82" y="278" width="160" height="44" rx="12" fill="#16181D"/>
    <rect x="258" y="278" width="140" height="44" rx="12" fill="#F4F5FB" stroke="#CBD0E3" stroke-width="2"/>
    <rect x="82" y="344" width="636" height="32" rx="10" fill="#F9FAFE"/>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const SKILLS = [
  { name: 'HTML', icon: 'devicon-html5-plain colored', label: 'HTML5' },
  { name: 'CSS', icon: 'devicon-css3-plain colored', label: 'CSS3' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain colored', label: 'JavaScript' },
  { name: 'TypeScript', icon: 'devicon-typescript-plain colored', label: 'TypeScript' },
  { name: 'React', icon: 'devicon-react-original colored', label: 'React.js' },
  { name: 'React Native', icon: 'devicon-react-original colored', label: 'React Native' },
  { name: 'Vite', icon: 'devicon-vitejs-plain colored', label: 'Vite' },
  { name: 'Tailwind', icon: 'devicon-tailwindcss-plain colored', label: 'Tailwind CSS' },
  { name: 'Flutter', icon: 'devicon-flutter-plain colored', label: 'Flutter' },
  { name: 'Dart', icon: 'devicon-dart-plain colored', label: 'Dart' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain colored', label: 'Node.js' },
  { name: 'Express.js', icon: 'devicon-express-original', label: 'Express.js' },
  { name: 'Supabase', icon: 'devicon-supabase-plain colored', label: 'Supabase' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain colored', label: 'PostgreSQL' },
  { name: 'MySQL', icon: 'devicon-mysql-plain colored', label: 'MySQL' },
  { name: 'MongoDB', icon: 'devicon-mongodb-plain colored', label: 'MongoDB' },
  { name: 'Cloud', icon: 'fas fa-cloud', label: 'Cloud' },
  { name: 'Git', icon: 'devicon-git-plain colored', label: 'Git & GitHub' },
];

const CERTIFICATIONS = [
  {
    issuer: 'Dicoding',
    name: 'AI Praktis untuk Produktivitas',
    platform: 'Dicoding',
    year: 2026,
    logoImg: 'assets/images/certs/dicoding.png',
    logoAlt: 'Dicoding logo',
    url: 'https://www.dicoding.com/certificates/2VX30K723XYQ',
  },
  {
    issuer: 'RevoU',
    name: 'Intro to Software Engineering',
    platform: 'RevoU',
    year: 2026,
    logoImg: 'assets/images/certs/revou.png',
    logoAlt: 'RevoU logo',
    certImg: 'assets/images/certs/sertirevou.jpg',
    url: 'assets/images/certs/sertirevou.jpg',
  },
  {
    issuer: 'STT Indonesia',
    name: 'Webinar Entrepreneur Class Batch II',
    platform: 'STT Indonesia Tanjung Pinang',
    year: 2026,
    logoIcon: 'fas fa-graduation-cap',
    certImg: 'assets/images/certs/stti-entrepreneur-class-2026.pdf',
    url: 'assets/images/certs/stti-entrepreneur-class-2026.pdf',
  },
  {
    issuer: 'Darut Tafsir Al-Husaini',
    name: "Syahadah Tahfidzul Qur'an 17 Juz",
    platform: 'Pondok Pesantren Darut Tafsir Al-Husaini Depok',
    year: 2023,
    logoIcon: 'fas fa-book-quran',
    certImg: 'assets/images/certs/syahadah-tahfidz-17-juz-2023.jpg',
    url: 'assets/images/certs/syahadah-tahfidz-17-juz-2023.jpg',
  },
];

// TODO: Replace generated preview SVGs with real full-resolution project screenshots in assets/images/projects/.
const PROJECTS = [
  {
    id: 'ponpes-online',
    name: 'PONPES ONLINE',
    category: 'Front End',
    description: 'Application supporting daily pesantren administration and student activities.',
    image: createProjectPreview('PONPES ONLINE', 'React Native application'),
    imageAlt: 'PONPES ONLINE application preview',
    tags: ['React Native'],
    liveUrl: 'https://ponpesonline.web.id/',
  },
  {
    id: 'ecommerce-website',
    name: 'Teh Tarik Joya (E-Commerce)',
    category: 'Full Stack',
    description: 'Online storefront and ordering app for Teh Tarik Joya built with React, TypeScript, Vite, Tailwind CSS, Supabase, and PostgreSQL.',
    image: createProjectPreview('Teh Tarik Joya', 'React, TypeScript, Vite, Supabase & PostgreSQL'),
    imageAlt: 'Teh Tarik Joya e-commerce website preview',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    liveUrl: 'https://app.tehtarikjoya.my.id/',
  },
  {
    id: 'tongkrongan-customer',
    name: 'Tongkrongan Customer',
    category: 'Full Stack',
    description: 'Aplikasi yang dibuat untuk memudahkan booking antara customer dan tenant.',
    image: createProjectPreview('Tongkrongan Customer', 'Flutter, Dart & Supabase'),
    imageAlt: 'Tongkrongan Customer booking app preview',
    tags: ['Flutter', 'Dart', 'Supabase'],
    liveUrl: 'https://tongkrongancustomer.vercel.app/',
  },
  {
    id: 'pencatatan-kegiatan',
    name: 'Pencatatan Kegiatan',
    category: 'Front End',
    description: 'Aplikasi web untuk pencatatan kegiatan sehari-hari.',
    image: createProjectPreview('Pencatatan Kegiatan', 'HTML & CSS web application'),
    imageAlt: 'Pencatatan Kegiatan web application preview',
    tags: ['HTML', 'CSS'],
    liveUrl: 'https://rizqonsagena.github.io/Pencatatankegiatan/',
  },
];

const TESTIMONIALS = [
  {
    name: 'Louisa Oktavia',
    role: 'Full-Stack Web App',
    quote: 'Proyek yang dibuat ini sangat luar biasa, dirancang dengan strategi yang matang dan bermanfaat bagi UMKM.',
    initials: 'LO',
  },
  {
    name: 'Angga Syaputra',
    role: 'Front-End Engineering',
    quote: 'Kerjanya rapi, komunikatif, dan hasil aplikasinya berfungsi dengan baik sesuai kebutuhan.',
    initials: 'AS',
  },
];

let activeFilter = 'all';
let testimonialPage = 0;
let lastModalTrigger = null;

function renderSkills(skills) {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  const tilesMarkup = skills
    .map(
      (skill) =>
        `<div class="tool-tile">` +
        `<i class="${skill.icon}" aria-hidden="true"></i>` +
        `<span>${skill.label}</span>` +
        `</div>`
    )
    .join('');

  container.innerHTML =
    `<div class="tools-track">` +
    `<div class="tools-track-group">${tilesMarkup}</div>` +
    `<div class="tools-track-group" aria-hidden="true">${tilesMarkup}</div>` +
    `</div>`;
}

function initToolsMarqueeToggle() {
  const marquee = document.getElementById('skills-grid');
  const toggleBtn = document.getElementById('tools-marquee-toggle');
  if (!marquee || !toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isPaused = marquee.classList.toggle('is-paused');
    toggleBtn.setAttribute('aria-pressed', String(isPaused));
    toggleBtn.setAttribute(
      'aria-label',
      isPaused ? 'Resume technologies scrolling animation' : 'Pause technologies scrolling animation'
    );
    toggleBtn.innerHTML = isPaused
      ? '<i class="fas fa-play btn-icon-sm" aria-hidden="true"></i><span>Play</span>'
      : '<i class="fas fa-pause btn-icon-sm" aria-hidden="true"></i><span>Pause</span>';
  });
}

function getCertLogo(cert) {
  if (cert.logoImg) {
    const alt = cert.logoAlt || `${cert.issuer} logo`;
    return `<img src="${cert.logoImg}" alt="${alt}" width="36" height="36" loading="lazy">`;
  }
  if (cert.logoIcon) {
    return `<i class="${cert.logoIcon}" aria-hidden="true"></i>`;
  }
  return `<span aria-hidden="true">${cert.issuer.charAt(0)}</span>`;
}

function renderCertifications(certs) {
  const grid = document.getElementById('certs-grid');
  if (!grid) return;

  grid.innerHTML = certs
    .map(
      (cert) =>
        `<article class="cert-card">` +
        `<div class="cert-top">` +
        `<div class="cert-logo">${getCertLogo(cert)}</div>` +
        `<a class="cert-link" href="${cert.certImg || cert.url}" target="_blank" rel="noopener noreferrer" aria-label="View ${cert.name} certificate">` +
        `<i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>` +
        `</a>` +
        `</div>` +
        `<h4 class="cert-name">${cert.name}</h4>` +
        `<p class="cert-meta">${cert.platform} (${cert.year})</p>` +
        `</article>`
    )
    .join('');
}

function renderProjects(filter = 'all') {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state-card">
        <p>No projects match the "${filter}" category yet.</p>
        <button type="button" class="btn btn-secondary" id="reset-project-filter">Show all projects</button>
      </div>
    `;
    const resetBtn = document.getElementById('reset-project-filter');
    resetBtn?.addEventListener('click', () => setProjectFilter('all'));
    return;
  }

  grid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card">
        <div class="project-media">
          <img src="${project.image}" alt="${project.imageAlt}" width="800" height="450" loading="lazy">
        </div>
        <div class="project-body">
          <div class="project-head">
            <div>
              <p class="project-category">${project.category}</p>
              <h3 class="project-title">${project.name}</h3>
            </div>
          </div>
          <p class="project-desc">${project.description}</p>
          <div class="project-tags">
            ${project.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join('')}
          </div>
          <div class="project-footer">
            <button type="button" class="project-detail-btn" data-project-id="${project.id}">
              <span>Project Details</span>
              <i class="fas fa-arrow-up-right-from-square btn-icon-sm" aria-hidden="true"></i>
            </button>
            <div class="project-ext-links">
              <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="text-link">
                Visit Site
                <i class="fas fa-arrow-up-right-from-square btn-icon-sm" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const project = PROJECTS.find((item) => item.id === btn.dataset.projectId);
      if (project) openProjectModal(project, btn);
    });
  });
}

function setProjectFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    const isSelected = btn.dataset.filter === filter;
    btn.classList.toggle('is-active', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });
  renderProjects(filter);
}

function renderTestimonials() {
  const container = document.getElementById('testimonials-container');
  const controls = document.getElementById('testimonial-controls');
  if (!container) return;

  if (!TESTIMONIALS.length) {
    if (controls) controls.hidden = true;
    container.innerHTML = `
      <div class="testimonials-empty">
        <div class="testimonials-empty-copy">
          <h3 class="testimonials-empty-title">Verified client feedback will be published here</h3>
          <p class="testimonials-empty-desc">
            No fabricated quotes are shown on this portfolio. If we have collaborated on a web project
            and you would like to share a brief review, you can send it through the contact form below.
          </p>
        </div>
        <a href="#contact" class="btn btn-secondary" data-project-topic="Client Testimonial">
          Share a Testimonial
          <i class="fas fa-arrow-right btn-icon-sm" aria-hidden="true"></i>
        </a>
      </div>
    `;
    wireProjectTopicLinks(container);
    return;
  }

  const pageSize = 3;
  const totalPages = Math.ceil(TESTIMONIALS.length / pageSize);
  testimonialPage = ((testimonialPage % totalPages) + totalPages) % totalPages;

  if (controls) controls.hidden = totalPages <= 1;

  const start = testimonialPage * pageSize;
  const visible = TESTIMONIALS.slice(start, start + pageSize);

  container.innerHTML = `
    <div class="testimonials-grid">
      ${visible
      .map(
        (item) => `
          <article class="testimonial-card">
            <p class="testimonial-quote">"${item.quote}"</p>
            <div class="testimonial-author">
              <span class="testimonial-avatar" aria-hidden="true">${item.initials}</span>
              <div>
                <p class="testimonial-name">${item.name}</p>
                <p class="testimonial-role">${item.role}</p>
              </div>
            </div>
          </article>
        `
      )
      .join('')}
    </div>
  `;
}

function openProjectModal(project, triggerEl) {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  lastModalTrigger = triggerEl || document.activeElement;
  document.getElementById('modal-category').textContent = project.category;
  document.getElementById('modal-title').textContent = project.name;
  document.getElementById('modal-description').textContent = project.description;

  const img = document.getElementById('modal-image');
  img.src = project.image;
  img.alt = project.imageAlt;

  document.getElementById('modal-tags').innerHTML = project.tags
    .map((tag) => `<span class="tag-chip">${tag}</span>`)
    .join('');

  document.getElementById('modal-live-link').href = project.liveUrl;

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close')?.focus();
}

function closeProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal || modal.hidden) return;

  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastModalTrigger instanceof HTMLElement) {
    lastModalTrigger.focus();
  }
}

function initModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modal) return;

  closeBtn?.addEventListener('click', closeProjectModal);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeProjectModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeProjectModal();
    }
  });
}

function initNavbar() {
  const header = document.getElementById('navbar');
  const toggleBtn = header?.querySelector('.menu-toggle');
  const navLinks = header?.querySelectorAll('.nav-links a');
  if (!header) return;

  const closeMenu = () => {
    header.classList.remove('nav-open');
    toggleBtn?.setAttribute('aria-expanded', 'false');
    toggleBtn?.setAttribute('aria-label', 'Open navigation menu');
  };

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggleBtn?.addEventListener('click', () => {
    const isOpen = header.classList.toggle('nav-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  });

  navLinks?.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.classList.contains('nav-open')) {
      closeMenu();
      toggleBtn?.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (header.classList.contains('nav-open') && !header.contains(event.target)) {
      closeMenu();
    }
  });
}

function initActiveNav() {
  const sections = document.querySelectorAll('main section[id], footer[id]');
  const links = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !links.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

function initExperienceToggle() {
  const btn = document.getElementById('toggle-experience-btn');
  const panel = document.getElementById('experience');
  if (!btn || !panel) return;

  btn.addEventListener('click', () => {
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    btn.setAttribute('aria-expanded', String(willOpen));
    btn.innerHTML = willOpen
      ? 'Hide Experience Timeline <i class="fas fa-chevron-up btn-icon-sm" aria-hidden="true"></i>'
      : 'View Experience Timeline <i class="fas fa-chevron-down btn-icon-sm" aria-hidden="true"></i>';
  });

  // Open automatically if someone navigates directly to #experience.
  if (window.location.hash === '#experience') {
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
  }
}

function initCvButton() {
  const cvBtn = document.getElementById('download-cv-btn');
  const statusEl = document.getElementById('cv-status');
  if (!cvBtn || !statusEl) return;

  cvBtn.addEventListener('click', async (event) => {
    if (window.location.protocol === 'file:') return;

    event.preventDefault();
    try {
      const response = await fetch(cvBtn.getAttribute('href'), { method: 'HEAD' });
      if (response.ok) {
        const tempLink = document.createElement('a');
        tempLink.href = cvBtn.getAttribute('href');
        tempLink.download = 'Muhammad-Rizqon-Sagena-CV.pdf';
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();
        statusEl.hidden = true;
      } else {
        statusEl.textContent =
          'CV PDF is not uploaded yet. Email msagena262@gmail.com to request the latest copy.';
        statusEl.hidden = false;
      }
    } catch {
      statusEl.textContent =
        'CV PDF could not be fetched. Email msagena262@gmail.com to request the latest copy.';
      statusEl.hidden = false;
    }
  });
}

function wireProjectTopicLinks(root = document) {
  const select = document.getElementById('contact-project');
  const nameInput = document.getElementById('contact-name');
  if (!select) return;

  root.querySelectorAll('[data-project-topic]').forEach((link) => {
    link.addEventListener('click', () => {
      const topic = link.dataset.projectTopic;
      const hasOption = Array.from(select.options).some((opt) => opt.value === topic);
      if (hasOption) select.value = topic;
      setTimeout(() => nameInput?.focus({ preventScroll: true }), 450);
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const projectInput = document.getElementById('contact-project');
  const messageInput = document.getElementById('contact-message');
  const feedbackEl = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('contact-submit');
  if (!form || !nameInput || !emailInput || !messageInput || !feedbackEl || !submitBtn) return;

  const defaultBtnHtml =
    '<span>Send Message</span><i class="fas fa-paper-plane btn-icon-sm" aria-hidden="true"></i>';

  const setFeedback = (type, htmlMessage) => {
    const icon = type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check';
    feedbackEl.className = `form-feedback ${type === 'error' ? 'is-error' : 'is-success'}`;
    feedbackEl.innerHTML = `<i class="fas ${icon}" aria-hidden="true"></i><span>${htmlMessage}</span>`;
    feedbackEl.hidden = false;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    [nameInput, emailInput, messageInput].forEach((field) => field.classList.remove('is-invalid'));

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const project = projectInput ? projectInput.value : 'General Inquiry';
    const message = messageInput.value.trim();

    if (!name) {
      nameInput.classList.add('is-invalid');
      setFeedback('error', 'Please enter your name before sending.');
      nameInput.focus();
      return;
    }

    const emailCheck = validateEmail(email);
    if (!emailCheck.valid) {
      emailInput.classList.add('is-invalid');
      setFeedback('error', emailCheck.error);
      emailInput.focus();
      return;
    }

    if (message.length < 10) {
      messageInput.classList.add('is-invalid');
      setFeedback('error', 'Please share a brief message (at least 10 characters).');
      messageInput.focus();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending message...</span>';

    const subject = `Portfolio Inquiry: ${project} (${name})`;
    const mailtoFallback = `mailto:msagena262@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nProject: ${project}\n\n${message}`
    )}`;

    try {
      const response = await fetch('https://formsubmit.co/ajax/msagena262@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          project,
          message,
          _subject: subject,
          _template: 'table',
          _honey: '',
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      setFeedback('success', 'Message sent to Muhammad Rizqon Sagena. Thank you for reaching out.');
      form.reset();
    } catch {
      setFeedback(
        'error',
        `Could not send automatically right now. You can <a href="${mailtoFallback}" style="text-decoration:underline;font-weight:700;">open your email app</a> or write directly to msagena262@gmail.com.`
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = defaultBtnHtml;
    }
  });
}

function initStatsCounter() {
  const els = document.querySelectorAll('[data-target]');
  if (!els.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const animate = (el, end, suffix) => {
    const duration = 900;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(end * eased);
      el.textContent = progress < 1 ? String(val) : `${end}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const end = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix ?? '';
        if (!Number.isNaN(end)) animate(el, end, suffix);
        obs.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  els.forEach((el) => observer.observe(el));
}

function initInteractivePortrait() {
  const stage = document.querySelector('.portrait-stage');
  if (!stage) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stage.classList.add('is-entered', 'is-ready');
    return;
  }

  // Trigger one-time entrance choreography on page open, then enable snappy 3D tilt.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      stage.classList.add('is-entered');
    });
  });
  setTimeout(() => {
    stage.classList.add('is-ready');
  }, 950);

  const maxTilt = 9;

  const updateTilt = (clientX, clientY) => {
    const rect = stage.getBoundingClientRect();
    const normX = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
    const normY = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));

    const tiltX = (-normY * maxTilt).toFixed(2);
    const tiltY = (normX * maxTilt).toFixed(2);
    const glareX = (((normX + 1) / 2) * 100).toFixed(1);
    const glareY = (((normY + 1) / 2) * 100).toFixed(1);

    stage.classList.add('is-tilting');
    stage.style.setProperty('--tilt-x', `${tiltX}deg`);
    stage.style.setProperty('--tilt-y', `${tiltY}deg`);
    stage.style.setProperty('--px', normX.toFixed(3));
    stage.style.setProperty('--py', normY.toFixed(3));
    stage.style.setProperty('--glare-x', `${glareX}%`);
    stage.style.setProperty('--glare-y', `${glareY}%`);
  };

  const resetTilt = () => {
    stage.classList.remove('is-tilting');
    stage.style.setProperty('--tilt-x', '0deg');
    stage.style.setProperty('--tilt-y', '0deg');
    stage.style.setProperty('--px', '0');
    stage.style.setProperty('--py', '0');
  };

  stage.addEventListener('pointermove', (event) => {
    updateTilt(event.clientX, event.clientY);
  });

  stage.addEventListener('pointerleave', resetTilt);
  stage.addEventListener('pointercancel', resetTilt);
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (!revealEls.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealEls.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle('show', window.scrollY > 480);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js-loaded');

  renderSkills(SKILLS);
  initToolsMarqueeToggle();
  renderCertifications(CERTIFICATIONS);
  renderProjects(activeFilter);
  renderTestimonials();

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => setProjectFilter(btn.dataset.filter));
  });

  document.getElementById('testimonial-prev')?.addEventListener('click', () => {
    testimonialPage -= 1;
    renderTestimonials();
  });

  document.getElementById('testimonial-next')?.addEventListener('click', () => {
    testimonialPage += 1;
    renderTestimonials();
  });

  initNavbar();
  initActiveNav();
  initExperienceToggle();
  initCvButton();
  initModal();
  wireProjectTopicLinks();
  initContactForm();
  initStatsCounter();
  initInteractivePortrait();
  initScrollReveal();
  initBackToTop();

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
});
