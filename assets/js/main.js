/* ============================================================
   DELUXE ENGINEERING SERVICES PVT. LTD.
   Main JavaScript
   ============================================================ */

'use strict';

/* ---- Navbar scroll effect (zero layout shift, zero flicker) ---- */
const navbar = document.querySelector('.navbar');
if (navbar) {
  let navTicking = false;
  let isScrolled = false;
  const syncNavbar = () => {
    navTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    if (!isScrolled && y > 32) {
      isScrolled = true;
      navbar.classList.add('scrolled');
    } else if (isScrolled && y <= 10) {
      isScrolled = false;
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', () => {
    if (!navTicking) {
      navTicking = true;
      requestAnimationFrame(syncNavbar);
    }
  }, { passive: true });
  syncNavbar();
}

/* ---- Hamburger / Mobile Menu ---- */
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

/* ---- Active nav link ---- */
function setActiveNav() {
  const path = window.location.pathname;
  const links = document.querySelectorAll('.nav-links a, .mobile-menu a');
  links.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href && (path.endsWith(href) || (href === 'index.html' && (path === '/' || path.endsWith('/'))))) {
      link.classList.add('active');
    }
  });
}
setActiveNav();

/* ---- Scroll reveal ---- */
function setupReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!reveals.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

  reveals.forEach(el => io.observe(el));
}
setupReveal();

/* ---- Counter animation ---- */
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 2000;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const val = Math.floor(progress * target);
    el.textContent = val + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  };
  requestAnimationFrame(step);
}

function setupCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        animateCounter(el, target, suffix);
        io.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => io.observe(el));
}
setupCounters();

/* ---- Portfolio filter ---- */
const filterBtns = document.querySelectorAll('.filter-btn, .portfolio-filter-btn');
const portfolioItems = document.querySelectorAll('.project-card[data-category], .portfolio-item[data-category], .portfolio-card[data-category]');

