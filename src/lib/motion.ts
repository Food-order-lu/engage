/* Tout le comportement du site : menu, rue animée, conversation, formulaires.
   Le contenu reste lisible sans ce script et sans animation. */

type Root = Document | HTMLElement;

export function initSite(root: Root): () => void {
  const ac = new AbortController();
  const on = { signal: ac.signal };
  const stops: (() => void)[] = [];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Barre de navigation
  root.querySelectorAll<HTMLElement>('[data-nav]').forEach((nav) => {
    const burger = nav.querySelector<HTMLButtonElement>('[data-burger]');
    const toggle = (open: boolean) => {
      nav.classList.toggle('menu', open);
      burger?.setAttribute('aria-expanded', String(open));
    };
    const scrolled = () => nav.classList.toggle('solid', scrollY > 30);
    scrolled();
    addEventListener('scroll', scrolled, { passive: true, signal: ac.signal });
    addEventListener('keydown', (e) => e.key === 'Escape' && toggle(false), on);
    burger?.addEventListener('click', () => toggle(!nav.classList.contains('menu')), on);
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false), on));
  });

  // Animations jouées une fois à l'arrivée à l'écran
  if (!calm) {
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) {
        e.target.classList.add('play');
        seen.unobserve(e.target);
      }
    }, { threshold: 0.35 });
    root.querySelectorAll('[data-view]').forEach((el) => seen.observe(el));
    stops.push(() => seen.disconnect());
  }

  root.querySelectorAll<HTMLElement>('[data-street]').forEach((el) => stops.push(street(el, calm, ac.signal)));

  // Oui / non
  root.querySelectorAll<HTMLElement>('[data-talk]').forEach((talk) => {
    const buttons = talk.querySelectorAll<HTMLButtonElement>('button[data-say]');
    buttons.forEach((b) => b.addEventListener('click', () => {
      buttons.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      talk.dataset.talk = b.dataset.say;
    }, on));
  });

  // Formulaires : le message s'ouvre, prêt à partir, dans la messagerie du visiteur
  root.querySelectorAll<HTMLFormElement>('form[data-mail]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lines: string[] = [];
      new FormData(form).forEach((v, k) => { if (v) lines.push(`${k} : ${v}`); });
      const link = `mailto:${form.dataset.mail}?subject=${encodeURIComponent(form.dataset.subject ?? '')}&body=${encodeURIComponent(lines.join('\n'))}`;
      form.querySelector<HTMLElement>('[role=status]')!.hidden = false;
      location.href = link;
    }, on);
  });

  return () => { ac.abort(); stops.forEach((s) => s()); };
}

function street(el: HTMLElement, calm: boolean, signal: AbortSignal): () => void {
  const svg = el.querySelector('svg')!;
  const dot = svg.querySelector<SVGGElement>('[data-dot]')!;
  const ball = svg.querySelector<SVGGElement>('[data-ball]')!;
  const shadow = svg.querySelector<SVGElement>('[data-shadow]')!;
  const doors = [...svg.querySelectorAll<SVGGElement>('[data-door]')];
  const xs = doors.map((d) => Number(d.dataset.x));
  const pause = el.parentElement?.querySelector<HTMLButtonElement>('[data-pause]');
  let at = 1;
  let x = xs[1];
  let frame = 0;
  let timer = 0;
  let paused = calm;
  let visible = false;

  const open = (n: number) => {
    doors.forEach((d, i) => d.classList.toggle('open', i === n));
    svg.querySelectorAll<SVGElement>('[data-bubble]').forEach((b, i) => b.classList.toggle('open', i === n));
    svg.querySelectorAll<SVGElement>('[data-spill]').forEach((s, i) => s.classList.toggle('open', i === n));
  };
  const place = (nx: number, lift: number) => {
    x = nx;
    dot.setAttribute('transform', `translate(${nx} 378)`);
    ball.setAttribute('transform', `translate(0 ${-lift})`);
    shadow.setAttribute('opacity', String(0.5 - lift / 90));
    // Sur petit écran la rue dépasse : la vue suit le point.
    const wide = svg.clientWidth || svg.getBoundingClientRect().width;
    const extra = wide - el.clientWidth;
    const shift = Math.min(extra, Math.max(0, (nx / 1600) * wide - el.clientWidth / 2));
    svg.style.transform = extra > 1 ? `translateX(${-shift}px)` : '';
  };
  const next = () => {
    clearTimeout(timer);
    if (!paused && visible) timer = window.setTimeout(() => go((at + 1) % doors.length), 2600);
  };
  const go = (n: number) => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    const from = x;
    const to = xs[n];
    at = n;
    if (calm) { place(to, 0); open(n); return; }
    open(-1);
    const hops = Math.max(2, Math.round(Math.abs(to - from) / 75));
    const time = 260 + hops * 190;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / time);
      place(from + (to - from) * t, Math.abs(Math.sin(t * hops * Math.PI)) * 26);
      if (t < 1) frame = requestAnimationFrame(tick);
      else { place(to, 0); open(n); next(); }
    };
    frame = requestAnimationFrame(tick);
  };

  doors.forEach((d, i) => d.addEventListener('click', () => go(i), { signal }));
  addEventListener('resize', () => place(x, 0), { signal });
  if (pause) {
    pause.hidden = calm;
    pause.addEventListener('click', () => {
      paused = !paused;
      pause.setAttribute('aria-pressed', String(paused));
      pause.setAttribute('aria-label', paused ? 'Relancer l’animation' : 'Mettre l’animation en pause');
      next();
    }, { signal });
  }
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; next(); }, { threshold: 0.2 });
  seen.observe(el);
  place(x, 0);
  return () => { seen.disconnect(); clearTimeout(timer); cancelAnimationFrame(frame); };
}
