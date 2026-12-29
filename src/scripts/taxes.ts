// Checklist de documentos y menú interno de las páginas de taxes.
document.querySelectorAll<HTMLElement>('[data-checklist]').forEach((box) => {
  const key = `mapa-docs-${box.dataset.checklist}`;
  const inputs = [...box.querySelectorAll<HTMLInputElement>('input[type=checkbox]')];
  const count = box.querySelector<HTMLElement>('[data-count]')!;
  const bar = box.querySelector<HTMLElement>('[data-bar]')!;
  const send = box.querySelector<HTMLAnchorElement>('[data-send]')!;
  const reset = box.querySelector<HTMLButtonElement>('[data-reset]')!;
  // Se guarda el nombre del campo, nunca datos personales. Puede fallar en modo privado.
  const read = (): string[] => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } };
  const save = (v: string[]) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };

  const render = () => {
    const have = inputs.filter((i) => i.checked);
    const missing = inputs.filter((i) => !i.checked);
    count.textContent = String(have.length);
    bar.style.width = `${(have.length / inputs.length) * 100}%`;
    reset.hidden = have.length === 0;
    let text = box.dataset.message || '';
    if (have.length) {
      text += `\n\n${box.dataset.have}:\n${have.map((i) => `- ${i.value}`).join('\n')}`;
      if (missing.length) text += `\n\n${box.dataset.missing}:\n${missing.map((i) => `- ${i.value}`).join('\n')}`;
    }
    send.href = `https://wa.me/18626228339?text=${encodeURIComponent(text)}`;
  };

  const saved = read();
  inputs.forEach((i) => {
    i.checked = saved.includes(i.name);
    i.addEventListener('change', () => { save(inputs.filter((x) => x.checked).map((x) => x.name)); render(); });
  });
  reset.addEventListener('click', () => { inputs.forEach((i) => { i.checked = false; }); save([]); render(); inputs[0].focus(); });
  render();
});

const links = [...document.querySelectorAll<HTMLAnchorElement>('.tx-subnav a')];
const list = document.querySelector<HTMLElement>('.tx-subnav ul');
if (links.length && list) {
  const mark = (id: string) => links.forEach((a) => {
    if (a.hash !== `#${id}`) { a.removeAttribute('aria-current'); return; }
    if (a.getAttribute('aria-current')) return;
    a.setAttribute('aria-current', 'true');
    // Solo desplaza el menú, no la página
    list.scrollTo({ left: a.offsetLeft - list.clientWidth / 2 + a.clientWidth / 2 });
  });
  const first = document.getElementById(links[0].hash.slice(1));
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) mark(e.target.id);
    // Al volver arriba de la primera sección no queda ninguna marcada
    else if (first && first.getBoundingClientRect().top > window.innerHeight * 0.35) mark('');
  }), { rootMargin: '-30% 0px -65% 0px' });
  links.forEach((a) => { const t = document.getElementById(a.hash.slice(1)); if (t) seen.observe(t); });
}