if (filterBtns.length && portfolioItems.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      portfolioItems.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/* ---- Project Modal Lightbox & Prev/Next Navigation ---- */
const FULL_PORTFOLIO_CATALOG = [
  { img: 'assets/images/projects/hiranandani-sports-club-sunset.jpg', title: 'Sports Club & Swimming Pool Complex', client: 'Hiranandani Group', location: 'Hiranandani Estate, Thane', scope: 'Turnkey Plumbing', desc: 'Complete turnkey plumbing engineering, high-flow balancing tanks, sanitary fittings and hydro-pneumatic domestic water distribution network for the iconic Hiranandani Estate Sports Club.' },
  { img: 'assets/images/projects/hiranandani-sports-club-night.jpg', title: 'Sports Club & Swimming Pool — OHP', client: 'Hiranandani Group', location: 'OHP Hiranandani, Thane', scope: 'Plumbing & Turnkey', desc: 'Turnkey plumbing works, balancing surge tanks, clubhouse sanitary infrastructure and multi-stage filtration pipework.' },
  { img: 'assets/images/projects/galeria-shopping.jpg', title: 'Galeria Shopping Complex', client: 'Hiranandani Group', location: 'Powai, Mumbai', scope: 'Commercial Plumbing & Drainage', desc: 'Comprehensive commercial shopping mall plumbing including multi-tenant retail shop water distribution, commercial grease traps, food court drainage and public washroom fixtures.' },
  { img: 'assets/images/projects/omega-commercial.jpg', title: 'Omega Commercial Complex', client: 'Hiranandani Group', location: 'Powai, Mumbai', scope: 'High-Rise Office Plumbing', desc: 'Multi-storey commercial corporate office plumbing, multi-zone hydro-pneumatic pressure zones, stormwater discharge and high-efficiency sanitary sewer infrastructure.' },
  { img: 'assets/images/projects/powai-plaza.jpg', title: 'Powai Plaza', client: 'Hiranandani Group', location: 'Powai, Mumbai', scope: 'Commercial Plumbing & Drainage', desc: 'Execution of main commercial risers, multi-level retail public conveniences, rooftop rainwater drainage and external municipal sewer tie-ins.' },
  { img: 'assets/images/projects/it-datacenter.jpg', title: 'IT Data Center — Chandivali', client: 'Hiranandani Group', location: 'Chandivali, Mumbai', scope: 'Mission-Critical Plumbing & Drainage', desc: 'Mission-critical specialized plumbing, server chilled water condensate drainage, fail-safe overflow conduits and clean-agent fire suppression compatibility for an ultra-high tier IT Data Center.' },
  { img: 'assets/images/projects/chesterton.jpg', title: 'Chesterton High-Rise Tower', client: 'Hiranandani Group', location: 'Hiranandani Estate, Thane', scope: 'High-Rise Residential Plumbing', desc: 'Super-luxury residential high-rise plumbing, multi-stage pressure relief stations, solar hot water integration down-takes and acoustic drainage piping.' },
  { img: 'assets/images/projects/nisarg-greens.jpg', title: 'Nisarg Greens — Phase 1 Mega Township', client: 'Nisarg Group', location: 'Ambernath', scope: 'Township Water Mains & Sewer Infrastructure', desc: 'Massive township residential scheme including layout water distribution mains, arterial sewer collector lines, internal high-rise apartment plumbing and multi-tier podium drainage.' },
  { img: 'assets/images/projects/pacifica-aurum.jpg', title: 'Pacifica Aurum Luxury Villas', client: 'Pacifica Group', location: 'Chennai', scope: 'Township Layout & Villa Plumbing', desc: 'Extensive master-planned villa township plumbing, individual domestic water metering networks, central sewage treatment plant connections and stormwater management across Chennai.' },
  { img: 'assets/images/projects/fire-panel.jpg', title: 'Fire Fighting Pump Panels & Annunciators', client: 'Hiranandani Group', location: 'Mumbai & Thane', scope: 'Fire Fighting Automation', desc: 'Full execution of main electrical and diesel fire pump starter panels, automatic transfer switching, digital pressure sensing telemetry and audio-visual fire alarm annunciators.' },
  { img: 'assets/images/projects/fire-brigade-connection.jpg', title: '4-Way Fire Brigade Inlet Breaching Connection', client: 'Various Clients', location: 'Mumbai & Thane Sites', scope: 'Fire Safety Infrastructure', desc: 'Heavy forged brass 4-way and 2-way municipal fire brigade breaching connections with built-in non-return flap valves and drain valves conforming to Mumbai Fire Brigade standards.' },
  { img: 'assets/images/projects/double-hydrant.jpg', title: 'External Double Landing Hydrant Valves', client: 'Various Clients', location: 'High-Rise Sites, Mumbai', scope: 'Fire Hydrant Network', desc: 'External oblique double landing valves with instantaneous stainless-steel female couplings, high-torque handwheels and high-pressure wet riser terminal points.' },
  { img: 'assets/images/projects/fire-pump-multi.jpg', title: 'High-Capacity Pump Room Header Network', client: 'Hiranandani Group', location: 'Mumbai & Thane', scope: 'Heavy Mechanical Piping', desc: 'Heavy-duty multi-outlet pump room header lines, suction and delivery manifolds, gear-operated butterfly valves, dual-plate check valves and anti-vibration bellows.' },
  { img: 'assets/images/projects/fire-pump-single.jpg', title: 'Primary High-Pressure Fire Booster Pump', client: 'Hiranandani Group', location: 'Powai, Mumbai', scope: 'Fire Booster Stations', desc: 'Installation and alignment of main electric motor driven split-case centrifugal fire booster pump with concrete inertia base and seismic spring isolators.' },
  { img: 'assets/images/projects/fire-tank-inlet.jpg', title: 'Underground Static Reservoir Inlet Manifold', client: 'Various Projects', location: 'Mumbai', scope: 'Fire Water Reserves', desc: 'Precision fabricated static water reservoir filling lines, ball float equilibrium valves, vortex inhibitors and high-volume suction bellmouths.' },
  { img: 'assets/images/projects/courtyard-piping.jpg', title: 'Courtyard Piping & Hose Box Installation', client: 'Various Projects', location: 'Mumbai & Thane', scope: 'External Ring Mains', desc: 'Courtyard perimeter wet riser ring mains, heavy-duty structural pipe supports and weather-sealed glass-front fire hose reel boxes.' },
  { img: 'assets/images/projects/hose-box.jpg', title: 'Internal First-Aid Fire Hose Reel Station', client: 'Various High-Rises', location: 'Mumbai', scope: 'Life Safety Systems', desc: 'Wall-recessed first-aid swinging hose reel drum with heavy braided rubber hose, shut-off branch nozzle and internal landing valve.' },
  { img: 'assets/images/projects/loop-line.jpg', title: 'Podium Ceiling Hydro-Pneumatic Loop Line', client: 'Hiranandani Group', location: 'Thane & Powai', scope: 'Hydro-Pneumatic Engineering', desc: 'Suspended multi-zone podium ceiling hydro-pneumatic header network supplying continuous balanced water pressure across high-rise residential towers.' },
  { img: 'assets/images/projects/boiler.jpg', title: 'Solar Hot Water Collector & Boiler System', client: 'Residential Towers', location: 'Powai & Thane', scope: 'Renewable Hot Water', desc: 'High-temperature solar thermal roof collectors, insulated dual-pipe circulation loops, boiler connections and thermo-mixing valve stations.' },
  { img: 'assets/images/projects/shaft-drainage.jpg', title: 'Vertical Shaft Drainage & Water Supply Downtake', client: 'High-Rise Towers', location: 'Thane', scope: 'Shaft Hydraulics', desc: 'Vertical plumbing service shafts featuring engineered expansion loops, soil and waste drainage downtakes, acoustic wrap and accessible inspection rodding eyes.' },
  { img: 'assets/images/projects/whitefields.jpg', title: 'Whitefields High-Rise Residential Tower', client: 'Hiranandani Group', location: 'Meadows, Thane', scope: 'Turnkey Plumbing', desc: 'Complete plumbing design and installation for luxury multi-tier residential towers, terrace balancing tanks and basement drainage sump pumps.' },
  { img: 'assets/images/projects/canosa.jpg', title: 'Canosa Meadows Luxury Residences', client: 'Hiranandani Group', location: 'Meadows, Thane', scope: 'Luxury Residential Plumbing', desc: 'Turnkey plumbing execution, premium designer sanitary ware fixtures, concealed diverter valves and basement stormwater discharge.' },
  { img: 'assets/images/projects/lake-castle.jpg', title: 'Lake Castle Waterfront Landmark', client: 'Hiranandani Group', location: 'Hiranandani Gardens, Powai', scope: 'Waterfront Tower Plumbing', desc: 'Iconic waterfront residential landmark plumbing works, expansive roof drainage networks and dual-supply greywater reuse lines.' },
  { img: 'assets/images/projects/eldora.jpg', title: 'Eldora High-Rise Residential Tower', client: 'Hiranandani Group', location: 'Hiranandani Gardens, Powai', scope: 'Turnkey Plumbing', desc: 'High-rise luxury residential plumbing, pressure regulation stations, domestic booster stations and sewer outflow connectivity.' },
  { img: 'assets/images/projects/bbcl-vajra.jpg', title: 'BBCL Vajra Premium High-Rise', client: 'BBCL Group', location: 'Chennai', scope: 'Turnkey Plumbing', desc: 'Modern multi-storey residential apartment plumbing execution, overhead balancing tanks and underground municipal sewer outfall.' },
  { img: 'assets/images/projects/atlantis-bc.jpg', title: 'Atlantis B & C Twin Towers', client: 'Hiranandani Group', location: 'Powai, Mumbai', scope: 'High-Rise Twin Towers Plumbing', desc: 'Twin ultra-tall residential towers plumbing systems with multi-stage booster pumping, vertical expansion couplings and automated sump drainage.' },
  { img: 'assets/images/projects/zeus.jpg', title: 'Zeus — Hiranandani Fortune City', client: 'Hiranandani Group', location: 'Panvel, Navi Mumbai', scope: 'Mega Township High-Rise', desc: 'Mega township high-rise plumbing execution, stormwater conduits, arterial water mains and apartment internal sanitary installations.' },
  { img: 'assets/images/projects/regent-hill.jpg', title: 'Regent Hill — Building E', client: 'Hiranandani Group', location: 'Hiranandani Gardens, Powai', scope: 'Luxury Residential Plumbing', desc: 'Multi-unit luxury residential building E plumbing, terrace water manifolds, soil-waste vertical stacks and acoustic vibration dampening.' },
  { img: 'assets/images/projects/selene.jpg', title: 'Selene — Hiranandani Fortune City', client: 'Hiranandani Group', location: 'Panvel, Navi Mumbai', scope: 'Residential Township Plumbing', desc: 'Expansive multi-wing residential development plumbing works with underground water storage and booster system.' },
  { img: 'assets/images/projects/castle-rock.jpg', title: 'Castle Rock — Building B', client: 'Hiranandani Group', location: 'Hiranandani Gardens, Powai', scope: 'Luxury Residential Plumbing', desc: 'Modern luxury tower plumbing, internal sanitary installation and underground drainage connections.' },
  { img: 'assets/images/projects/pelican.jpg', title: 'Pelican High-Rise Tower', client: 'Hiranandani Group', location: 'Powai, Mumbai', scope: 'High-Rise Residential Plumbing', desc: 'Premium residential high-rise plumbing execution, rooftop solar down-takes and water balancing networks.' },
  { img: 'assets/images/projects/artimis.jpg?v=20261129', title: 'Artimis Residential Tower', client: 'Hiranandani Group', location: 'Powai, Mumbai', scope: 'Residential Plumbing', desc: 'Multi-storey luxury residential plumbing systems, sound-isolated drain lines and high-efficiency water meters.' },
  { img: 'assets/images/projects/rodas-building.jpg', title: 'Rodas An Ecotel Hotel & Complex', client: 'Rodas / Hiranandani', location: 'Powai, Mumbai', scope: 'Hospitality & Commercial Plumbing', desc: 'Hospitality-grade water circulation, continuous hot water rings, grease traps, kitchen wastewater management and hotel room sanitary ware.' },
  { img: 'assets/images/projects/odissy-1.jpg', title: 'Odissy-1 Luxury Tower', client: 'Hiranandani Group', location: 'Powai, Mumbai', scope: 'Residential Plumbing', desc: 'High-rise residential tower plumbing infrastructure, terrace header lines, pressure relief manifolds and drainage stacks.' }
];

const isPortfolioGalleryPage = !!document.querySelector('.portfolio-filter-row');
let activeProjectCard = null;
let activeCatalogIndex = -1;

document.querySelectorAll('.portfolio-card[onclick*="openProjectModal"]').forEach((card, domIdx) => {
  card.addEventListener('click', () => {
    activeProjectCard = card;
    if (!isPortfolioGalleryPage) {
      activeCatalogIndex = domIdx;
    }
  }, true);
});

function getVisiblePortfolioCards() {
  return Array.from(document.querySelectorAll('.portfolio-card[onclick*="openProjectModal"]')).filter(card => {
    return window.getComputedStyle(card).display !== 'none';
  });
}

function updateModalNavControls(imgSrc) {
  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');
  const navBar = document.getElementById('modalNavBar');

  if (!isPortfolioGalleryPage) {
    const idx = activeCatalogIndex >= 0
      ? activeCatalogIndex
      : FULL_PORTFOLIO_CATALOG.findIndex(item => item.img === imgSrc);
    activeCatalogIndex = idx;
    if (navBar) navBar.style.display = idx >= 0 ? 'flex' : 'none';
    if (prevBtn) prevBtn.style.display = idx > 0 ? 'inline-flex' : 'none';
    if (nextBtn) nextBtn.style.display = (idx >= 0 && idx < FULL_PORTFOLIO_CATALOG.length - 1) ? 'inline-flex' : 'none';
    return;
  }

  const cards = getVisiblePortfolioCards();
  if (!cards.length) {
    if (navBar) navBar.style.display = 'none';
    return;
  }

  if (!activeProjectCard || cards.indexOf(activeProjectCard) === -1) {
    activeProjectCard = cards.find(card => {
      const handler = card.getAttribute('onclick') || '';
      return imgSrc && handler.includes(imgSrc);
    }) || cards[0];
  }

  const idx = cards.indexOf(activeProjectCard);
  if (navBar) navBar.style.display = 'flex';
  if (prevBtn) prevBtn.style.display = idx > 0 ? 'inline-flex' : 'none';
  if (nextBtn) nextBtn.style.display = (idx >= 0 && idx < cards.length - 1) ? 'inline-flex' : 'none';
}

function openProjectModal(imgSrc, title, client, location, scope, desc) {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalClient = document.getElementById('modalClient');
  const modalLocation = document.getElementById('modalLocation');
  const modalScope = document.getElementById('modalScope');
  const modalTag = document.getElementById('modalTag');
  const modalDesc = document.getElementById('modalDesc');

  if (modalImg) { modalImg.src = imgSrc; modalImg.alt = title; }
  if (modalTitle) modalTitle.textContent = title;
  if (modalClient) modalClient.textContent = client;
  if (modalLocation) modalLocation.textContent = location;
  if (modalScope) modalScope.textContent = scope;
  if (modalTag) modalTag.textContent = scope;
  if (modalDesc) modalDesc.textContent = desc;

  if (!isPortfolioGalleryPage && activeCatalogIndex < 0) {
    activeCatalogIndex = FULL_PORTFOLIO_CATALOG.findIndex(item => item.img === imgSrc);
  }

  updateModalNavControls(imgSrc);

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  const modalBox = modal.querySelector('.project-modal-box');
  if (modalBox) modalBox.scrollTop = 0;
}

function navigateProjectModal(step) {
  if (!isPortfolioGalleryPage) {
    const nextIdx = activeCatalogIndex + step;
    if (nextIdx < 0 || nextIdx >= FULL_PORTFOLIO_CATALOG.length) return;
    activeCatalogIndex = nextIdx;
    const item = FULL_PORTFOLIO_CATALOG[nextIdx];
    openProjectModal(item.img, item.title, item.client, item.location, item.scope, item.desc);
    return;
  }

  const cards = getVisiblePortfolioCards();
  if (!cards.length || !activeProjectCard) return;

  const currentIdx = cards.indexOf(activeProjectCard);
  const nextIdx = currentIdx + step;
  if (nextIdx < 0 || nextIdx >= cards.length) return;

  activeProjectCard = cards[nextIdx];
  activeProjectCard.click();
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  activeCatalogIndex = -1;
  activeProjectCard = null;
  document.querySelectorAll('.portfolio-card.is-touched').forEach(card => {
    card.classList.remove('is-touched');
  });
}

function closeModalOnOverlay(e) {
  const modal = document.getElementById('projectModal');
  if (e.target === modal) {
    closeProjectModal();
  }
}

window.openProjectModal = openProjectModal;
window.navigateProjectModal = navigateProjectModal;
window.closeProjectModal = closeProjectModal;
window.closeModalOnOverlay = closeModalOnOverlay;

document.addEventListener('keydown', function(e) {
  const modal = document.getElementById('projectModal');
  if (!modal || !modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeProjectModal();
  else if (e.key === 'ArrowRight') navigateProjectModal(1);
  else if (e.key === 'ArrowLeft') navigateProjectModal(-1);
});

/* ---- Contact form handling ---- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = '#2D2D2D';
      btn.style.borderColor = '#2D2D2D';
      contactForm.reset();
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.disabled = false;
      }, 3500);
    }, 800);
  });
}

/* ---- Smooth scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 90;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- Subtle page load fade ---- */
document.addEventListener('DOMContentLoaded', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.35s ease';
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });
});

