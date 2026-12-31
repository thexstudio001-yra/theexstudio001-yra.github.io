(() => {
  if (document.getElementById('ke-care')) return;

  const BASE = '/theexstudio001-yra.github.io';
  const WA = 'https://wa.me/919840168196';
  const DIRECTIONS =
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent(
      'F 110 & F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002'
    );
  const HELP_CHOOSING = WA + '?text=' + encodeURIComponent("Hi, I'd like help choosing a piece from Kashmir Emporium.");

  const I = {
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8.5 10.5h7M8.5 13.5h4.5"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h3l1.6 4-2 1.4a13 13 0 0 0 6 6L15 12.4 19 14v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 5.2 2 2 0 0 1 5 3Z"/></svg>',
    wa: '<svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.8 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13M12 5l7 7-7 7"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 12 22 3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg>',
    returns:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    directions:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 22 12 12 22 2 12 12 2Z"/><path d="M9.5 12h5M12.5 9.5 15 12l-2.5 2.5"/></svg>',
  };

  const root = document.createElement('div');
  root.id = 'ke-care';
  root.className = 'ke-care';
  root.innerHTML = `
  <div class="ke-care-scrim" data-ke-care-close></div>
  <section class="ke-care-panel" id="ke-care-panel" role="dialog" aria-modal="true" aria-labelledby="ke-care-title" aria-hidden="true" tabindex="-1">
    <header class="ke-care-head">
      <div class="ke-care-headtext">
        <h2 id="ke-care-title">Kashmir Emporium customer care</h2>
        <p class="ke-care-status"><span class="ke-care-dot" aria-hidden="true"></span><span data-ke-status>We are away at the moment</span></p>
      </div>
      <div class="ke-care-head-actions">
        <a class="ke-care-iconbtn" href="${WA}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">${I.wa}</a>
        <button class="ke-care-iconbtn" type="button" data-ke-care-close aria-label="Close customer care">${I.close}</button>
      </div>
    </header>
    <div class="ke-care-tabs" role="tablist" aria-label="Customer care sections">
      <button class="ke-care-tab" type="button" role="tab" id="ke-care-tab-help" aria-controls="ke-care-view-help" aria-selected="true" data-ke-tab="help">Help</button>
      <button class="ke-care-tab" type="button" role="tab" id="ke-care-tab-contact" aria-controls="ke-care-view-contact" aria-selected="false" data-ke-tab="contact">Contact</button>
    </div>
    <div class="ke-care-body">
      <div class="ke-care-view" id="ke-care-view-help" role="tabpanel" aria-labelledby="ke-care-tab-help" data-ke-view="help">
        <div class="ke-care-thread" data-ke-thread>
          <h3>How can we help?</h3>
          <p>From choosing your shawl to checking an order, leave us a message here. Our team will help.</p>
        </div>
        <form class="ke-care-compose" data-ke-form novalidate>
          <label class="ke-care-sr" for="ke-care-input">Type your message</label>
          <input class="ke-care-input" id="ke-care-input" name="message" type="text" placeholder="Type your message" autocomplete="off" maxlength="600">
          <button class="ke-care-send" type="submit" aria-label="Send message">${I.send}</button>
        </form>
        <p class="ke-care-note">Sending opens WhatsApp so the counter can reply.</p>
      </div>
      <div class="ke-care-view ke-care-view--contact" id="ke-care-view-contact" role="tabpanel" aria-labelledby="ke-care-tab-contact" data-ke-view="contact" hidden>
        <h3>Talk to the counter</h3>
        <p class="ke-care-lead">Call, message on WhatsApp or visit us at Spencer Plaza. We are happy to help you choose.</p>
        <ul class="ke-care-clist">
          <li><a class="ke-care-crow" href="${WA}" target="_blank" rel="noopener noreferrer"><span class="ke-care-cico">${I.wa}</span><span class="ke-care-cbody"><strong>WhatsApp</strong><span>+91 98401 68196 · fastest reply</span></span></a></li>
          <li><a class="ke-care-crow" href="tel:+919840168196"><span class="ke-care-cico">${I.phone}</span><span class="ke-care-cbody"><strong>Call the counter</strong><span>+91 98401 68196</span></span></a></li>
          <li><a class="ke-care-crow" href="mailto:shibiramarts@hotmail.com"><span class="ke-care-cico">${I.mail}</span><span class="ke-care-cbody"><strong>Email</strong><span>shibiramarts@hotmail.com</span></span></a></li>
          <li><div class="ke-care-crow"><span class="ke-care-cico">${I.pin}</span><span class="ke-care-cbody"><strong>Visit the shop</strong><span>F 110 &amp; F 53, First Floor, Second Phase, Spencer Plaza, 769 Anna Salai, Chennai 600002</span></span></div></li>
          <li><div class="ke-care-crow"><span class="ke-care-cico">${I.clock}</span><span class="ke-care-cbody"><strong>Hours</strong><span>Daily, 9:30am–9:00pm</span></span></div></li>
        </ul>
        <div class="ke-care-cta-row">
          <a class="ke-care-btn ke-care-btn--dark" href="${DIRECTIONS}" target="_blank" rel="noopener noreferrer">${I.directions}Get directions</a>
          <a class="ke-care-btn" href="${BASE}/contact">Contact page</a>
        </div>
      </div>
    </div>
    <div class="ke-care-quick" data-ke-quick>
      <a class="ke-care-quicklink" href="${BASE}/order">${I.box}My orders</a>
      <a class="ke-care-quicklink" href="${HELP_CHOOSING}" target="_blank" rel="noopener noreferrer">${I.tag}Help choosing</a>
      <a class="ke-care-quicklink" href="${BASE}/shipping">${I.returns}Returns &amp; exchanges</a>
    </div>
    <div class="ke-care-foot">
      <a class="ke-care-footlink ke-care-footlink--wa" href="${WA}" target="_blank" rel="noopener noreferrer">${I.wa}WhatsApp</a>
      <a class="ke-care-footlink ke-care-footlink--call" href="tel:+919840168196">${I.phone}Call us</a>
    </div>
  </section>
  <div class="ke-care-launchers">
    <button class="ke-care-launch ke-care-launch--help" type="button" data-ke-open="help" aria-controls="ke-care-panel" aria-expanded="false">${I.chat}Help</button>
    <button class="ke-care-launch ke-care-launch--contact" type="button" data-ke-open="contact" aria-controls="ke-care-panel" aria-expanded="false">${I.phone}Contact</button>
  </div>`;
  document.body.appendChild(root);

  const qs = (sel) => root.querySelector(sel);
  const qsa = (sel) => Array.from(root.querySelectorAll(sel));
  const panel = qs('#ke-care-panel');
  const input = qs('#ke-care-input');
  const thread = qs('[data-ke-thread]');
  const form = qs('[data-ke-form]');
  const statusEl = qs('[data-ke-status]');
  const quick = qs('[data-ke-quick]');
  const viewHelp = qs('[data-ke-view="help"]');
  const viewContact = qs('[data-ke-view="contact"]');
  const tabs = qsa('[data-ke-tab]');
  const launchers = qsa('[data-ke-open]');
  let activeTrigger = null;
  let focusTimer = 0;

  function setTab(tab) {
    const isContact = tab === 'contact';
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.keTab === tab)));
    viewHelp.hidden = isContact;
    viewContact.hidden = !isContact;
    quick.hidden = isContact;
    if (isContact) viewContact.scrollTop = 0;
  }

  function open(tab, trigger) {
    activeTrigger = trigger || null;
    setTab(tab);
    updateStatus();
    root.classList.add('is-open');
    document.documentElement.classList.add('ke-care-open');
    panel.setAttribute('aria-hidden', 'false');
    launchers.forEach((b) => b.setAttribute('aria-expanded', 'true'));
    window.clearTimeout(focusTimer);
    focusTimer = window.setTimeout(() => {
      if (!root.classList.contains('is-open')) return;
      if (tab === 'help') input.focus({ preventScroll: true });
      else panel.focus({ preventScroll: true });
    }, 260);
  }

  function close() {
    if (!root.classList.contains('is-open')) return;
    root.classList.remove('is-open');
    document.documentElement.classList.remove('ke-care-open');
    panel.setAttribute('aria-hidden', 'true');
    launchers.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    const back = activeTrigger;
    activeTrigger = null;
    if (back && document.contains(back)) {
      window.setTimeout(() => back.focus({ preventScroll: true }), 30);
    }
  }

  function updateStatus() {
    const now = new Date();
    const istMinutes = (now.getUTCHours() * 60 + now.getUTCMinutes() + 330) % 1440;
    const isOpen = istMinutes >= 570 && istMinutes < 1260;
    root.classList.toggle('is-open-hours', isOpen);
    statusEl.textContent = isOpen ? 'Open now · we reply during shop hours' : 'We are away at the moment';
  }

  launchers.forEach((btn) => {
    btn.addEventListener('click', () => open(btn.dataset.keOpen, btn));
  });

  qsa('[data-ke-care-close]').forEach((el) => el.addEventListener('click', close));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const name = tab.dataset.keTab;
      setTab(name);
      if (name === 'help') input.focus({ preventScroll: true });
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.classList.contains('is-open')) {
      event.preventDefault();
      close();
    }
  });

  panel.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const items = qsa('a[href], button:not([disabled]), input:not([disabled])').filter((el) => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  input.addEventListener('input', () => form.classList.remove('is-nudge'));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      form.classList.remove('is-nudge');
      void form.offsetWidth;
      form.classList.add('is-nudge');
      input.focus();
      return;
    }
    const bubble = document.createElement('div');
    bubble.className = 'ke-care-msg ke-care-msg--user';
    bubble.textContent = text;
    thread.appendChild(bubble);
    input.value = '';
    const note = document.createElement('div');
    note.className = 'ke-care-msg ke-care-msg--system';
    note.textContent = 'Opening WhatsApp — press send there and our counter will reply.';
    thread.appendChild(note);
    thread.scrollTop = thread.scrollHeight;
    const link = document.createElement('a');
    link.href = WA + '?text=' + encodeURIComponent(text);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  });

  updateStatus();
  window.setInterval(updateStatus, 60000);
})();
