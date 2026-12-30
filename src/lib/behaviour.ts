/* Tout le comportement du site : menu, apparitions, sélections et formulaires. */

type Root = Document | HTMLElement;
type Send = (form: HTMLFormElement) => Promise<string | null>;

/** Renvoie null si le message est parti, sinon le texte de l'erreur. */
const post: Send = async (form) => {
  const res = await fetch(form.action, { method: 'POST', body: new FormData(form) }).catch(() => null);
  if (res?.ok) return null;
  const data = await res?.json().catch(() => null);
  return data?.error ?? form.querySelector<HTMLElement>('[role=status]')?.dataset.ko ?? '';
};

export function initSite(root: Root, send: Send = post): () => void {
  const ac = new AbortController();
  const on = { signal: ac.signal };

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dark = [...root.querySelectorAll<HTMLElement>('[data-dark]')];

  root.querySelectorAll<HTMLElement>('[data-nav]').forEach((nav) => {
    const burger = nav.querySelector<HTMLButtonElement>('[data-burger]');
    const toggle = (open: boolean) => {
      nav.classList.toggle('menu', open);
      burger?.setAttribute('aria-expanded', String(open));
    };
    const scrolled = () => {
      const under = dark.some((el) => { const r = el.getBoundingClientRect(); return r.top <= 36 && r.bottom > 36; });
      nav.classList.toggle('dark', under);
      nav.classList.toggle('glass', scrollY > 12);
      nav.classList.toggle('past', scrollY > (dark[0]?.offsetHeight ?? 0) - 120);
    };
    scrolled();
    addEventListener('scroll', scrolled, { passive: true, signal: ac.signal });
    addEventListener('keydown', (e) => e.key === 'Escape' && toggle(false), on);
    burger?.addEventListener('click', () => toggle(!nav.classList.contains('menu')), on);
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false), on));
  });

  // Titres : chaque mot monte derrière un masque. Aucun changement d'opacité.
  // Autres blocs : courte montée dès qu'ils touchent l'écran.
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      const el = e.target as HTMLElement;
      if (el.dataset.title === undefined) el.style.transitionDelay = `${i * 60}ms`;
      el.classList.remove('wait');
      setTimeout(() => { el.style.transitionDelay = ''; }, 900);
      seen.unobserve(el);
    });
  });
  if (!calm) {
    root.querySelectorAll<HTMLElement>('[data-title]').forEach((el) => {
      const now = el.dataset.title === 'now';
      if (!now && el.getBoundingClientRect().top < innerHeight) return;
      if (!el.querySelector('.mask')) split(el);
      el.classList.add('wait');
      if (now) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('wait')));
      else seen.observe(el);
    });
    root.querySelectorAll<HTMLElement>('[data-in]').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('wait');
      seen.observe(el);
    });
  }

  // Méthode : la barre se remplit et l'étape en cours s'affirme
  root.querySelectorAll<HTMLElement>('[data-progress]').forEach((list) => {
    const steps = [...list.children] as HTMLElement[];
    const update = () => {
      const r = list.getBoundingClientRect();
      const line = innerHeight * 0.55;
      list.style.setProperty('--p', String(Math.min(1, Math.max(0, (line - r.top) / r.height))));
      steps.forEach((s) => s.classList.toggle('on', s.getBoundingClientRect().top < line));
    };
    update();
    addEventListener('scroll', update, { passive: true, signal: ac.signal });
    addEventListener('resize', update, on);
  });

  if (!calm && matchMedia('(hover: hover)').matches) {
    // Accueil : décalage de quelques pixels des couches selon le curseur
    root.querySelectorAll<HTMLElement>('[data-hero]').forEach((hero) => {
      hero.addEventListener('pointermove', (e) => {
        hero.style.setProperty('--mx', String(e.clientX / innerWidth - 0.5));
        hero.style.setProperty('--my', String(e.clientY / innerHeight - 0.5));
      }, on);
    });
    // Bordure éclairée sous le curseur
    root.querySelectorAll<HTMLElement>('[data-spot]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--x', `${e.clientX - r.left}px`);
        card.style.setProperty('--y', `${e.clientY - r.top}px`);
      }, on);
    });
  }

  // Heure de Luxembourg, comparée au créneau habituel de terrain (14 h à 20 h, sauf le dimanche)
  root.querySelectorAll<HTMLElement>('[data-clock]').forEach((clock) => {
    const mark = clock.querySelector<HTMLElement>('[data-clock-now]')!;
    const tick = () => {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Luxembourg', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
      const now = Number(get('hour')) + Number(get('minute')) / 60;
      const open = get('weekday') !== 'Sun' && now >= 14 && now < 20;
      clock.classList.toggle('open', open);
      clock.querySelector('[data-clock-text]')!.textContent = `Il est ${Number(get('hour'))} h ${get('minute')} au Luxembourg. ${open ? 'C’est notre créneau habituel de terrain.' : 'Créneau habituel : 14 h à 20 h.'}`;
      mark.hidden = now < 8 || now > 22;
      mark.style.left = `${((now - 8) / 14) * 100}%`;
    };
    tick();
    const timer = setInterval(tick, 20_000);
    ac.signal.addEventListener('abort', () => clearInterval(timer));
  });

  // Un choix affiche son panneau (suivi des recruteurs, carte)
  root.querySelectorAll<HTMLElement>('[data-tabs]').forEach((box) => {
    const tabs = box.querySelectorAll<HTMLElement | SVGElement>('[data-tab]');
    const pick = (id?: string) => {
      tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.tab === id)));
      box.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== id; });
    };
    tabs.forEach((t) => {
      t.addEventListener('click', () => pick(t.dataset.tab), on);
      t.addEventListener('pointerenter', (e) => (e as PointerEvent).pointerType === 'mouse' && pick(t.dataset.tab), on);
    });
  });

  root.querySelectorAll<HTMLFormElement>('[data-form]').forEach((form) => {
    const status = form.querySelector<HTMLElement>('[role=status]')!;
    const button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    const inputs = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.field input, .field textarea')];

    const check = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const file = el instanceof HTMLInputElement ? el.files?.[0] : undefined;
      const text =
        file && !/\.pdf$/i.test(file.name) ? 'Le CV doit être un fichier PDF.'
        : file && file.size > 4_000_000 ? 'Ce fichier dépasse 4 Mo. Choisissez un PDF plus léger.'
        : el.required && !el.value.trim() ? 'Complétez ce champ.'
        : el.type === 'email' && el.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()) ? 'Cette adresse n’est pas complète. Exemple : nom@domaine.lu'
        : '';
      const error = el.closest('.field')!.querySelector<HTMLElement>('[data-error]')!;
      error.textContent = text;
      error.hidden = !text;
      el.setAttribute('aria-invalid', String(Boolean(text)));
      return !text;
    };
    inputs.forEach((el) => {
      el.addEventListener('blur', () => el.value && check(el), on);
      el.addEventListener('input', () => el.getAttribute('aria-invalid') === 'true' && check(el), on);
    });

    const drop = form.querySelector<HTMLElement>('[data-drop]');
    const file = drop?.querySelector<HTMLInputElement>('input');
    const label = drop?.querySelector<HTMLElement>('[data-file]');
    const remove = form.querySelector<HTMLButtonElement>('[data-remove]');
    const empty = label?.innerHTML ?? '';
    const show = () => {
      if (!drop || !file || !label || !remove) return;
      const f = file.files?.[0];
      if (f) label.textContent = f.name;
      else label.innerHTML = empty;
      drop.classList.toggle('full-file', Boolean(f));
      remove.hidden = !f;
      check(file);
    };
    if (drop && file) {
      file.addEventListener('change', show, on);
      remove?.addEventListener('click', () => { file.value = ''; show(); file.focus(); }, on);
      drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); }, on);
      drop.addEventListener('dragleave', () => drop.classList.remove('over'), on);
      drop.addEventListener('drop', (e) => {
        e.preventDefault();
        drop.classList.remove('over');
        if (e.dataTransfer?.files.length) { file.files = e.dataTransfer.files; show(); }
      }, on);
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const wrong = inputs.filter((el) => !check(el));
      if (wrong.length) { wrong[0].focus(); return; }
      button.disabled = true;
      const error = await send(form);
      button.disabled = false;
      status.textContent = error ?? status.dataset.ok ?? '';
      status.classList.toggle('ko', error !== null);
      status.hidden = false;
      if (error === null) { form.reset(); show(); }
    }, on);
  });

  return () => { ac.abort(); seen.disconnect(); };
}

/** Entoure chaque mot d'un masque, sans changer le texte lu. */
function split(el: HTMLElement) {
  let n = 0;
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walk.nextNode()) texts.push(walk.currentNode as Text);
  texts.forEach((t) => {
    const out = document.createDocumentFragment();
    t.data.split(/( +)/).forEach((w) => {
      if (!w.trim()) { out.append(w); return; }
      const mask = document.createElement('span');
      const word = document.createElement('span');
      mask.className = 'mask';
      word.textContent = w;
      word.style.setProperty('--n', String(n++));
      mask.append(word);
      out.append(mask);
    });
    t.replaceWith(out);
  });
}