/* ============================================================
   RESPONSIVE HERO INTRO MP4 ORCHESTRATION (Desktop 16:9 + Mobile 9:16)
   Permanently muted & immediately scrollable directly to Trusted By.
   Upon MP4 completion, smoothly transitions / unlocks the Hero above.
   ============================================================ */
(function initHeroIntro() {
  const overlay = document.getElementById('heroIntroOverlay');
  const video = document.getElementById('heroIntroVideo');
  const playFallback = document.getElementById('heroIntroPlayFallback');
  const soundBtn = document.getElementById('heroIntroSoundBtn');
  const progressBar = document.getElementById('heroIntroProgressBar');

  if (!overlay || !video) return;

  const mq = window.matchMedia('(max-width: 768px)');
  let dismissed = false;
  let startedPlaying = false;
  let startupTimer = null;
  let maxDurationTimer = null;

  function getIntroSrc(isMobile) {
    return isMobile ? 'assets/videos/mobile-hero-intro.mp4?v=20261206c' : 'assets/videos/desktop-hero-intro.mp4?v=20261206c';
  }

  function revealHeroSection() {
    document.documentElement.classList.remove('hero-intro-active');
  }

  function setInstantScrollTop(top) {
    const prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, Math.max(0, top));
    document.documentElement.style.scrollBehavior = prevBehavior;
  }

  function dismissHeroIntro() {
    if (dismissed) return;
    dismissed = true;
    clearTimeout(startupTimer);
    clearTimeout(maxDurationTimer);

    const marquee = document.querySelector('.clients-marquee-section');
    const marqueeBeforeTop = marquee ? marquee.getBoundingClientRect().top : Infinity;
    const currentScroll = window.scrollY || window.pageYOffset || 0;

    try {
      video.pause();
    } catch (_) {}

    // User already scrolled down into "Trusted By" (or lower) while MP4 was playing:
    // unlock Header + Hero above "Trusted By" without jumping the visible section.
    if (marquee && marqueeBeforeTop <= window.innerHeight * 0.85) {
      overlay.style.display = 'none';
      overlay.setAttribute('aria-hidden', 'true');
      revealHeroSection();

      const nav = document.getElementById('navbar');
      const navHeight = nav ? nav.offsetHeight : 0;
      const marqueeAfterTop = marquee.getBoundingClientRect().top;
      let targetTop = currentScroll + (marqueeAfterTop - marqueeBeforeTop);
      if (marqueeBeforeTop >= 0 && marqueeBeforeTop < navHeight) {
        targetTop -= (navHeight - marqueeBeforeTop);
      }
      setInstantScrollTop(targetTop);
      return;
    }

    // User stayed on the MP4 intro: cover viewport during swap, reveal Hero underneath, then cross-dissolve.
    overlay.classList.add('is-fixed-fade');
    revealHeroSection();
    setInstantScrollTop(0);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        overlay.classList.add('is-dismissing');
      });
    });

    setTimeout(() => {
      overlay.style.display = 'none';
      overlay.classList.remove('is-fixed-fade');
      overlay.setAttribute('aria-hidden', 'true');
    }, 620);
  }

  // Always muted, aspect-ratio matched source
  const targetSrc = getIntroSrc(mq.matches);
  if (video.getAttribute('src') !== targetSrc) {
    video.src = targetSrc;
  }
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;

  // Swap video cleanly if resized/rotated across 768px while intro is active
  const onMediaChange = (e) => {
    if (dismissed) return;
    const nextSrc = getIntroSrc(e.matches);
    if (video.getAttribute('src') !== nextSrc) {
      const resumeTime = isFinite(video.currentTime) ? video.currentTime : 0;
      video.src = nextSrc;
      video.muted = true;
      video.addEventListener('loadedmetadata', () => {
        if (!dismissed && video.duration && resumeTime < video.duration) {
          video.currentTime = resumeTime;
        }
        video.play().catch(() => {});
      }, { once: true });
      video.load();
    }
  };
  if (mq.addEventListener) mq.addEventListener('change', onMediaChange);
  else if (mq.addListener) mq.addListener(onMediaChange);

  function scheduleMaxDurationTimer() {
    if (maxDurationTimer || dismissed) return;
    if (video.duration && isFinite(video.duration)) {
      const remaining = Math.max(0, Math.ceil((video.duration - video.currentTime) * 1000)) + 1500;
      maxDurationTimer = setTimeout(dismissHeroIntro, remaining);
    }
  }

  function markStartedPlaying() {
    startedPlaying = true;
    clearTimeout(startupTimer);
    if (playFallback) playFallback.style.display = 'none';
    scheduleMaxDurationTimer();
  }

  // Bottom progress bar tracking
  video.addEventListener('timeupdate', () => {
    if (progressBar && video.duration > 0) {
      const pct = Math.min(100, (video.currentTime / video.duration) * 100);
      progressBar.style.width = pct + '%';
    }
  });

  video.addEventListener('loadedmetadata', () => {
    if (startedPlaying) scheduleMaxDurationTimer();
  });

  video.addEventListener('playing', markStartedPlaying);

  // Transition into Hero once MP4 finishes
  video.addEventListener('ended', () => {
    if (progressBar) progressBar.style.width = '100%';
    setTimeout(dismissHeroIntro, 150);
  });

  video.addEventListener('error', dismissHeroIntro);

  // Mute / Unmute toggle (starts muted for reliable mobile/desktop autoplay)
  if (soundBtn) {
    const syncSoundBtn = () => {
      const isMuted = video.muted;
      soundBtn.textContent = isMuted ? '🔇 Unmute' : '🔊 Mute';
      soundBtn.setAttribute('aria-label', isMuted ? 'Unmute video' : 'Mute video');
      soundBtn.setAttribute('aria-pressed', String(!isMuted));
    };
    soundBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      video.muted = !video.muted;
      video.defaultMuted = video.muted;
      syncSoundBtn();
      if (!video.muted && video.paused) {
        video.play().catch(() => {});
      }
    });
    syncSoundBtn();
  }

  // Manual play fallback only if browser battery-saver blocks autoplay
  if (playFallback) {
    playFallback.addEventListener('click', () => {
      video.muted = true;
      video.play().then(markStartedPlaying).catch(dismissHeroIntro);
    });
  }

  // If <video autoplay> already began before main.js ran, don't miss it
  if (!video.paused && !video.ended && video.readyState >= 2) {
    markStartedPlaying();
  }

  // Start muted autoplay
  const playPromise = video.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise.then(markStartedPlaying).catch(() => {
      if (!dismissed && !startedPlaying && playFallback) {
        playFallback.style.display = 'inline-block';
      }
    });
  }

  // Startup failsafe if slow network stalls before playback starts
  startupTimer = setTimeout(() => {
    if (!startedPlaying && (!playFallback || playFallback.style.display === 'none')) {
      dismissHeroIntro();
    }
  }, 6000);
})();

