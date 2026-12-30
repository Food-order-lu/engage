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

  root.querySelectorAll<HTMLElement>('[data-nav]').forEach((nav) => {
    const burger = nav.querySelector<HTMLButtonElement>('[data-burger]');
    const head = nav.parentElement?.querySelector<HTMLElement>('main > :first-child');
    const toggle = (open: boolean) => {
      nav.classList.toggle('menu', open);
      burger?.setAttribute('aria-expanded', String(open));
    };
    const scrolled = () => {
      nav.classList.toggle('glass', scrollY > 12);
      nav.classList.toggle('past', scrollY > (head?.offsetHeight ?? 0) - 120);
    };
    scrolled();
    addEventListener('scroll', scrolled, { passive: true, signal: ac.signal });
    addEventListener('keydown', (e) => e.key === 'Escape' && toggle(false), on);
    burger?.addEventListener('click', () => toggle(!nav.classList.contains('menu')), on);
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggle(false), on));
  });

  // Apparitions en cascade : seuls les blocs encore sous l'écran sont masqués
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      const el = e.target as HTMLElement;
      el.style.transitionDelay = `${i * 70}ms`;
      el.classList.remove('wait');
      el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
      seen.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.querySelectorAll<HTMLElement>('[data-in]').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('wait');
      seen.observe(el);
    });
  }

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
    const file = form.querySelector<HTMLInputElement>('input[type=file]');
    file?.addEventListener('change', () => {
      const f = file.files?.[0];
      const bad = f && (f.type !== 'application/pdf' ? 'Choisissez un fichier PDF.' : f.size > 4_000_000 ? 'Le fichier dépasse 4 Mo.' : '');
      file.setCustomValidity(bad || '');
      file.reportValidity();
      form.querySelector('[data-file]')!.textContent = f && !bad ? f.name : 'Choisir un fichier PDF (4 Mo maximum)';
    }, on);
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      button.disabled = true;
      const error = await send(form);
      button.disabled = false;
      status.textContent = error ?? status.dataset.ok ?? '';
      status.classList.toggle('ko', error !== null);
      status.hidden = false;
      if (error === null) form.reset();
    }, on);
  });

  return () => { ac.abort(); seen.disconnect(); };
}
