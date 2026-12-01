{
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const steps = [0, 100, 205, 320, 455, 610];

  function playCount(counter) {
    if (!counter || reducedMotion.matches || document.hidden) return;
    const end = Number(counter.dataset.count);
    let start;

    function frame(now) {
      start ??= now;
      const elapsed = now - start;
      const step = steps.findLastIndex(time => time <= elapsed);
      if (step === steps.length - 1 || reducedMotion.matches || document.hidden) {
        counter.textContent = end;
        return;
      }

      counter.textContent = end - steps.length + 1 + step;
      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  if (!reducedMotion.matches) {
    playCount(document.querySelector('.maschi-device-hero [data-count]'));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        playCount(entry.target.querySelector('[data-count]'));
      }
    }, { threshold: 0.6 });

    document.querySelectorAll('.maschi-product-screen .maschi-device')
      .forEach(watch => observer.observe(watch));
  }
}