/* ============================================================
   UNIFIED TACTILE TOUCH ANIMATIONS + MARQUEE PAUSE ON TAP
   Delivers consistent desktop-grade hover animations on mobile touch
   without sticking after scroll or back-navigation.
   ============================================================ */
(function initUnifiedTouchFeedback() {
  // Enables iOS Safari :active pseudo-class transitions reliably
  document.addEventListener('touchstart', () => {}, { passive: true });

  const TOUCH_SELECTOR = [
    '.brand-logo-pill',
    '.client-symmetrical-card',
    '.red-feature-item',
    '.service-luxury-card',
    '.service-card-link',
    '.portfolio-card',
    '.leadership-card',
    '.about-highlight-card',
    '.about-experience-card',
    '.hero-stat-card',
    '.btn-luxury',
    '.nav-cta-btn',
    '.portfolio-filter-btn',
    '.modal-nav-btn',
    '.modal-close-trigger',
    '.footer-links-list a',
    '.footer-credit-link',
    '.hero-intro-sound-btn',
    '.mobile-menu a',
    '.nav-links a',
    '.contact-row-val a',
    '.top-announcement a'
  ].join(', ');

  const DISPLAY_TILE_SELECTOR = '.brand-logo-pill, .client-symmetrical-card, .red-feature-item, .about-highlight-card, .about-experience-card, .hero-stat-card, .leadership-card';

  const track = document.querySelector('.marquee-track');
  let marqueePauseTimer = null;
  let activeMarqueePill = null;

  const elementTimers = new WeakMap();
  const activePointers = new Map();

  function clearTouched(el) {
    if (!el) return;
    const prevTimer = elementTimers.get(el);
    if (prevTimer) {
      clearTimeout(prevTimer);
      elementTimers.delete(el);
    }
    el.classList.remove('is-touched');
  }

  function releaseTouched(el, holdMs) {
    if (!el) return;
    const prevTimer = elementTimers.get(el);
    if (prevTimer) clearTimeout(prevTimer);
    const t = setTimeout(() => {
      el.classList.remove('is-touched');
      elementTimers.delete(el);
    }, holdMs);
    elementTimers.set(el, t);
  }

  document.addEventListener('pointerdown', (e) => {
    const primary = e.target.closest(TOUCH_SELECTOR);
    if (!primary) return;

    const targets = [primary];
    const parentCard = primary.closest('.service-luxury-card, .portfolio-card');
    if (parentCard && parentCard !== primary) {
      targets.push(parentCard);
    }

    targets.forEach(el => {
      const prevTimer = elementTimers.get(el);
      if (prevTimer) {
        clearTimeout(prevTimer);
        elementTimers.delete(el);
      }
      el.classList.add('is-touched');
    });

    // Pause floating client marquee cleanly for 1s on pill touch/tap
    const pill = e.target.closest('.brand-logo-pill');
    if (pill && track) {
      track.classList.add('is-paused');
      if (activeMarqueePill && activeMarqueePill !== pill) {
        clearTouched(activeMarqueePill);
      }
      activeMarqueePill = pill;
      clearTimeout(marqueePauseTimer);
      marqueePauseTimer = setTimeout(() => {
        track.classList.remove('is-paused');
        if (activeMarqueePill) {
          clearTouched(activeMarqueePill);
          activeMarqueePill = null;
        }
      }, 1000);
    }

    activePointers.set(e.pointerId, {
      targets,
      startX: e.clientX,
      startY: e.clientY,
      moved: false
    });
  }, { passive: true });

  document.addEventListener('pointermove', (e) => {
    const state = activePointers.get(e.pointerId);
    if (!state || state.moved) return;
    const dx = Math.abs(e.clientX - state.startX);
    const dy = Math.abs(e.clientY - state.startY);
    if (dx > 10 || dy > 10) {
      state.moved = true;
      state.targets.forEach(el => {
        if (!el.classList.contains('brand-logo-pill')) {
          clearTouched(el);
        }
      });
    }
  }, { passive: true });

  function handlePointerEnd(e, isCancel) {
    const state = activePointers.get(e.pointerId);
    if (!state) return;
    activePointers.delete(e.pointerId);

    state.targets.forEach(el => {
      if (el.classList.contains('brand-logo-pill')) {
        return; // Managed by the 1000ms marquee pause timer
      }
      if (isCancel || state.moved) {
        clearTouched(el);
      } else {
        const holdMs = el.matches(DISPLAY_TILE_SELECTOR) ? 650 : 280;
        releaseTouched(el, holdMs);
      }
    });
  }

  document.addEventListener('pointerup', (e) => handlePointerEnd(e, false), { passive: true });
  document.addEventListener('pointercancel', (e) => handlePointerEnd(e, true), { passive: true });

  function resetAllTouched() {
    document.querySelectorAll('.is-touched').forEach(el => clearTouched(el));
    if (track) track.classList.remove('is-paused');
    clearTimeout(marqueePauseTimer);
    activeMarqueePill = null;
    activePointers.clear();
  }

  window.addEventListener('pagehide', resetAllTouched);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) resetAllTouched();
  });
})();
