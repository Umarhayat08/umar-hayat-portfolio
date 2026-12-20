/* ==========================================================================
   Umar Hayat Portfolio — Interactive Motion & UI Logic
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Tech & AI Neural Network + Synaptic Pulse Canvas Motion Graphics
     ------------------------------------------------------------------------ */
  function initNeuralCanvas() {
    const canvas = document.getElementById('neural-canvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    let packets = [];
    let glyphs = [];
    let animationId = null;
    let frame = 0;
    const pointer = { x: null, y: null, radius: 185 };
    const tokens = ['AI', 'LLM', '01', 'API', 'RAG', 'TLS', '</>', 'NODE', 'SYNC'];

    function spawnPacket() {
      if (nodes.length < 2) return null;
      const fromIdx = Math.floor(Math.random() * nodes.length);
      const from = nodes[fromIdx];
      let bestIdx = -1;
      let bestDist = Infinity;

      for (let i = 0; i < nodes.length; i++) {
        if (i === fromIdx) continue;
        const d = Math.hypot(from.x - nodes[i].x, from.y - nodes[i].y);
        if (d < 175 && d > 24 && d < bestDist && Math.random() > 0.35) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestIdx === -1) return null;
      return {
        from: fromIdx,
        to: bestIdx,
        t: 0,
        speed: 0.014 + Math.random() * 0.016,
        color: Math.random() > 0.4 ? '142, 202, 230' : Math.random() > 0.45 ? '33, 158, 188' : '255, 183, 3',
      };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(76, Math.max(30, Math.floor((width * height) / 20000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.48,
        vy: (Math.random() - 0.5) * 0.48,
        r: Math.random() * 1.9 + 1.4,
        phase: Math.random() * Math.PI * 2,
        hue: idx % 3 === 0 ? '142, 202, 230' : idx % 3 === 1 ? '33, 158, 188' : '255, 183, 3',
      }));

      const glyphCount = Math.min(18, Math.max(8, Math.floor(width / 95)));
      glyphs = Array.from({ length: glyphCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -(0.18 + Math.random() * 0.25),
        text: tokens[idx % tokens.length],
        alpha: 0.09 + Math.random() * 0.09,
        hue: idx % 3 === 0 ? '142, 202, 230' : idx % 3 === 1 ? '33, 158, 188' : '255, 183, 3',
      }));

      packets = [];
      for (let i = 0; i < 18; i++) {
        const p = spawnPacket();
        if (p) packets.push(p);
      }
    }

    function draw() {
      frame += 0.03;
      ctx.clearRect(0, 0, width, height);

      // Drifting Tech & AI Telemetry Glyphs
      ctx.font = '500 11px "JetBrains Mono", monospace';
      for (let g = 0; g < glyphs.length; g++) {
        const gl = glyphs[g];
        gl.y += gl.vy;
        if (gl.y < -20) {
          gl.y = height + 20;
          gl.x = Math.random() * width;
        }
        ctx.fillStyle = `rgba(${gl.hue}, ${gl.alpha})`;
        ctx.fillText(gl.text, gl.x, gl.y);
      }

      // Neural Nodes & Synaptic Connections
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        let pointerBoost = 0;
        if (pointer.x !== null && pointer.y !== null) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointer.radius && dist > 1) {
            pointerBoost = 1 - dist / pointer.radius;
            a.x -= (dx / dist) * pointerBoost * 0.55;
            a.y -= (dy / dist) * pointerBoost * 0.55;

            // Cursor energy filament
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(255, 183, 3, ${pointerBoost * 0.36})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        // Synaptic links between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 165) {
            const alpha = (1 - dist / 165) * (0.24 + pointerBoost * 0.25);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${a.hue}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Pulsing node halo + core
        const pulse = 0.65 + 0.35 * Math.sin(frame + a.phase);
        const haloR = a.r * (2.6 + pointerBoost * 1.8);
        ctx.beginPath();
        ctx.arc(a.x, a.y, haloR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${a.hue}, ${(0.1 + pointerBoost * 0.16) * pulse})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r + pointerBoost * 1.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${a.hue}, ${0.72 + pointerBoost * 0.25})`;
        ctx.fill();
      }

      // Traveling AI Data Packets along neural edges
      for (let k = packets.length - 1; k >= 0; k--) {
        const p = packets[k];
        const from = nodes[p.from];
        const to = nodes[p.to];
        if (!from || !to) {
          packets.splice(k, 1);
          continue;
        }
        const edgeDist = Math.hypot(to.x - from.x, to.y - from.y);
        if (edgeDist > 210) {
          packets.splice(k, 1);
          continue;
        }

        p.t += p.speed;
        if (p.t >= 1) {
          packets.splice(k, 1);
          continue;
        }

        const px = from.x + (to.x - from.x) * p.t;
        const py = from.y + (to.y - from.y) * p.t;
        const tailT = Math.max(0, p.t - 0.14);
        const tx = from.x + (to.x - from.x) * tailT;
        const ty = from.y + (to.y - from.y) * tailT;

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.strokeStyle = `rgba(${p.color}, 0.85)`;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.98)`;
        ctx.fill();
      }

      while (packets.length < 18) {
        const next = spawnPacket();
        if (!next) break;
        packets.push(next);
      }

      animationId = requestAnimationFrame(draw);
    }

    window.addEventListener('mousemove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
      pointer.x = null;
      pointer.y = null;
    });

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && !animationId) {
        draw();
      }
    });

    resize();
    draw();
  }

  /* ------------------------------------------------------------------------
     2. Kinetic Hero Headline & Live Telemetry Cycler
     ------------------------------------------------------------------------ */
  function initKineticHero() {
    const wordEl = document.getElementById('kinetic-word');
    const telemetryEl = document.getElementById('telemetry-state');

    const phrases = [
      'Scalable Web Apps',
      'AI Automation',
      'Secure Business Sites',
    ];
    const telemetryStates = [
      'LLM + Webhook Sync',
      'Zero-Trust Guard Active',
      'Edge Cache: 18ms Latency',
    ];

    let index = 0;
    if (wordEl && !prefersReducedMotion) {
      setInterval(() => {
        wordEl.classList.add('is-switching');
        setTimeout(() => {
          index = (index + 1) % phrases.length;
          wordEl.textContent = phrases[index];
          if (telemetryEl) telemetryEl.textContent = telemetryStates[index];
          wordEl.classList.remove('is-switching');
        }, 320);
      }, 3200);
    }
  }

  /* ------------------------------------------------------------------------
     3. Spotlight Cards, 3D HUD Tilt & Magnetic Buttons
     ------------------------------------------------------------------------ */
  function initInteractiveSurfaces() {
    if (prefersReducedMotion) return;

    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });

    const hud = document.getElementById('hero-hud');
    if (hud) {
      hud.addEventListener('mousemove', (e) => {
        const rect = hud.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        hud.style.transform = `perspective(1000px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
      });
      hud.addEventListener('mouseleave', () => {
        hud.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
      });
    }

    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Progress, Sticky Header, Active Nav & Timeline Progress
     ------------------------------------------------------------------------ */
  function initScrollDynamics() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress');
    const timeline = document.getElementById('process-timeline');
    const timelineProgress = document.getElementById('timeline-progress');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      if (progressBar) progressBar.style.width = `${pct}%`;
      if (header) header.classList.toggle('scrolled', scrollY > 24);

      if (timeline && timelineProgress) {
        const rect = timeline.getBoundingClientRect();
        const winH = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (winH * 0.78 - rect.top) / (rect.height + winH * 0.25)));
        timelineProgress.style.width = `${Math.round(progress * 100)}%`;
      }

      let currentId = '';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 160;
        if (scrollY >= top) currentId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     5. Intersection Reveal & Metric Counters
     ------------------------------------------------------------------------ */
  function initRevealsAndCounters() {
    const reveals = document.querySelectorAll('.reveal');
    const counters = document.querySelectorAll('.counter');

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );

    reveals.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.target || 0);
          if (prefersReducedMotion) {
            el.textContent = target;
            obs.unobserve(el);
            return;
          }
          const duration = 1200;
          const start = performance.now();
          function tick(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = Math.round(target * eased);
            if (t < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => counterObserver.observe(c));
  }

  /* ------------------------------------------------------------------------
     6. Interactive Tech & AI Lab
     ------------------------------------------------------------------------ */
  function initTechLab() {
    const labInfo = document.getElementById('lab-info');
    const labPills = document.getElementById('lab-pills');
    const tabs = document.querySelectorAll('.lab-tab');

    const labData = {
      frontend: {
        title: 'Frontend Architecture & Motion Graphics',
        desc: 'Responsive, accessible, 60fps user interfaces crafted with semantic HTML, modern CSS design systems, React/Next.js, and hardware-accelerated motion.',
        badge: 'Core Web Vitals 95+ Guaranteed',
        items: [
          { name: 'React & Next.js', detail: 'SSR, App Router & Edge rendering' },
          { name: 'TypeScript & Modern JS', detail: 'Type-safe, modular architecture' },
          { name: 'CSS Grid / Motion UI', detail: 'Fluid layouts, SVG & Canvas FX' },
          { name: 'Tailwind & Design Systems', detail: 'Consistent, scalable UI tokens' },
        ],
      },
      backend: {
        title: 'Scalable APIs & Database Engineering',
        desc: 'Resilient backend services engineered for high concurrency, clean validation, efficient relational indexing, and seamless third-party integrations.',
        badge: 'Typed Contracts & Low-Latency Queries',
        items: [
          { name: 'Node.js & Express / Nest', detail: 'Event-driven microservices & APIs' },
          { name: 'Python & FastAPI', detail: 'High-speed async & AI endpoints' },
          { name: 'PostgreSQL & Prisma', detail: 'ACID transactions & schema safety' },
          { name: 'Redis & WebSockets', detail: 'Caching, queues & real-time state' },
        ],
      },
      ai: {
        title: 'AI Automation & Intelligent Agents',
        desc: 'Production AI workflows that connect LLMs to your real business data—automating lead qualification, support triage, and document intelligence.',
        badge: 'Human-in-the-Loop & Guardrailed',
        items: [
          { name: 'LLM & Tool-Calling Agents', detail: 'OpenAI, Gemini & Anthropic APIs' },
          { name: 'RAG & Vector Search', detail: 'Pinecone, pgvector & grounded Q&A' },
          { name: 'Workflow Orchestration', detail: 'n8n, Make & custom webhooks' },
          { name: 'AI Business Concierges', detail: '24/7 smart booking & CRM sync' },
        ],
      },
      security: {
        title: 'Business Website Security & Cloud Ops',
        desc: 'Every website and app ships with defense-in-depth: input sanitization, strict HTTP security headers, encrypted auth, and automated CI/CD.',
        badge: 'OWASP Top-10 Hardened',
        items: [
          { name: 'Zero-Trust Auth & RBAC', detail: 'JWT, OAuth2, MFA & session safety' },
          { name: 'CSP, HSTS & Rate Limits', detail: 'XSS, CSRF & brute-force defense' },
          { name: 'Docker & Cloud Hosting', detail: 'AWS, Vercel, Cloudflare & Nginx' },
          { name: 'Automated Audits & Backups', detail: 'Monitoring, logs & SSL automation' },
        ],
      },
    };

    function renderLayer(key) {
      const data = labData[key];
      if (!data || !labInfo || !labPills) return;

      labInfo.innerHTML = `
        <h3>${data.title}</h3>
        <p>${data.desc}</p>
        <span class="lab-highlight">${data.badge}</span>
      `;

      labPills.innerHTML = data.items
        .map(
          (item, i) => `
          <div class="stack-pill" style="animation-delay: ${i * 60}ms">
            <strong>${item.name}</strong>
            <span>${item.detail}</span>
          </div>
        `
        )
        .join('');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        renderLayer(tab.dataset.layer);
      });
    });

    renderLayer('frontend');
  }

  /* ------------------------------------------------------------------------
     7. Project Filters & Case Study Modal
     ------------------------------------------------------------------------ */
  function initProjectsAndModal() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    const modal = document.getElementById('project-modal');
    const modalContent = document.getElementById('modal-content');
    const modalClose = document.getElementById('modal-close');

    const projectDetails = {
      nexusflow: {
        category: 'AI Automation & Full Stack',
        title: 'NexusFlow AI Orchestrator',
        summary: 'Designed and engineered a multi-agent workflow automation platform that connects inbound email, CRM webhooks, and internal SOP knowledge bases into an autonomous triage pipeline.',
        stack: 'Next.js, TypeScript, Python FastAPI, pgvector, OpenAI/Gemini APIs',
        security: 'Scoped API tokens, PII redaction layer, and role-based approval gates',
        outcome: '68% reduction in manual ticket triage time across client operations',
      },
      aegisvault: {
        category: 'Secure Business Platform',
        title: 'AegisVault Client Portal',
        summary: 'Built a zero-trust client onboarding and encrypted document portal for an advisory firm, replacing insecure email attachments with audited, time-limited vault links.',
        stack: 'React, Node.js, PostgreSQL, AWS S3 (SSE-KMS), Tailwind CSS',
        security: 'Strict CSP, HTTPOnly cookies, TOTP MFA, rate-limiting & audit trails',
        outcome: 'A+ security header grade and zero-incident compliance audit',
      },
      omnicommerce: {
        category: 'Full Stack SaaS Engine',
        title: 'PulseScale Analytics & Commerce',
        summary: 'Architected a multi-tenant commerce and inventory dashboard with live stock sync, Stripe subscription webhooks, and sub-100ms Redis-cached reporting endpoints.',
        stack: 'React, Node.js, PostgreSQL, Redis, Stripe Webhooks, Docker',
        security: 'Webhook signature verification, idempotency keys & tenant isolation',
        outcome: '3.4x faster checkout flow and 99.98% uptime under peak traffic',
      },
      vanguard: {
        category: 'Secure Business Website + AI',
        title: 'Vanguard Advisory Platform',
        summary: 'Crafted an ultra-modern animated corporate website featuring custom SVG motion graphics, an AI-powered project discovery assistant, and hardened lead intake.',
        stack: 'HTML5, Modern CSS, Vanilla JS Motion, Serverless AI Edge Functions',
        security: 'Turnstile-ready validation, sanitized inputs, HSTS & zero third-party bloat',
        outcome: '+142% increase in qualified inbound consultation requests',
      },
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;

        cards.forEach((card) => {
          const cats = (card.dataset.category || '').split(' ');
          const match = filter === 'all' || cats.includes(filter);
          card.classList.toggle('hidden', !match);
        });
      });
    });

    function openModal(key) {
      const data = projectDetails[key];
      if (!data || !modal || !modalContent) return;

      modalContent.innerHTML = `
        <div class="modal-body">
          <span class="eyebrow">${data.category}</span>
          <h3 id="modal-title">${data.title}</h3>
          <p>${data.summary}</p>
          <div class="modal-specs">
            <div class="modal-spec">
              <small>TECH ARCHITECTURE</small>
              <strong>${data.stack}</strong>
            </div>
            <div class="modal-spec">
              <small>SECURITY POSTURE</small>
              <strong>${data.security}</strong>
            </div>
          </div>
          <div class="info-pill" style="margin-bottom: 1.25rem;">
            <span class="pill-label mono">MEASURED IMPACT</span>
            <strong class="c-emerald">${data.outcome}</strong>
          </div>
          <a href="#contact" class="btn btn-primary btn-full" id="modal-cta">Build Something Similar →</a>
        </div>
      `;

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      const modalCta = document.getElementById('modal-cta');
      if (modalCta) {
        modalCta.addEventListener('click', closeModal);
      }
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.open-project').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.project));
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     8. Mobile Drawer, Clipboard Copy & Contact Form
     ------------------------------------------------------------------------ */
  function initNavigationAndForm() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function setDrawer(open) {
      if (!toggle || !drawer) return;
      toggle.classList.toggle('open', open);
      drawer.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (toggle) {
      toggle.addEventListener('click', () => setDrawer(!drawer.classList.contains('open')));
    }
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });

    // Scope Pills
    const scopeInput = document.getElementById('project-scope');
    document.querySelectorAll('.scope-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.scope-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        if (scopeInput) scopeInput.value = pill.dataset.scope;
      });
    });

    // Copy Email
    const copyBtn = document.getElementById('copy-email-btn');
    const emailText = document.getElementById('email-text');
    const copyStatus = document.getElementById('copy-status');
    function copyEmail() {
      if (!emailText || !copyStatus) return;
      navigator.clipboard?.writeText(emailText.textContent.trim()).then(() => {
        copyStatus.textContent = 'Copied ✓';
        setTimeout(() => { copyStatus.textContent = 'Copy'; }, 2000);
      }).catch(() => {
        copyStatus.textContent = 'Select & Copy';
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener('click', copyEmail);
      copyBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          copyEmail();
        }
      });
    }

    // Contact Form Validation
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (form && feedback) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('client-name')?.value.trim() || '';
        const email = document.getElementById('client-email')?.value.trim() || '';
        const brief = document.getElementById('project-brief')?.value.trim() || '';
        const scope = scopeInput?.value || 'Project';

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (name.length < 2 || !emailOk || brief.length < 10) {
          feedback.className = 'form-feedback error';
          feedback.textContent = 'Please provide your name, a valid email, and a brief description (10+ characters).';
          return;
        }

        feedback.className = 'form-feedback success';
        feedback.textContent = `Thanks, ${name}! Your "${scope}" brief is validated. Connect a form endpoint (e.g. Formspree or your backend API) to receive submissions directly.`;
        form.reset();
      });
    }

    // Footer Year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initNeuralCanvas();
    initKineticHero();
    initInteractiveSurfaces();
    initScrollDynamics();
    initRevealsAndCounters();
    initTechLab();
    initProjectsAndModal();
    initNavigationAndForm();
  });
})();
