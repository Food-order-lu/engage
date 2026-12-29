/* Tout le comportement du site : menu et formulaires. */

type Root = Document | HTMLElement;

export function initSite(root: Root): () => void {
  const ac = new AbortController();
  const on = { signal: ac.signal };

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

  return () => ac.abort();
}
