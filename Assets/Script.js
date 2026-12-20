/* Moses Panganiban — Portfolio interactions (updated Dec 2026) */
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const IMG = "Assets/Images/";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- project data (used by the modal) ---------------- */
  const PROJECTS = {
    foundit: {
      title: "FoundIt: Campus Lost-and-Found App",
      sub: "Android app · Kotlin · Jetpack Compose · Supabase · 2026",
      desc: `<p>FoundIt is an Android app for reporting lost and found items on campus. It replaces scattered group-chat posts with one place to post, search, and claim belongings. Students who return found items earn reward points each term, and the top finder receives a reward ticket redeemable at the Student Admin office.</p>
        <h4>Key features</h4>
        <ul>
          <li>Email and password accounts with mandatory Google Authenticator (TOTP) two-factor authentication</li>
          <li>Post LOST or FOUND reports with photo, category, location, and contact details</li>
          <li>Search and filter by status and category, with color-coded status badges</li>
          <li>Ownership claims ("This is mine, claim it") with an identifying detail only the owner would know</li>
          <li>Live alerts through Supabase Realtime: in-app popup, unread badge, and system notification</li>
          <li>Points and term leaderboard, plus a staff-only reward ticket redemption flow</li>
        </ul>
        <h4>Architecture &amp; security</h4>
        <ul>
          <li>Single-activity MVVM app talking directly to Supabase (Auth, PostgREST, Storage, Realtime)</li>
          <li>Business rules such as reward points enforced in the database with constraints, triggers, RLS policies, and SQL functions</li>
          <li>Encrypted session storage, input validators, safe error mapping, and a screenshot-blocked 2FA setup screen</li>
        </ul>`,
      tags: ["Kotlin","Jetpack Compose","Material 3","Supabase","PostgreSQL","Realtime"],
      gallery: ["foundit-cover.jpg","foundit-login.jpg","foundit-post.jpg","foundit-claim.jpg","foundit-ticket.jpg"],
      links: [{label:"Download APK", href:"Assets/Files/FoundIt.apk", primary:true, download:true}]
    },
    ggs: {
      title: "GGS: Global Game Sportlist",
      sub: "Web app · PHP · MySQL · Web Development 1 final project · 2026",
      desc: `<p>A web-based sports session tracker and community leaderboard. Players log casual games (basketball, badminton, volleyball and more) with score, opponent, outcome, date, and location. GGS turns those logs into personal statistics and public rankings.</p>
        <h4>Key features</h4>
        <ul>
          <li>Registration and login with hashed passwords (<code>password_hash</code> / <code>password_verify</code>)</li>
          <li>Personal dashboard to log, edit, filter, and delete sessions</li>
          <li>Public leaderboard ranked by total wins, win rate, or total sessions</li>
          <li>Per-sport pages and player profiles with stats and match history</li>
          <li>Guest opponents supported, and leaderboards viewable without an account</li>
        </ul>
        <h4>Challenges solved</h4>
        <ul>
          <li>Used a LEFT JOIN on <code>session_players</code> to show the opponent's name in one query, with no extra query per row</li>
          <li>Built one shared navigation function that adapts to login state, keeping every page consistent</li>
        </ul>
        <p class="muted">Team: Moses Panganiban, James Marero, James Walker</p>`,
      tags: ["PHP","MySQL","XAMPP","HTML","CSS"],
      gallery: ["ggs-leaderboard.jpg","ggs-dashboard.jpg","ggs-sport.jpg","ggs-profile.jpg","ggs-register.jpg"],
      links: []
    },
    acct: {
      title: "AccuBalance: Accounting Management System",
      sub: "Web app · JavaScript · Supabase · Accounting in IT finals pitch · 2026",
      desc: `<p>AccuBalance is a web-based accounting system I built and pitched for our Accounting in IT finals. It covers the full accounting cycle: users record business transactions as journal entries, and the system automatically produces the trial balance and financial statements. Its tagline is "Accuracy in every account. Balance in every transaction."</p>
        <h4>Key features</h4>
        <ul>
          <li>Secure sign up and login, with each user's books stored privately in Supabase</li>
          <li>Dashboard with cash balance, revenue, expenses, net income, a revenue vs. expenses chart, and trial balance status</li>
          <li>Chart of Accounts with account types, normal balances, contra accounts, and cash-flow categories</li>
          <li>Journal entries with any number of lines, enforced debit = credit checks, and duplicate detection</li>
          <li>Adjusting entries for accruals, deferrals, and depreciation</li>
          <li>Automatic trial balance (unadjusted, adjustments, adjusted) with a balanced / unbalanced indicator</li>
          <li>Statement of Income, Owner's Equity, Financial Position, and Cash Flows, generated in standard format</li>
          <li>Reporting-period filter and a responsive layout with a collapsible sidebar</li>
        </ul>
        <p class="muted small">Screenshots show the system with sample data.</p>`,
      tags: ["JavaScript","HTML","CSS","Supabase","PostgreSQL","Accounting"],
      gallery: ["acct-dashboard.jpg","acct-login.jpg","acct-journal.jpg","acct-trial.jpg","acct-income.jpg","acct-position.jpg"],
      links: [{label:"Open live demo", href:"https://selobanvill.github.io/ACCOUNTING_SYSTEM/", primary:true},
              {label:"View on GitHub", href:"https://github.com/selobanvill/ACCOUNTING_SYSTEM"}]
    },
    glitchwayve: {
      title: "GlitchWayve: CIIT Student Dashboard",
      sub: "Web app prototype · HTML, CSS, JavaScript · Supabase · Human-Computer Interaction (CS214) · 2026",
      desc: `<p>GlitchWayve is a student dashboard prototype that helps CIIT students find any service across the Interweave and Glitch Tower buildings: where it is, when it's open, what to bring, and what happens after they submit. We built it as a team for our Human-Computer Interaction class, with usability and accessibility as the main focus.</p>
        <h4>Key features</h4>
        <ul>
          <li>Service &amp; Facility Finder covering 66 services, with search, category filters, and location, hours, and requirements on every card</li>
          <li>Requests, appointments, room bookings, equipment borrowing, and project submissions, each with step-by-step status tracking</li>
          <li><b>Ask GlitchWayve</b>, a FAQ chatbot that answers from a hand-written FAQ plus live service and office data, with no AI keys or server needed</li>
          <li>CIITzen Care Hub daily health and mood check-in that points students to the clinic, guidance office, or crisis hotlines</li>
          <li>Canteen menus and shuttle schedules in Philippine time, floor directory, and a professors and offices directory</li>
          <li>Built-in web version of <b>FoundIt</b>, sharing the same posts and 2FA login as the Android app</li>
          <li>Guided tutorial, user manual, text-size and high-contrast settings, offline banner, and an admin panel for staff</li>
        </ul>
        <h4>Security</h4>
        <ul><li>Every database call goes through Supabase Row Level Security, and the browser only holds the publishable key</li></ul>
        <h4>Try the live demo</h4>
        <p>This is a class prototype, so please sign in with one of these demo accounts instead of a real CIIT account:</p>
        <div class="demo-accounts">
          <div><span class="demo-role">Student</span><span><small>Email</small><code>student.test@ciit.edu.ph</code></span><span><small>Password</small><code>student123</code></span></div>
          <div><span class="demo-role">Staff / Admin</span><span><small>Email</small><code>staff.test@ciit.edu.ph</code></span><span><small>Password</small><code>admin123</code></span></div>
        </div>
        <p class="muted small">Team project. Screenshots show the prototype with sample data.</p>`,
      tags: ["JavaScript","HTML","CSS","Supabase","HCI","Accessibility"],
      gallery: ["gw-finder.jpg","gw-login.jpg","gw-chatbot.jpg","gw-carehub.jpg","gw-pulse.jpg","gw-directory.jpg"],
      links: [{label:"Open live demo", href:"https://zeirin.github.io/HCI-gawanijennard/", primary:true},
              {label:"View on GitHub", href:"https://github.com/zeirin/HCI-gawanijennard"}]
    },
    sems: {
      title: "Student Enrollment Management System",
      sub: "Desktop app · Java Swing · Supabase · OOP midterm project · 2026",
      desc: `<p>A desktop application that helps a school's registrar and academic departments manage students, subjects, enrollments, and grades in one cloud-hosted database, replacing paper files and scattered spreadsheets.</p>
        <h4>Modules</h4>
        <ul>
          <li>Sign up and login through Supabase Auth, with the user's email and role shown at login</li>
          <li>Live dashboard of students, subjects, enrollments, and pending grades</li>
          <li>Students, Subjects, and Enrollments management with search and duplicate prevention</li>
          <li>Grades module that converts scores to equivalents (1.00 to 5.00), marks Passed or Failed, and computes GWA</li>
          <li>Student reports generated from stored records</li>
        </ul>
        <h4>Technical highlights</h4>
        <ul>
          <li>Supabase (PostgreSQL + REST) with JSON handled through Gson</li>
          <li>Background loading with SwingWorker keeps the interface responsive</li>
          <li>Validation for required fields, IDs, dates, and grade ranges</li>
        </ul>
        <p class="muted">Team EMPIW: Jeremiah James Marero, Moses Anghelo Panganiban, James Andrew Walker</p>`,
      tags: ["Java","Swing","NetBeans","Supabase","Gson","OOP"],
      gallery: ["sems-dashboard.jpg","sems-login.jpg","sems-enrollments.jpg","sems-grades.jpg","sems-reports.jpg"],
      links: [{label:"View on GitHub", href:"https://github.com/NotJmi/StudentManagementApp", primary:true}]
    },
    movie: {
      title: "Movie Collection & Rental System",
      sub: "Console app · C++ · Data Structures & Algorithms finals · 2026",
      desc: `<p>A menu-driven C++ program for managing a movie collection and its rentals, built to apply core data-structure concepts in a practical system.</p>
        <h4>Features</h4>
        <ul>
          <li>Add, view, update, and delete movies (ID, title, genre, age rating, price)</li>
          <li>Sort movies alphabetically and search by title</li>
          <li>Rent and return movies with renter name, rental date, and return date</li>
          <li>Rental queue view of all currently rented titles</li>
          <li>Movie tree display that arranges titles as a binary tree using array indexing (2i+1, 2i+2)</li>
        </ul>
        <p class="muted">Group 5: Ceprick Toledo, Precious Fermin, Sei Ichiko, Andre Titel, Moses Panganiban</p>`,
      tags: ["C++","Arrays & Structs","Sorting","Searching","Binary Tree"],
      gallery: ["movie-menu.jpg","movie-list.jpg","movie-search.jpg","movie-tree.jpg"],
      links: []
    },
    heroes: {
      title: "Tracking My Heroes",
      sub: "Hackathon project · Team Bit-Log · CIIT Hackathon Jam 2026",
      desc: `<p>Built during the 48-hour CIIT Hackathon Jam (January 30 to February 1, 2026) under the theme "Mask." Tracking My Heroes is a gamified ranking platform that motivates students by rewarding academic participation and performance.</p>
        <ul>
          <li>Students earn <b>Mask Fragments</b> from quizzes and academic activities and convert them into <b>Masks</b>, the platform's reward currency</li>
          <li>Students are ranked into themed tiers: HERO, SIDEKICK, VIGILANTE, and UPRISING</li>
          <li>Progress stays private at first and is revealed only as milestones are reached, turning hidden effort into visible recognition</li>
        </ul>
        <p class="muted">Team Bit-Log: Justin Jennard Jose, Joaquin Paul Juanico, Jeremiah James Marero, Moses Anghelo Panganiban, James Andrew Walker</p>`,
      tags: ["Hackathon","Gamification","Team project"],
      gallery: ["hackathon-cert.jpg"],
      links: []
    },
    travel: {
      title: "Travel Expense Calculator",
      sub: "Console app · Java · Computer Programming 1 finals",
      desc: `<p>A Java program that helps users plan a trip within budget. Users enter a budget and costs for transportation, food, lodging, and miscellaneous expenses. The program totals everything and reports whether they are under, exactly on, or over budget.</p>
        <ul><li>Edit any expense after the summary is shown</li><li>Start a new calculation session or exit from the menu</li><li>Clear expense summary with remaining budget</li></ul>`,
      tags: ["Java","Console","Group project"],
      gallery: ["travel-1.jpg","travel-2.jpg"],
      links: []
    },
    cppbank: {
      title: "Banking System Simulation",
      sub: "Console app · C++ · Computer Programming 1 midterms",
      desc: `<p>A PIN-protected banking simulation written in C++. Users can check their balance, deposit, and withdraw money. The program locks the user out after too many incorrect PIN attempts.</p>`,
      tags: ["C++","Console"],
      gallery: ["cpp-bank-1.jpg","cpp-bank-2.jpg"],
      links: []
    },
    trivia: {
      title: "Educational Trivia Game",
      sub: "Game · GDevelop · Grade 12 capstone (Best in Capstone Award)",
      desc: `<p>My Grade 12 capstone project, built in GDevelop. The game has levels for Grades 4 to 12 with progressive difficulty and score tracking across general subjects like Math, Filipino, Science, and English.</p>`,
      tags: ["GDevelop","Game design","Capstone"],
      gallery: ["pixelgame.png"],
      links: []
    },
    carnival: {
      title: "Physics Carnival",
      sub: "Prototype · Senior High STEM project",
      desc: `<p>One of my biggest projects in senior high school. Our team built a working miniature carnival with small motors and building blocks to demonstrate the physics behind each ride.</p>`,
      tags: ["Prototype","Physics","Team project"],
      gallery: ["p6.png"],
      links: []
    },
    schoolbank: {
      title: "School Banking System",
      sub: "System · Grade 11 final project",
      desc: `<p>A private banking system for our school that links each student's ID number to their own account and personal password.</p>`,
      tags: ["System design","Grade 11"],
      gallery: ["banking.png"],
      links: []
    },
    arduino: {
      title: "Arduino Projects",
      sub: "Hardware · Arduino Uno · Sensors",
      desc: `<h4>Library noise-detecting alarm</h4><p>An Arduino Uno system that detects noise and activates a motor that rings a bell, reminding people nearby to keep quiet.</p>
        <h4>Moisture indicator</h4><p>An Arduino Uno with a moisture sensor that lights specific colored LEDs to show whether a surface is dry, wet, or very wet.</p>`,
      tags: ["Arduino","C/C++","Sensors","Electronics"],
      gallery: ["arduino-noise-1.jpg","arduino-noise-2.jpg","arduino-moisture.jpg"],
      links: []
    },
    modelling: {
      title: "3D Modelling",
      sub: "3D design · Blender · 3D Modelling subject",
      desc: `<p>Basic structures, objects, environments, and figures I created for tasks in our 3D Modelling subject, including a furnished room scene, a robot figure, a mask, and stylized characters.</p>`,
      tags: ["Blender","3D modelling"],
      gallery: ["3d-room.jpg","3d-robot.jpg","3d-mask.jpg","3d-gnome.jpg","3d-bird.jpg"],
      links: []
    }
  };

  /* ---------------- basics ---------------- */
  const yearEl = $("#year"); if (yearEl) yearEl.textContent = new Date().getFullYear();

  // scroll progress + nav shadow
  const bar = document.createElement("div"); bar.className = "progress"; document.body.prepend(bar);
  const nav = $(".nav-wrap");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
    nav?.classList.toggle("scrolled", scrollY > 10);
  };
  addEventListener("scroll", onScroll, {passive:true}); onScroll();

  // mobile menu
  $("#hamburger")?.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    $("#hamburger").setAttribute("aria-expanded", open);
  });

  /* ---------------- reveal on scroll ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, {threshold: 0.12, rootMargin: "0px 0px -40px 0px"});
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------------- counters & skill bars ---------------- */
  const once = (sel, cb) => {
    const els = $$(sel); if (!els.length) return;
    const o = new IntersectionObserver((en, ob) => en.forEach(e => { if (e.isIntersecting) { cb(e.target); ob.unobserve(e.target); } }), {threshold: .3});
    els.forEach(el => o.observe(el));
  };
  once(".stat-num", el => {
    const target = +el.dataset.target || 0, dur = reduce ? 0 : 1100, t0 = performance.now();
    const tick = now => {
      const p = dur ? Math.min(1, (now - t0) / dur) : 1;
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  once(".skill-bar", b => { b.firstElementChild.style.width = (+b.dataset.percent || 0) + "%"; });

  /* ---------------- lightbox ---------------- */
  const lb = document.createElement("div"); lb.className = "lightbox"; lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  const openLightbox = src => { lb.querySelector("img").src = src; lb.classList.add("show"); };
  lb.addEventListener("click", () => lb.classList.remove("show"));
  $$("[data-zoom]").forEach(img => img.addEventListener("click", () => openLightbox(img.currentSrc || img.src)));

  /* ---------------- project modal ---------------- */
  const modal = $("#modal");
  const closeModal = () => { modal?.classList.remove("show"); modal?.setAttribute("aria-hidden","true"); document.body.style.overflow = ""; };
  const openProject = id => {
    const p = PROJECTS[id]; if (!p || !modal) return;
    $("#modal-title").textContent = p.title;
    $("#modal-sub").textContent = p.sub;
    $("#modal-desc").innerHTML = p.desc;
    $("#modal-tags").innerHTML = p.tags.map(t => `<span class="chip">${t}</span>`).join("");
    const g = $("#modal-gallery");
    g.innerHTML = p.gallery.map(f => `<img src="${IMG}${f}" alt="${p.title} screenshot" loading="lazy">`).join("");
    g.querySelectorAll("img").forEach(i => i.addEventListener("click", () => openLightbox(i.src)));
    $("#modal-actions").innerHTML = p.links.map(l =>
      `<a class="btn ${l.primary ? "btn-primary" : "btn-ghost"}" href="${l.href}" ${l.download ? "download" : 'target="_blank" rel="noopener"'}>${l.label}</a>`).join("");
    modal.classList.add("show"); modal.setAttribute("aria-hidden","false");
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  };
  $$("[data-project]").forEach(card => {
    card.addEventListener("click", e => { if (e.target.closest("a")) return; openProject(card.dataset.project); });
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(card.dataset.project); } });
  });
  $("#modal-close")?.addEventListener("click", closeModal);
  modal?.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  addEventListener("keydown", e => { if (e.key === "Escape") { lb.classList.contains("show") ? lb.classList.remove("show") : closeModal(); } });
  if (location.hash.startsWith("#p-")) openProject(location.hash.slice(3));

  /* ---------------- project filters ---------------- */
  $$(".filter").forEach(btn => btn.addEventListener("click", () => {
    $$(".filter").forEach(b => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    $$(".work-grid .project-card").forEach(c => {
      const show = f === "all" || c.dataset.cat.split(" ").includes(f);
      c.classList.toggle("hide", !show);
      if (show && !reduce) { c.style.animation = "none"; c.offsetHeight; c.style.animation = "fadeUp .45s var(--sharp) both"; }
    });
  }));

  /* ---------------- copy email ---------------- */
  $$("[data-copy]").forEach(el => el.addEventListener("click", e => {
    if (!navigator.clipboard) return;
    e.preventDefault();
    navigator.clipboard.writeText(el.dataset.copy).then(() => {
      let t = $(".copy-toast");
      if (!t) { t = document.createElement("div"); t.className = "copy-toast"; document.body.appendChild(t); }
      t.textContent = "Email copied to clipboard";
      t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 1800);
    });
  }));

  /* ---------------- soft page transitions ---------------- */
  $$("a[href]").forEach(a => {
    const href = a.getAttribute("href");
    if (!/^[A-Za-z]+\.html(#.*)?$/.test(href) || a.target === "_blank") return;
    a.addEventListener("click", ev => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || reduce) return;
      ev.preventDefault();
      $("#page")?.classList.add("fade-out");
      setTimeout(() => location.href = href, 220);
    });
  });
  // restore page if user returns with the back button
  addEventListener("pageshow", () => $("#page")?.classList.remove("fade-out"));
})();
