document.addEventListener("DOMContentLoaded", () => {
  const pages = Array.from(document.querySelectorAll(".playbook-page"));
  const dotButtons = Array.from(document.querySelectorAll(".dot-btn"));
  const pageCounter = document.getElementById("page-counter");
  const toggleAllBtn = document.getElementById("toggle-all-btn");
  const hoverReadout = document.getElementById("pitch-hover-readout");

  const pageTitles = [
    "Pitch Cover",
    "01 About Me",
    "02 Learn More",
    "03 Learned From Others",
    "04 Industry Engagement",
    "05 Beyond the Classroom",
    "06 How I Developed",
    "07 Where Next?"
  ];

  let currentPage = 0;

  function goToPage(index) {
    if (document.body.classList.contains("show-all-pages")) {
      document.body.classList.remove("show-all-pages");
      if (toggleAllBtn) toggleAllBtn.textContent = "View All / Print PDF";
    }

    currentPage = Math.max(0, Math.min(pages.length - 1, index));

    pages.forEach((page, i) => {
      page.classList.toggle("active", i === currentPage);
    });

    dotButtons.forEach((btn, i) => {
      btn.classList.toggle("active", i === currentPage);
    });

    if (pageCounter) {
      const padded = String(currentPage).padStart(2, "0");
      pageCounter.textContent = `PAGE ${padded} / 07`;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Global delegated click handler for all [data-goto] buttons and SVG pitch nodes
  document.addEventListener("click", (e) => {
    const gotoTarget = e.target.closest("[data-goto]");
    if (gotoTarget) {
      const target = parseInt(gotoTarget.getAttribute("data-goto"), 10);
      if (!Number.isNaN(target)) {
        goToPage(target);
      }
    }
  });

  // Pitch node hover preview on Cover Page
  document.querySelectorAll(".pitch-node").forEach((node) => {
    node.style.pointerEvents = "all";
    node.addEventListener("mouseenter", () => {
      const desc = node.getAttribute("data-desc");
      if (hoverReadout && desc) {
        hoverReadout.textContent = desc;
      }
    });
  });

  // Build interactive "Kick the Ball to Next Page" footers on Pages 01-07
  document.querySelectorAll(".kick-footer").forEach((footer) => {
    const nextIdx = parseInt(footer.getAttribute("data-next"), 10);
    const prevIdx = parseInt(footer.getAttribute("data-prev"), 10);
    const nextLabel = pageTitles[nextIdx] || "Next Page";
    const prevLabel = pageTitles[prevIdx] || "Previous Page";

    footer.innerHTML = `
      <button type="button" class="kick-nav-btn prev-btn">← ${prevLabel}</button>
      <div class="kick-lane" role="button" tabindex="0" aria-label="Kick ball to ${nextLabel}">
        <span class="kick-ball" aria-hidden="true">⚽</span>
        <span class="kick-prompt">Click ball to pass → ${nextLabel}</span>
        <span class="kick-goal" aria-hidden="true">🥅</span>
      </div>
    `;

    footer.querySelector(".prev-btn").addEventListener("click", () => {
      goToPage(prevIdx);
    });

    const lane = footer.querySelector(".kick-lane");
    const triggerKick = () => {
      if (lane.classList.contains("kicking")) return;
      lane.classList.add("kicking");
      setTimeout(() => {
        lane.classList.remove("kicking");
        goToPage(nextIdx);
      }, 480);
    };

    lane.addEventListener("click", triggerKick);
    lane.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerKick();
      }
    });
  });

  // Toggle "View All Pages / Print PDF" mode
  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      const showingAll = document.body.classList.toggle("show-all-pages");
      toggleAllBtn.textContent = showingAll ? "Back to Playbook Pages" : "View All / Print PDF";
      if (showingAll && pageCounter) {
        pageCounter.textContent = "ALL PAGES";
      } else {
        goToPage(currentPage);
      }
    });
  }

  // Interactive Playmaker Role Switcher inside Page 01
  const roleDescriptions = {
    playmaker:
      "<strong>Playmaker Vision → System Architecture:</strong> Just like scanning the pitch before receiving the ball, I map out how components connect, linking frontend apps, APIs, and AWS infrastructure cleanly before writing code.",
    engine:
      "<strong>Box-to-Box Engine → Automated CI/CD:</strong> Covering every blade of grass from build to production, I automate testing, Docker builds, health checks, and safe rollbacks using GitHub Actions and AWS.",
    anchor:
      "<strong>Defensive Anchor → Production Reliability:</strong> Protecting the backline means catching edge cases early, writing clean memory-safe C and Java code, and verifying services stay online under load.",
    comms:
      "<strong>Captain's Comms → Agile Teamwork:</strong> Keeping teammates organised on the pitch translates directly into clear pull requests, structured Git branches, and transparent sprint communication."
  };

  const readout = document.getElementById("tactical-readout");
  document.querySelectorAll(".pitch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pitch-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const role = btn.getAttribute("data-role");
      if (readout && roleDescriptions[role]) {
        readout.innerHTML = roleDescriptions[role];
      }
    });
  });
});