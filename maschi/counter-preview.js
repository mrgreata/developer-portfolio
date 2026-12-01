{
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const rolls = [130, 110, 110, 125, 155, 190];

  async function playCount(counter) {
    const target = counter.dataset.count;
    const end = Number(target);
    let previous = '0'.padStart(target.length);

    for (const [index, duration] of rolls.entries()) {
      if (reducedMotion.matches || document.hidden) break;

      const next = String(Math.round(end * (index + 1) / rolls.length)).padStart(target.length);
      const row = document.createElement('span');
      row.className = 'maschi-count-roll';
      counter.replaceChildren(row);

      const animations = [];
      for (const [place, digit] of Array.from(next).entries()) {
        const strip = document.createElement('span');
        row.append(strip);
        if (digit === previous[place]) {
          strip.textContent = digit;
          continue;
        }

        for (const value of [digit, previous[place]]) {
          const cell = document.createElement('span');
          cell.textContent = value;
          strip.append(cell);
        }
        const delay = (index === 0 ? 120 : 0) + (place === target.length - 1 ? 0 : 35);
        const roll = strip.animate(
          [{ transform: 'translateY(-50%)' }, { transform: 'translateY(0)' }],
          { duration, delay, easing: 'ease-in-out', fill: 'both' }
        );
        animations.push(roll.finished);
      }

      await Promise.all(animations);
      previous = next;
    }

    counter.textContent = target;
  }

  if (!reducedMotion.matches && !document.hidden && 'IntersectionObserver' in window && Element.prototype.animate) {
    const previews = document.querySelectorAll(
      '.maschi-device-hero .maschi-device-display, .maschi-product-screen .maschi-device-display'
    );
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.querySelectorAll('[data-count]').forEach(playCount);
      }
    }, { threshold: 0.6 });

    for (const preview of previews) {
      preview.querySelectorAll('[data-count]').forEach(counter => {
        counter.textContent = '0';
      });
      observer.observe(preview);
    }
  }
}
