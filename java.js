document.addEventListener("DOMContentLoaded", function () {
  /* ---------- Page loader ---------- */
  window.addEventListener("load", function () {
    setTimeout(function () {
      document.getElementById("page-loader").classList.add("hide");
    }, 350);
  });
  setTimeout(function () {
    document.getElementById("page-loader").classList.add("hide");
  }, 1600);

  /* ---------- Theme toggle (in-memory, no localStorage) ---------- */
  var root = document.documentElement;
  var themeIcon = document.getElementById("theme-icon");
  var moonPath = '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>';
  var sunPath = themeIcon.innerHTML;
  document
    .getElementById("theme-toggle")
    .addEventListener("click", function () {
      var isLight = root.getAttribute("data-theme") === "light";
      root.setAttribute("data-theme", isLight ? "dark" : "light");
      themeIcon.innerHTML = isLight ? sunPath : moonPath;
    });

  /* ---------- Mobile nav ---------- */
  var mobileToggle = document.getElementById("mobile-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  mobileToggle.addEventListener("click", function () {
    mobileNav.classList.toggle("open");
  });
  mobileNav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      mobileNav.classList.remove("open");
    });
  });

  /* ---------- Scroll progress + sticky shadow + back to top ---------- */
  var progress = document.getElementById("scroll-progress");
  var backToTop = document.getElementById("back-to-top");
  window.addEventListener(
    "scroll",
    function () {
      var h = document.documentElement;
      var scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      progress.style.width = scrolled + "%";
      backToTop.classList.toggle("show", h.scrollTop > 600);
    },
    { passive: true }
  );
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach(function (el) {
    io.observe(el);
  });

  /* ---------- Product tabs ---------- */
  var tabBtns = document.querySelectorAll(".tab-btn");
  var panels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      panels.forEach(function (p) {
        p.classList.remove("active");
      });
      btn.classList.add("active");
      document
        .querySelector('.tab-panel[data-panel="' + btn.dataset.tab + '"]')
        .classList.add("active");
    });
  });

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  var counterIO = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        counterIO.unobserve(e.target);
        var el = e.target;
        var target = parseFloat(el.dataset.count);
        var decimals = parseInt(el.dataset.decimal || "0", 10);
        var suffix = el.dataset.suffix || "";
        var duration = 1400,
          start = null;
        function step(ts) {
          if (!start) start = ts;
          var progressPct = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progressPct, 3);
          var val = target * eased;
          el.textContent =
            (decimals
              ? val.toFixed(decimals)
              : Math.floor(val).toLocaleString()) + suffix;
          if (progressPct < 1) requestAnimationFrame(step);
          else
            el.textContent =
              (decimals ? target.toFixed(decimals) : target.toLocaleString()) +
              suffix;
        }
        requestAnimationFrame(step);
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach(function (el) {
    counterIO.observe(el);
  });

  /* ---------- Pricing billing toggle ---------- */
  var billingSwitch = document.getElementById("billing-switch");
  var labelMonthly = document.getElementById("label-monthly");
  var labelYearly = document.getElementById("label-yearly");
  var yearly = false;
  billingSwitch.addEventListener("click", function () {
    yearly = !yearly;
    billingSwitch.classList.toggle("yearly", yearly);
    labelMonthly.classList.toggle("on", !yearly);
    labelYearly.classList.toggle("on", yearly);
    document.querySelectorAll(".price-amount .num").forEach(function (el) {
      var val = yearly ? el.dataset.yearly : el.dataset.monthly;
      el.textContent = "$" + val;
    });
    document.querySelectorAll(".billed-as").forEach(function (el) {
      el.textContent = yearly ? el.dataset.yearlyNote : el.dataset.monthlyNote;
    });
  });

  /* ---------- Comparison table collapse ---------- */
  document.querySelectorAll(".group-row").forEach(function (row) {
    row.addEventListener("click", function () {
      var group = row.dataset.group;
      var collapsed = row.classList.toggle("collapsed");
      document
        .querySelectorAll('.detail-row[data-group="' + group + '"]')
        .forEach(function (dr) {
          dr.classList.toggle("hidden", collapsed);
        });
    });
  });

  /* ---------- Testimonial carousel ---------- */
  var track = document.getElementById("carousel-track");
  var cards = track.children.length;
  var dotsWrap = document.getElementById("carousel-dots");
  var current = 0,
    autoTimer;
  for (var i = 0; i < cards; i++) {
    var d = document.createElement("button");
    if (i === 0) d.classList.add("active");
    d.addEventListener(
      "click",
      (function (idx) {
        return function () {
          goTo(idx);
          resetAuto();
        };
      })(i)
    );
    dotsWrap.appendChild(d);
  }
  function goTo(idx) {
    current = (idx + cards) % cards;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    dotsWrap.querySelectorAll("button").forEach(function (b, i) {
      b.classList.toggle("active", i === current);
    });
  }
  document
    .getElementById("carousel-prev")
    .addEventListener("click", function () {
      goTo(current - 1);
      resetAuto();
    });
  document
    .getElementById("carousel-next")
    .addEventListener("click", function () {
      goTo(current + 1);
      resetAuto();
    });
  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(function () {
      goTo(current + 1);
    }, 5500);
  }
  resetAuto();

  /* ---------- FAQ accordion + search ---------- */
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var q = item.querySelector(".faq-q");
    var a = item.querySelector(".faq-a");
    q.addEventListener("click", function () {
      var isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });
  var faqSearch = document.getElementById("faq-search-input");
  var faqItems = document.querySelectorAll(".faq-item");
  var noResults = document.querySelector(".faq-no-results");
  faqSearch.addEventListener("input", function () {
    var q = faqSearch.value.trim().toLowerCase();
    var anyVisible = false;
    faqItems.forEach(function (item) {
      var text = item.textContent.toLowerCase();
      var match = text.indexOf(q) !== -1;
      item.classList.toggle("hidden", !match);
      if (match) anyVisible = true;
    });
    noResults.style.display = anyVisible ? "none" : "block";
  });

  /* ---------- Contact form validation (frontend-only mock) ---------- */
  var form = document.getElementById("contact-form");
  var statusBox = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");
  function setError(fieldId, show) {
    document.getElementById(fieldId).classList.toggle("error", show);
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var company = document.getElementById("company").value.trim();
    var message = document.getElementById("message").value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    var valid = true;
    if (!name) {
      setError("field-name", true);
      valid = false;
    } else setError("field-name", false);
    if (!emailOk) {
      setError("field-email", true);
      valid = false;
    } else setError("field-email", false);
    if (!company) {
      setError("field-company", true);
      valid = false;
    } else setError("field-company", false);
    if (message.length < 10) {
      setError("field-message", true);
      valid = false;
    } else setError("field-message", false);

    if (!valid) {
      statusBox.className = "form-status error-box";
      statusBox.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg> Please fix the highlighted fields.';
      return;
    }
    submitBtn.textContent = "Sending…";
    submitBtn.disabled = true;
    statusBox.className = "form-status";
    setTimeout(function () {
      statusBox.className = "form-status success";
      statusBox.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Thanks, ' +
        name.split(" ")[0] +
        " — we'll reply within one business day.";
      submitBtn.textContent = "Send message";
      submitBtn.disabled = false;
      form.reset();
    }, 900);
  });

  /* ---------- Hero particle background (subtle, lightweight canvas) ---------- */
  var canvas = document.getElementById("particle-bg");
  var ctx = canvas.getContext("2d");
  var particles = [];
  function sizeCanvas() {
    var hero = document.getElementById("hero");
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }
  function initParticles() {
    particles = [];
    var count = Math.min(46, Math.floor(canvas.width / 28));
    for (var i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.6 + 0.6,
      });
    }
  }
  var prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  function drawParticles() {
    if (prefersReduced) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var accent = getComputedStyle(root).getPropertyValue("--accent-2").trim();
    particles.forEach(function (p) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
    for (var i = 0; i < particles.length; i++) {
      for (var j = i + 1; j < particles.length; j++) {
        var dx = particles[i].x - particles[j].x,
          dy = particles[i].y - particles[j].y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.strokeStyle = accent;
          ctx.globalAlpha = (1 - dist / 130) * 0.16;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 0.5;
    particles.forEach(function (p) {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    requestAnimationFrame(drawParticles);
  }
  sizeCanvas();
  initParticles();
  if (!prefersReduced) requestAnimationFrame(drawParticles);
  window.addEventListener("resize", function () {
    sizeCanvas();
    initParticles();
  });

  /* ---------- Sticky nav background on scroll ---------- */
  var navInner = document.querySelector("header .navinner");
  window.addEventListener(
    "scroll",
    function () {
      navInner.style.boxShadow =
        window.scrollY > 30 ? "0 10px 30px -18px rgba(0,0,0,0.5)" : "none";
    },
    { passive: true }
  );

  /* ---------- In-page blog post overlay ---------- */
  var overlay = document.getElementById("blog-overlay");
  var overlayBody = document.getElementById("blog-overlay-body");
  var savedScrollY = 0;

  function openPost(id) {
    var tpl = document.getElementById("template-post-" + id);
    if (!tpl) return;
    overlayBody.innerHTML = "";
    overlayBody.appendChild(tpl.content.cloneNode(true));
    savedScrollY = window.scrollY;
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("post-open");
    overlay.scrollTop = 0;
    history.pushState({ post: id }, "", "#post=" + id);
  }

  function closePost() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("post-open");
    if (location.hash.indexOf("post=") !== -1) {
      history.pushState({}, "", location.pathname + "#blog");
    }
    window.scrollTo(0, savedScrollY);
  }

  document.addEventListener("click", function (e) {
    var opener = e.target.closest("[data-post]");
    if (opener) {
      e.preventDefault();
      openPost(opener.dataset.post);
      return;
    }
    var closer = e.target.closest("[data-close-post]");
    if (closer) {
      e.preventDefault();
      closePost();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && overlay.classList.contains("open")) closePost();
  });

  window.addEventListener("popstate", function () {
    if (
      location.hash.indexOf("post=") === -1 &&
      overlay.classList.contains("open")
    )
      closePost();
  });

  (function () {
    var m = location.hash.match(/post=([a-z]+)/);
    if (m) openPost(m[1]);
  })();
});
