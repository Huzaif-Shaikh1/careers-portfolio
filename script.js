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

 
  // Retro "shot on goal" page transition.
  const scene = document.createElement('div');
  scene.className = 'wipe';
  scene.setAttribute('aria-hidden', 'true');
  scene.innerHTML = '<div class="net"></div><div class="ball"><svg viewBox="0 0 12 12" shape-rendering="crispEdges"><rect x="4" y="0" width="1.02" height="1.02" fill="#111"/><rect x="5" y="0" width="1.02" height="1.02" fill="#111"/><rect x="6" y="0" width="1.02" height="1.02" fill="#111"/><rect x="7" y="0" width="1.02" height="1.02" fill="#111"/><rect x="2" y="1" width="1.02" height="1.02" fill="#111"/><rect x="3" y="1" width="1.02" height="1.02" fill="#111"/><rect x="4" y="1" width="1.02" height="1.02" fill="#fff"/><rect x="5" y="1" width="1.02" height="1.02" fill="#fff"/><rect x="6" y="1" width="1.02" height="1.02" fill="#fff"/><rect x="7" y="1" width="1.02" height="1.02" fill="#fff"/><rect x="8" y="1" width="1.02" height="1.02" fill="#111"/><rect x="9" y="1" width="1.02" height="1.02" fill="#111"/><rect x="1" y="2" width="1.02" height="1.02" fill="#111"/><rect x="2" y="2" width="1.02" height="1.02" fill="#fff"/><rect x="3" y="2" width="1.02" height="1.02" fill="#fff"/><rect x="4" y="2" width="1.02" height="1.02" fill="#fff"/><rect x="5" y="2" width="1.02" height="1.02" fill="#111"/><rect x="6" y="2" width="1.02" height="1.02" fill="#111"/><rect x="7" y="2" width="1.02" height="1.02" fill="#fff"/><rect x="8" y="2" width="1.02" height="1.02" fill="#fff"/><rect x="9" y="2" width="1.02" height="1.02" fill="#fff"/><rect x="10" y="2" width="1.02" height="1.02" fill="#111"/><rect x="1" y="3" width="1.02" height="1.02" fill="#111"/><rect x="2" y="3" width="1.02" height="1.02" fill="#fff"/><rect x="3" y="3" width="1.02" height="1.02" fill="#fff"/><rect x="4" y="3" width="1.02" height="1.02" fill="#111"/><rect x="5" y="3" width="1.02" height="1.02" fill="#111"/><rect x="6" y="3" width="1.02" height="1.02" fill="#111"/><rect x="7" y="3" width="1.02" height="1.02" fill="#111"/><rect x="8" y="3" width="1.02" height="1.02" fill="#fff"/><rect x="9" y="3" width="1.02" height="1.02" fill="#fff"/><rect x="10" y="3" width="1.02" height="1.02" fill="#111"/><rect x="0" y="4" width="1.02" height="1.02" fill="#111"/><rect x="1" y="4" width="1.02" height="1.02" fill="#111"/><rect x="2" y="4" width="1.02" height="1.02" fill="#fff"/><rect x="3" y="4" width="1.02" height="1.02" fill="#fff"/><rect x="4" y="4" width="1.02" height="1.02" fill="#fff"/><rect x="5" y="4" width="1.02" height="1.02" fill="#111"/><rect x="6" y="4" width="1.02" height="1.02" fill="#111"/><rect x="7" y="4" width="1.02" height="1.02" fill="#fff"/><rect x="8" y="4" width="1.02" height="1.02" fill="#fff"/><rect x="9" y="4" width="1.02" height="1.02" fill="#fff"/><rect x="10" y="4" width="1.02" height="1.02" fill="#111"/><rect x="11" y="4" width="1.02" height="1.02" fill="#111"/><rect x="0" y="5" width="1.02" height="1.02" fill="#111"/><rect x="1" y="5" width="1.02" height="1.02" fill="#111"/><rect x="2" y="5" width="1.02" height="1.02" fill="#111"/><rect x="3" y="5" width="1.02" height="1.02" fill="#fff"/><rect x="4" y="5" width="1.02" height="1.02" fill="#fff"/><rect x="5" y="5" width="1.02" height="1.02" fill="#fff"/><rect x="6" y="5" width="1.02" height="1.02" fill="#fff"/><rect x="7" y="5" width="1.02" height="1.02" fill="#fff"/><rect x="8" y="5" width="1.02" height="1.02" fill="#fff"/><rect x="9" y="5" width="1.02" height="1.02" fill="#111"/><rect x="10" y="5" width="1.02" height="1.02" fill="#111"/><rect x="11" y="5" width="1.02" height="1.02" fill="#111"/><rect x="0" y="6" width="1.02" height="1.02" fill="#111"/><rect x="1" y="6" width="1.02" height="1.02" fill="#111"/><rect x="2" y="6" width="1.02" height="1.02" fill="#fff"/><rect x="3" y="6" width="1.02" height="1.02" fill="#fff"/><rect x="4" y="6" width="1.02" height="1.02" fill="#fff"/><rect x="5" y="6" width="1.02" height="1.02" fill="#fff"/><rect x="6" y="6" width="1.02" height="1.02" fill="#fff"/><rect x="7" y="6" width="1.02" height="1.02" fill="#fff"/><rect x="8" y="6" width="1.02" height="1.02" fill="#fff"/><rect x="9" y="6" width="1.02" height="1.02" fill="#fff"/><rect x="10" y="6" width="1.02" height="1.02" fill="#111"/><rect x="11" y="6" width="1.02" height="1.02" fill="#111"/><rect x="0" y="7" width="1.02" height="1.02" fill="#111"/><rect x="1" y="7" width="1.02" height="1.02" fill="#fff"/><rect x="2" y="7" width="1.02" height="1.02" fill="#fff"/><rect x="3" y="7" width="1.02" height="1.02" fill="#fff"/><rect x="4" y="7" width="1.02" height="1.02" fill="#111"/><rect x="5" y="7" width="1.02" height="1.02" fill="#fff"/><rect x="6" y="7" width="1.02" height="1.02" fill="#fff"/><rect x="7" y="7" width="1.02" height="1.02" fill="#111"/><rect x="8" y="7" width="1.02" height="1.02" fill="#fff"/><rect x="9" y="7" width="1.02" height="1.02" fill="#fff"/><rect x="10" y="7" width="1.02" height="1.02" fill="#fff"/><rect x="11" y="7" width="1.02" height="1.02" fill="#111"/><rect x="1" y="8" width="1.02" height="1.02" fill="#111"/><rect x="2" y="8" width="1.02" height="1.02" fill="#fff"/><rect x="3" y="8" width="1.02" height="1.02" fill="#111"/><rect x="4" y="8" width="1.02" height="1.02" fill="#111"/><rect x="5" y="8" width="1.02" height="1.02" fill="#111"/><rect x="6" y="8" width="1.02" height="1.02" fill="#111"/><rect x="7" y="8" width="1.02" height="1.02" fill="#111"/><rect x="8" y="8" width="1.02" height="1.02" fill="#111"/><rect x="9" y="8" width="1.02" height="1.02" fill="#fff"/><rect x="10" y="8" width="1.02" height="1.02" fill="#111"/><rect x="1" y="9" width="1.02" height="1.02" fill="#111"/><rect x="2" y="9" width="1.02" height="1.02" fill="#fff"/><rect x="3" y="9" width="1.02" height="1.02" fill="#fff"/><rect x="4" y="9" width="1.02" height="1.02" fill="#111"/><rect x="5" y="9" width="1.02" height="1.02" fill="#111"/><rect x="6" y="9" width="1.02" height="1.02" fill="#111"/><rect x="7" y="9" width="1.02" height="1.02" fill="#111"/><rect x="8" y="9" width="1.02" height="1.02" fill="#fff"/><rect x="9" y="9" width="1.02" height="1.02" fill="#fff"/><rect x="10" y="9" width="1.02" height="1.02" fill="#111"/><rect x="2" y="10" width="1.02" height="1.02" fill="#111"/><rect x="3" y="10" width="1.02" height="1.02" fill="#111"/><rect x="4" y="10" width="1.02" height="1.02" fill="#fff"/><rect x="5" y="10" width="1.02" height="1.02" fill="#fff"/><rect x="6" y="10" width="1.02" height="1.02" fill="#fff"/><rect x="7" y="10" width="1.02" height="1.02" fill="#fff"/><rect x="8" y="10" width="1.02" height="1.02" fill="#111"/><rect x="9" y="10" width="1.02" height="1.02" fill="#111"/><rect x="4" y="11" width="1.02" height="1.02" fill="#111"/><rect x="5" y="11" width="1.02" height="1.02" fill="#111"/><rect x="6" y="11" width="1.02" height="1.02" fill="#111"/><rect x="7" y="11" width="1.02" height="1.02" fill="#111"/></svg></div><div class="goal-text">GOAL!</div><div class="next-name"></div>';
  document.body.appendChild(scene);
  let busy = false;
  function kick(index, back) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return showPage(index);
    if (busy) return;
    busy = true;
    scene.querySelector('.next-name').textContent = `${String(index).padStart(2,'0')} ${names[index]}`;
    scene.classList.toggle('back', back);
    scene.classList.add('run');
    setTimeout(() => { showPage(index, false); window.scrollTo({top:0, behavior:'instant'}); }, 800);
    setTimeout(() => { scene.classList.remove('run'); busy = false; }, 1800);
  }

  // Click a photo to see it full size.
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.innerHTML = '<button type="button">X CLOSE</button><img alt=""><p></p>';
  document.body.appendChild(box);
  box.addEventListener('click', e => { if (e.target === box || e.target.tagName === 'BUTTON') box.close(); });
  document.querySelectorAll('.playbook-page img:not(.cover-pixel-art)').forEach(img => {
    img.classList.add('zoomable');
    img.tabIndex = 0;
    const open = () => {
      box.querySelector('img').src = img.src;
      box.querySelector('img').alt = img.alt;
      box.querySelector('p').textContent = img.parentElement.querySelector('.polaroid-caption')?.textContent || img.alt;
      box.showModal();
    };
    img.addEventListener('click', open);
    img.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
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
        if (index > 0) kick(previous, true);
      });

      footer.querySelector('.next').addEventListener('click', () => {
        if (index < pages.length - 1) kick(next, false);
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
