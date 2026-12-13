document.addEventListener('DOMContentLoaded', () => {
  const pages = [...document.querySelectorAll('.playbook-page')];
  const navButtons = [...document.querySelectorAll('.dot-btn[data-goto]')];
  const counter = document.getElementById('page-counter');
  const allButton = document.getElementById('toggle-all-btn');
  const names = ['Home','About Me','Learn More','Learned From Others','Industry','Beyond the Classroom','How I Developed','Where Next?'];
  let current = 0;
  let showingAll = false;

  function showPage(index, shouldScroll = true) {
    const next = Math.max(0, Math.min(7, Number(index)));
    showingAll = false;
    pages.forEach((page, i) => {
      page.classList.remove('view-all');
      page.classList.toggle('active', i === next);
      page.setAttribute('aria-hidden', i === next ? 'false' : 'true');
    });
    navButtons.forEach(button => {
      const active = Number(button.dataset.goto) === next;
      button.classList.toggle('active', active);
      if (active) button.setAttribute('aria-current','page');
      else button.removeAttribute('aria-current');
    });
    current = next;
    if (counter) counter.textContent = `PAGE ${String(next).padStart(2,'0')} / 07`;
    if (allButton) allButton.textContent = 'View All / Print PDF';
    if (shouldScroll) window.scrollTo({top:0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }

  function viewAll() {
    showingAll = !showingAll;
    pages.forEach((page, i) => {
      page.classList.toggle('active', false);
      page.classList.toggle('view-all', showingAll);
      page.setAttribute('aria-hidden', showingAll ? 'false' : (i === current ? 'false' : 'true'));
    });
    if (!showingAll) showPage(current, false);
    else {
      if (allButton) allButton.textContent = 'Return to Pages';
      window.scrollTo({top:0,behavior:'smooth'});
    }
  }

  navButtons.forEach(button => button.addEventListener('click', () => showPage(button.dataset.goto)));
  document.querySelectorAll('[data-goto]:not(.dot-btn)').forEach(button => {
    button.addEventListener('click', () => showPage(button.dataset.goto));
  });
  if (allButton) allButton.addEventListener('click', () => {
    if (showingAll) viewAll();
    else { viewAll(); }
  });

  // Keyboard-accessible tactical pitch navigation.
  document.querySelectorAll('.pitch-node[data-goto]').forEach(node => {
    const open = () => showPage(node.dataset.goto);
    node.addEventListener('click', open);
    node.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
    });
    const readout = document.getElementById('pitch-hover-readout');
    if (readout && node.dataset.desc) {
      const original = readout.innerHTML;
      node.addEventListener('mouseenter', () => { readout.textContent = node.dataset.desc; });
      node.addEventListener('mouseleave', () => { readout.innerHTML = original; });
      node.addEventListener('focus', () => { readout.textContent = node.dataset.desc; });
      node.addEventListener('blur', () => { readout.innerHTML = original; });
    }
  });

 
  // Page-to-page previous/next controls.
  pages.forEach((page, index) => {
    const footers = page.querySelectorAll('.kick-footer');

    footers.forEach(footer => {
      const previous = Math.max(0, index - 1);
      const next = Math.min(pages.length - 1, index + 1);

      footer.innerHTML = `
        <button type="button" class="pager prev" ${index === 0 ? 'disabled' : ''}>
          <small>← Previous</small>
          <b>${index === 0 ? 'Home' : names[previous]}</b>
        </button>
        <button type="button" class="pager next" ${index === pages.length - 1 ? 'disabled' : ''}>
          <small>Next →</small>
          <b>${index === pages.length - 1 ? 'End' : names[next]}</b>
        </button>
      `;

      footer.querySelector('.prev').addEventListener('click', () => {
        if (index > 0) showPage(previous);
      });

      footer.querySelector('.next').addEventListener('click', () => {
        if (index < pages.length - 1) showPage(next);
      });
    });
  });


  // Interactive football-role analogy.
  const roleCopy = {
    playmaker: '<strong>Playmaker Vision → System Architecture:</strong> Just like scanning the pitch before receiving the ball, I map out how components connect, linking frontend apps, APIs, and AWS infrastructure cleanly before writing code.',
    engine: '<strong>Box-to-Box Work Rate → CI/CD:</strong> I keep work moving through each stage, from writing code and running automated checks to deploying and monitoring the result.',
    anchor: '<strong>Anchor Reliability → Testing:</strong> I focus on the foundations: dependable code, clear error handling, health checks and safe rollbacks.',
    comms: '<strong>Team Communication → Collaboration:</strong> I use clear updates, useful pull requests and regular check-ins so teammates understand what is changing and why.'
  };
  const readout = document.getElementById('tactical-readout');
  document.querySelectorAll('.pitch-btn[data-role]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.pitch-btn').forEach(item => item.classList.toggle('active', item === button));
      if (readout) readout.innerHTML = roleCopy[button.dataset.role] || roleCopy.playmaker;
    });
  });

  // View all is also a convenient print entry point (Ctrl/Cmd+P remains available).
  showPage(0, false);
});
