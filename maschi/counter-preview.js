const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const steps = [0, 100, 205, 320, 455, 610];

function playCount(counter) {
  const image = counter.previousElementSibling;
  const end = Number(counter.dataset.count);

  image.decode().then(() => {
    if (reducedMotion.matches) return;

    let start;
    function tick(now) {
      start ??= now;
      const elapsed = now - start;
      if (elapsed >= steps.at(-1) || reducedMotion.matches || document.hidden) {
        counter.hidden = true;
        return;
      }

      const step = steps.findLastIndex(time => time <= elapsed);
      counter.textContent = end - steps.length + 1 + step;
      counter.hidden = false;
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }).catch(() => {
    // Keep the original display when its image cannot be decoded.
  });
}

if (!reducedMotion.matches) {
  playCount(document.querySelector('.maschi-watch-stage [data-count]'));

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      playCount(entry.target.querySelector('[data-count]'));
    }
  }, { threshold: 0.6 });

  document.querySelectorAll('.maschi-product-screen .maschi-watch')
    .forEach(watch => observer.observe(watch));
}
