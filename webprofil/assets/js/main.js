(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentLang = 'en';
  let currentStage = 'trigger';

  /* --------------------------------------------------------------------------
     Bilingual Dictionary (EN default / ID secondary)
     -------------------------------------------------------------------------- */
  const i18n = {
    en: {
      'nav.profile': 'Profile',
      'nav.experience': 'NoBox Automation',
      'nav.projects': 'GitHub Works',
      'nav.contact': 'Contact',
      'hero.eyebrow': 'Malang, Indonesia · State Polytechnic of Malang',
      'hero.lead':
        'Information Technology student crafting <em>Web Automation</em> workflows, modern web &amp; mobile applications, and applied <em>Machine Learning</em> with refined <em>UI/UX</em> craftsmanship.',
      'hero.ctaPrimary': 'Explore Portfolio',
      'hero.badge': 'Available for Collaboration',
      'hero.dossierKicker': 'ATELIER DOSSIER',
      'hero.metric1Label': 'Primary Focus',
      'hero.metric1Val': 'Web Automation &amp; UI/UX',
      'hero.metric2Label': 'Industry Experience',
      'hero.metric2Val': 'Web Scraping · NoBox.AI',
      'hero.metric4Label': 'GitHub Highlights',
      'hero.metric4Val': 'App Hadirin · Wedbook · INLET',
      'profile.title': 'Crafted with precision, built for clarity.',
      'profile.linkedinLink': 'LinkedIn Profile',
      'profile.githubLink': 'GitHub Repositories',
      'profile.statement':
        'I am <strong>Achmad Daud Roichan</strong>, an Information Technology student at <strong>State Polytechnic of Malang</strong> who enjoys exploring new challenges at the intersection of software automation, machine learning, and digital product design.',
      'profile.sub':
        'Through hands-on experience building <em>Web Automation</em> and automated data-scraping features for sales platforms on <strong>NoBox.AI</strong> at <strong>PT Universal Big Data (UBIG) Malang</strong>, alongside collaborative <em>Project-Based Learning</em> (PBL) builds, I turn complex data and operational flows into dependable digital systems.',
      'profile.eduKicker': 'EDUCATION',
      'profile.eduDesc':
        'Information Technology Department · Active in collaborative Project-Based Learning (PBL), applied AI systems, and modern web/mobile engineering.',
      'profile.skillKicker': 'CORE CAPABILITIES',
      'profile.skillTitle': 'Automation, AI &amp; UI/UX',
      'nobox.sectionTitle': 'Web Automation inside the NoBox.AI Ecosystem.',
      'nobox.tag': 'Featured Industry Project',
      'nobox.title': 'Web Scraping &amp; Data Automation — NoBox.AI',
      'nobox.desc':
        'Contributed to the automated data-extraction (<strong>Web Scraping</strong>) module inside <strong>NoBox.AI</strong>—an omnichannel AI, CRM, and marketing automation platform by <strong>PT Universal Big Data (UBIG) Malang</strong>. Engineered automated pipelines to extract structured product, merchant, and lead data from online sales websites directly into the NoBox.AI ecosystem.',
      'nobox.h1Label': 'Company',
      'nobox.h2Label': 'Platform',
      'nobox.h3Label': 'Feature Focus',
      'nobox.h3Val': 'Sales Web Scraping &amp; Automation',
      'nobox.linkedinBtn': 'Details on LinkedIn',
      'projects.title': 'Three Selected PBL Highlights.',
      'projects.allRepos': 'All Repositories (@daudroi)',
      'projects.hadirinDesc':
        'Smart campus attendance ecosystem combining a <strong>Flutter</strong> mobile client (QR token scanner &amp; GPS geofencing), a <strong>FastAPI + Supabase pgvector</strong> facial recognition backend (<strong>MTCNN &amp; MobileFaceNet</strong>), and <strong>WebdriverIO + Appium</strong> end-to-end mobile QA automation.',
      'projects.hadirinSpec1Label': 'Mobile Client',
      'projects.hadirinSpec2Label': 'AI &amp; Backend',
      'projects.hadirinSpec3Label': 'Automated QA',
      'projects.wedbookDesc':
        'Project-Based Learning web platform crafted to streamline wedding service discovery and booking management with structured user flows and a clean, modern visual interface.',
      'projects.inletDesc':
        'Official web profile and management portal for <strong>INLET Laboratory</strong> built with <strong>PHP &amp; Tailwind CSS</strong>, featuring public research, team, news, gallery, and guestbook modules alongside admin and student portals.',
      'common.viewDetail': 'Inspect Case Study',
      'contact.title': 'Let’s build systems that feel <em>golden</em>, effortless, and automated.',
      'contact.sub':
        'Open to conversations around <em>Web Automation</em>, full-stack web &amp; mobile engineering, applied <em>Machine Learning</em>, and <em>UI/UX</em> design.',
      'contact.linkedinCta': 'Connect on LinkedIn',
      'footer.top': 'Back to top ↑',
    },
    id: {
      'nav.profile': 'Profil',
      'nav.experience': 'Otomasi NoBox',
      'nav.projects': 'Proyek GitHub',
      'nav.contact': 'Kontak',
      'hero.eyebrow': 'Malang, Indonesia · Politeknik Negeri Malang',
      'hero.lead':
        'Mahasiswa Teknologi Informasi yang merancang solusi <em>Web Automation</em>, aplikasi web &amp; mobile modern, serta eksplorasi <em>Machine Learning</em> dengan sentuhan desain <em>UI/UX</em> yang presisi.',
      'hero.ctaPrimary': 'Jelajahi Portofolio',
      'hero.badge': 'Tersedia untuk Kolaborasi',
      'hero.dossierKicker': 'RINGKASAN PROFIL',
      'hero.metric1Label': 'Fokus Utama',
      'hero.metric1Val': 'Web Automation &amp; UI/UX',
      'hero.metric2Label': 'Pengalaman Industri',
      'hero.metric2Val': 'Web Scraping · NoBox.AI',
      'hero.metric4Label': 'Sorotan GitHub',
      'hero.metric4Val': 'App Hadirin · Wedbook · INLET',
      'profile.title': 'Dirancang dengan presisi, dibangun untuk kejelasan.',
      'profile.linkedinLink': 'Profil LinkedIn',
      'profile.githubLink': 'Repositori GitHub',
      'profile.statement':
        'Saya <strong>Achmad Daud Roichan</strong>, mahasiswa Teknologi Informasi di <strong>Politeknik Negeri Malang</strong> yang gemar mengeksplorasi tantangan baru di persimpangan otomasi perangkat lunak, kecerdasan buatan, dan desain produk digital.',
      'profile.sub':
        'Melalui pengalaman langsung membangun fitur <em>Web Automation</em> untuk pengambilan data otomatis (<em>web scraping</em>) pada situs penjualan di platform <strong>NoBox.AI</strong> milik <strong>PT Universal Big Data (UBIG) Malang</strong> serta proyek kolaboratif <em>Project-Based Learning</em> (PBL), saya mengubah alur data kompleks menjadi sistem digital yang andal.',
      'profile.eduKicker': 'PENDIDIKAN',
      'profile.eduDesc':
        'Jurusan Teknologi Informasi · Aktif dalam pengembangan proyek berbasis tim (PBL), sistem AI terapan, serta rekayasa web dan mobile modern.',
      'profile.skillKicker': 'KOMPETENSI INTI',
      'profile.skillTitle': 'Otomasi, AI &amp; UI/UX',
      'nobox.sectionTitle': 'Web Automation pada Ekosistem NoBox.AI.',
      'nobox.tag': 'Proyek Industri Unggulan',
      'nobox.title': 'Web Scraping &amp; Otomasi Data — NoBox.AI',
      'nobox.desc':
        'Berkontribusi pada fitur otomatisasi pengambilan data (<strong>Web Scraping</strong>) di aplikasi <strong>NoBox.AI</strong>—platform AI <em>omnichannel</em> CRM dan otomatisasi pemasaran milik <strong>PT Universal Big Data (UBIG) Malang</strong>. Membangun alur otomatis untuk mengekstrak data produk, toko, dan prospek dari website penjualan secara terstruktur ke dalam ekosistem NoBox.AI.',
      'nobox.h1Label': 'Perusahaan',
      'nobox.h2Label': 'Platform',
      'nobox.h3Label': 'Fokus Fitur',
      'nobox.h3Val': 'Web Scraping Web Penjualan',
      'nobox.linkedinBtn': 'Detail di LinkedIn',
      'projects.title': 'Tiga Karya Project-Based Learning.',
      'projects.allRepos': 'Semua Repositori (@daudroi)',
      'projects.hadirinDesc':
        'Ekosistem presensi kampus cerdas yang memadukan klien mobile <strong>Flutter</strong> (pemindai QR &amp; geofencing GPS), backend pengenalan wajah <strong>FastAPI + Supabase pgvector</strong> (<strong>MTCNN &amp; MobileFaceNet</strong>), serta otomasi QA mobile <strong>WebdriverIO + Appium</strong>.',
      'projects.hadirinSpec1Label': 'Aplikasi Mobile',
      'projects.hadirinSpec2Label': 'AI &amp; Backend',
      'projects.hadirinSpec3Label': 'QA Otomatis',
      'projects.wedbookDesc':
        'Platform web <em>Project-Based Learning</em> yang dirancang untuk mempermudah penelusuran layanan dan manajemen pemesanan kebutuhan pernikahan dengan alur pengguna terstruktur serta tampilan antarmuka yang bersih dan modern.',
      'projects.inletDesc':
        'Portal web profil dan manajemen informasi resmi untuk <strong>Laboratorium INLET</strong> berbasis <strong>PHP &amp; Tailwind CSS</strong>, mencakup modul publik riset, tim, berita, galeri, buku tamu, serta dashboard admin dan mahasiswa.',
      'common.viewDetail': 'Bedah Proyek',
      'contact.title': 'Mari bangun sistem yang terasa <em>mewah</em>, ringan, dan otomatis.',
      'contact.sub':
        'Terbuka untuk diskusi seputar <em>Web Automation</em>, pengembangan web &amp; mobile, riset <em>Machine Learning</em>, maupun kolaborasi desain <em>UI/UX</em>.',
      'contact.linkedinCta': 'Terhubung di LinkedIn',
      'footer.top': 'Kembali ke atas ↑',
    },
  };

  /* --------------------------------------------------------------------------
     Interactive NoBox Automation Pipeline Stages
     -------------------------------------------------------------------------- */
  const pipelineStages = {
    trigger: {
      badge: { en: 'STAGE 01 · SALES WEB TARGET', id: 'TAHAP 01 · TARGET WEB PENJUALAN' },
      title: { en: 'E-Commerce & Sales Pages', id: 'Situs E-Commerce & Web Penjualan' },
      desc: {
        en: 'Navigates target sales websites automatically and prepares resilient selectors for paginated product, store, and contact listings.',
        id: 'Mengakses website penjualan target secara otomatis dan menyiapkan selector yang stabil untuk halaman produk, toko, serta daftar kontak.',
      },
      tags: ['Target Routing', 'Pagination Control', 'Sales Web'],
    },
    execute: {
      badge: { en: 'STAGE 02 · AUTOMATED EXTRACTION', id: 'TAHAP 02 · EKSTRAKSI OTOMATIS' },
      title: { en: 'Web Scraping & Data Parsing', id: 'Web Scraping & Parsing Data' },
      desc: {
        en: 'Collects structured sales, merchant, pricing, and lead attributes cleanly from dynamic DOM elements without manual copy-paste.',
        id: 'Mengambil data produk, merchant, harga, dan informasi prospek secara terstruktur dari elemen web dinamis tanpa input manual.',
      },
      tags: ['DOM Scraping', 'Structured Parsing', 'Data Cleansing'],
    },
    verify: {
      badge: { en: 'STAGE 03 · NOBOX.AI INTEGRATION', id: 'TAHAP 03 · INTEGRASI NOBOX.AI' },
      title: { en: 'Clean Sync to NoBox.AI', id: 'Sinkronisasi Data ke NoBox.AI' },
      desc: {
        en: 'Validates scraped records and feeds ready-to-use sales and lead datasets directly into NoBox.AI omnichannel CRM pipelines.',
        id: 'Memvalidasi hasil ekstraksi dan menyalurkan dataset penjualan serta prospek siap pakai langsung ke pipeline CRM NoBox.AI.',
      },
      tags: ['Data Validation', 'Lead Ingestion', 'PT UBIG Malang'],
    },
  };

  function renderPipelineStage(stageKey) {
    currentStage = stageKey;
    const stage = pipelineStages[stageKey];
    if (!stage) return;

    const badgeEl = document.getElementById('stageBadge');
    const titleEl = document.getElementById('stageTitle');
    const descEl = document.getElementById('stageDesc');
    const tag1El = document.getElementById('stageTag1');
    const tag2El = document.getElementById('stageTag2');
    const tag3El = document.getElementById('stageTag3');

    if (badgeEl) badgeEl.textContent = stage.badge[currentLang];
    if (titleEl) titleEl.textContent = stage.title[currentLang];
    if (descEl) descEl.textContent = stage.desc[currentLang];
    if (tag1El) tag1El.textContent = stage.tags[0];
    if (tag2El) tag2El.textContent = stage.tags[1];
    if (tag3El) tag3El.textContent = stage.tags[2];

    document.querySelectorAll('.flow-tab').forEach((tab) => {
      const active = tab.dataset.stage === stageKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  document.querySelectorAll('.flow-tab').forEach((tab) => {
    tab.addEventListener('click', () => renderPipelineStage(tab.dataset.stage));
  });

  /* --------------------------------------------------------------------------
     Project Case Study Modal Data
     -------------------------------------------------------------------------- */
  const projectDetails = {
    nobox: {
      kicker: 'PROJECT 01 · PT UNIVERSAL BIG DATA (UBIG) MALANG',
      title: 'Web Scraping & Data Automation — NoBox.AI',
      summary: {
        en: 'Worked on the automated data extraction (web scraping) feature for online sales websites inside NoBox.AI—an all-in-one AI omnichannel CRM & marketing platform built by PT Universal Big Data (UBIG) Malang.',
        id: 'Mengerjakan fitur otomatisasi pengambilan data (web scraping) dari berbagai situs penjualan pada aplikasi NoBox.AI—platform AI omnichannel CRM & pemasaran milik PT Universal Big Data (UBIG) Malang.',
      },
      bullets: {
        en: [
          'Built automated web scraping routines to extract structured data from sales and e-commerce web pages.',
          'Normalized parsed records (merchant, product, and contact/lead attributes) for direct consumption inside NoBox.AI.',
          'Developed as part of the engineering workflow at PT Universal Big Data (UBIG), Malang.',
        ],
        id: [
          'Membangun alur web scraping otomatis untuk mengambil data terstruktur dari halaman web penjualan dan e-commerce.',
          'Menormalkan hasil ekstraksi data (informasi merchant, produk, dan prospek) agar siap digunakan di ekosistem NoBox.AI.',
          'Dikembangkan dalam lingkungan rekayasa perangkat lunak PT Universal Big Data (UBIG), Malang.',
        ],
      },
      links: [
        {
          label: { en: 'View LinkedIn Profile', id: 'Lihat Profil LinkedIn' },
          url: 'https://www.linkedin.com/in/achmad-daud-roichan-744244314/',
          primary: true,
        },
        {
          label: { en: 'About NoBox.AI', id: 'Tentang NoBox.AI' },
          url: 'https://nobox.ai/',
          primary: false,
        },
      ],
    },
    hadirin: {
      kicker: 'PROJECT 02 · GITHUB PBL HIGHLIGHT',
      title: 'App Hadirin — Smart Attendance Ecosystem',
      summary: {
        en: 'Integrated campus attendance system combining a Flutter mobile client, a FastAPI backend with MTCNN & MobileFaceNet face recognition (512-d embeddings on Supabase pgvector), and WebdriverIO + Appium mobile QA automation.',
        id: 'Sistem presensi akademik terintegrasi yang memadukan aplikasi mobile Flutter, REST API FastAPI dengan pengenalan wajah MTCNN & MobileFaceNet (512-d embedding di Supabase pgvector), serta QA automation WebdriverIO + Appium.',
      },
      bullets: {
        en: [
          'Flutter Mobile Client: multi-role flows, QR token scanner, GPS geofencing (geolocator), live camera capture, and Riverpod state management.',
          'FastAPI & ML Service: privacy-preserving facial verification storing only 512-d pgvector embeddings in Supabase with JWT & Row Level Security.',
          'Automated QA Suite: mobile end-to-end test automation built with TypeScript, WebdriverIO, and Appium.',
        ],
        id: [
          'Mobile Client (Flutter): autentikasi mahasiswa/dosen, pemindai QR token, geofencing GPS (geolocator), kamera presensi, dan Riverpod state management.',
          'Backend & ML Service (FastAPI + Supabase): verifikasi biometrik wajah tanpa menyimpan foto mentah (hanya vektor embedding 512 dimensi via pgvector) + JWT & RLS.',
          'Automated QA Suite: pengujian end-to-end aplikasi mobile menggunakan TypeScript, WebdriverIO, dan Appium.',
        ],
      },
      links: [
        {
          label: { en: 'Mobile Repo (PBL-Hadirin)', id: 'Repo Mobile (PBL-Hadirin)' },
          url: 'https://github.com/Najla-Nuricia/PBL-Hadirin',
          primary: true,
        },
        {
          label: { en: 'Backend & ML Repo', id: 'Repo Backend & ML' },
          url: 'https://github.com/Najla-Nuricia/Hadirin-Backend-Model',
          primary: false,
        },
        {
          label: { en: 'QA Appium Repo', id: 'Repo QA Appium' },
          url: 'https://github.com/Najla-Nuricia/PBL-Hadirin-QA',
          primary: false,
        },
      ],
    },
    wedbook: {
      kicker: 'PROJECT 03 · GITHUB PBL HIGHLIGHT',
      title: 'PBL Wedbook',
      summary: {
        en: 'Project-Based Learning (PBL) web platform built for wedding planning and booking workflows, focusing on clear package discovery, structured reservations, and a refined user interface.',
        id: 'Proyek Project-Based Learning (PBL) untuk platform digitalisasi kebutuhan dan pemesanan layanan pernikahan, berfokus pada kemudahan eksplorasi paket, alur reservasi yang rapi, serta antarmuka yang elegan.',
      },
      bullets: {
        en: [
          'Built collaboratively through a Project-Based Learning (PBL) cycle addressing event service management.',
          'Prioritized intuitive navigation flows so clients can browse offerings and manage bookings effortlessly.',
          'Applied clean, responsive UI/UX principles tailored across desktop and mobile viewports.',
        ],
        id: [
          'Dirancang melalui pendekatan Project-Based Learning (PBL) secara kolaboratif untuk memecahkan kebutuhan manajemen layanan acara.',
          'Mengutamakan struktur navigasi yang intuitif agar pengguna mudah menelusuri informasi dan melakukan pemesanan.',
          'Memadukan prinsip UI/UX yang bersih dan responsif di berbagai ukuran layar.',
        ],
      },
      links: [
        {
          label: { en: 'View GitHub @daudroi', id: 'Lihat GitHub @daudroi' },
          url: 'https://github.com/daudroi?tab=repositories',
          primary: true,
        },
      ],
    },
    inlet: {
      kicker: 'PROJECT 04 · GITHUB PBL HIGHLIGHT',
      title: 'PBL INLET WebProfil',
      summary: {
        en: 'Official laboratory web profile and information portal for INLET Lab engineered with PHP & Tailwind CSS, separating public showcases from dedicated admin and student management views.',
        id: 'Website profil dan portal informasi resmi untuk Laboratorium INLET yang dibangun menggunakan PHP & Tailwind CSS dengan arsitektur terpisah antara halaman publik, panel admin, dan ruang mahasiswa.',
      },
      bullets: {
        en: [
          'Complete Public Showcase: Home, About, Research Details, Team Directory, News & Articles, Gallery, and Guestbook pages.',
          'Structured MVC Layout: Clean separation across controller, model, and view directories styled with Tailwind CSS.',
          'Management Portals: Dedicated admin and student modules for maintaining laboratory records and content.',
        ],
        id: [
          'Halaman Publik Lengkap: Beranda, Tentang Lab, Detail Riset, Direktori Tim, Berita & Artikel, Galeri, serta Buku Tamu (Guestbook).',
          'Arsitektur Terstruktur: Pemisahan lapisan controller, model, dan views bersama konfigurasi Tailwind CSS modern.',
          'Panel Manajemen: Menyediakan modul admin dan mahasiswa untuk pengelolaan konten laboratorium secara dinamis.',
        ],
      },
      links: [
        {
          label: { en: 'Repo WebProfil_INLET_PBL', id: 'Repo WebProfil_INLET_PBL' },
          url: 'https://github.com/daudroi/WebProfil_INLET_PBL',
          primary: true,
        },
        {
          label: { en: 'Team Repo (PBL_INLET_WebProfile)', id: 'Repo Tim (PBL_INLET_WebProfile)' },
          url: 'https://github.com/rachmadnanda/PBL_INLET_WebProfile',
          primary: false,
        },
      ],
    },
  };

  /* --------------------------------------------------------------------------
     Language Switcher
     -------------------------------------------------------------------------- */
  const langToggle = document.getElementById('langToggle');
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });
    if (langToggle) {
      langToggle.querySelectorAll('.lang-option').forEach((opt) => {
        opt.classList.toggle('active', opt.dataset.lang === lang);
      });
    }
    renderPipelineStage(currentStage);
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'id' : 'en');
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveals (IntersectionObserver)
     -------------------------------------------------------------------------- */
  const revealTargets = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-revealed'));
  }

  /* --------------------------------------------------------------------------
     Header Scroll State, Scroll Progress & Active Section Spy
     -------------------------------------------------------------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function updateScrollUI() {
    const y = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', y > 24);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }

    let activeId = '';
    const offset = y + window.innerHeight * 0.35;
    for (const sec of sections) {
      if (sec.offsetTop <= offset) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('is-active', target === activeId);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* --------------------------------------------------------------------------
     Effortless Golden Cursor Aura & Subtle Portrait Parallax
     -------------------------------------------------------------------------- */
  const cursorAura = document.getElementById('cursorAura');
  const portraitFrame = document.getElementById('portraitFrame');
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  if (!prefersReducedMotion && !isTouchDevice && cursorAura) {
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let auraActive = false;

    window.addEventListener(
      'pointermove',
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!auraActive) {
          auraActive = true;
          cursorAura.classList.add('is-visible');
        }
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      auraActive = false;
      cursorAura.classList.remove('is-visible');
    });

    function animateAura() {
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      cursorAura.style.left = `${currentX}px`;
      cursorAura.style.top = `${currentY}px`;

      if (portraitFrame) {
        const scrollShift = Math.min(window.scrollY * 0.035, 22);
        portraitFrame.style.transform = `translate3d(0, ${-scrollShift}px, 0)`;
      }
      requestAnimationFrame(animateAura);
    }
    requestAnimationFrame(animateAura);
  }

  /* --------------------------------------------------------------------------
     Mobile Drawer
     -------------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* --------------------------------------------------------------------------
     Project Case Study Modal
     -------------------------------------------------------------------------- */
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalLinks = document.getElementById('modalLinks');

  function openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data || !modal) return;

    modalKicker.textContent = data.kicker;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary[currentLang];

    modalHighlights.innerHTML = '';
    data.bullets[currentLang].forEach((text) => {
      const item = document.createElement('div');
      item.className = 'modal-bullet';
      item.textContent = text;
      modalHighlights.appendChild(item);
    });

    modalLinks.innerHTML = '';
    data.links.forEach((link) => {
      const a = document.createElement('a');
      a.href = link.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = link.primary ? 'btn-gold' : 'btn-outline-gold';
      a.innerHTML = `<span>${link.label[currentLang]}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 17L17 7M17 7H8M17 7V16" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      modalLinks.appendChild(a);
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-open-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.projectId);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      setDrawerOpen(false);
    }
  });

  /* --------------------------------------------------------------------------
     Init Defaults
     -------------------------------------------------------------------------- */
  renderPipelineStage('trigger');
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
