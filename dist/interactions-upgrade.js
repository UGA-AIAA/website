/* User-controlled conceptual motion. Actual CAD geometry remains unmodified. */
(() => {
  function init() {
    const system = document.querySelector('.rocket-system');
    if (!system || system.dataset.motionReady) return;
    system.dataset.motionReady = 'true';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const noMotion = () => reduced.matches || document.documentElement.classList.contains('no-motion');
    const canards = system.querySelector('[data-component="canards"]');
    const propulsion = system.querySelector('[data-component="propulsion"]');
    const description = document.querySelector('.lab-description');
    if (!canards || !propulsion || !description) return;
    const surface = [...canards.querySelectorAll('path')].find(p => p.getAttribute('d') === 'M34 110 14 99v27h20m22-16 20-11v27H56');
    let left, right;
    if (surface) {
      left = surface.cloneNode(); right = surface.cloneNode();
      left.setAttribute('d', 'M34 110 14 99v27h20Z');
      right.setAttribute('d', 'M56 110 76 99v27H56Z');
      left.classList.add('canard-hinge-left'); right.classList.add('canard-hinge-right');
      surface.replaceWith(left, right);
    }
    const plume = [...propulsion.querySelectorAll('path')].find(p => p.getAttribute('d') === 'M33 210 45 239 57 210');
    if (plume) plume.classList.add('interactive-exhaust');
    const controls = document.createElement('div');
    controls.className = 'subsystem-motion-controls';
    controls.innerHTML = '<button type="button" class="motion-demo canard-demo">Show canard motion</button><button type="button" class="motion-demo exhaust-demo" aria-pressed="false">Start exhaust animation</button><p class="motion-demo-note">Illustrative motion; not measured deflection or thrust.</p><p class="motion-demo-status" role="status"></p>';
    description.append(controls);
    const canardButton = controls.querySelector('.canard-demo');
    const exhaustButton = controls.querySelector('.exhaust-demo');
    const status = controls.querySelector('[role="status"]');
    let frame = 0, exhaustOn = false;
    function angle(degrees) {
      left?.setAttribute('transform', `rotate(${degrees} 34 117)`);
      right?.setAttribute('transform', `rotate(${-degrees} 56 117)`);
    }
    function stopCanards() { cancelAnimationFrame(frame); frame = 0; angle(0); canardButton.textContent = 'Show canard motion'; }
    function demonstrate() {
      stopCanards();
      if (noMotion()) { status.textContent = 'Motion is off. Canards are shown in their neutral position.'; return; }
      if (!left || !right) return;
      const start = performance.now();
      status.textContent = 'Canards rotate about their hinges, then return to neutral.';
      canardButton.textContent = 'Replay canard motion';
      function tick(now) {
        const t = Math.min(1, (now - start) / 3200);
        angle(22 * Math.sin(t * Math.PI * 2));
        if (t < 1 && !noMotion() && !document.hidden) frame = requestAnimationFrame(tick);
        else { stopCanards(); status.textContent = 'Canard demonstration complete. Surfaces returned to neutral.'; }
      }
      frame = requestAnimationFrame(tick);
    }
    function setExhaust(on) {
      exhaustOn = on;
      propulsion.classList.toggle('exhaust-running', on && !noMotion());
      propulsion.classList.toggle('exhaust-static', on && noMotion());
      exhaustButton.setAttribute('aria-pressed', String(on));
      exhaustButton.textContent = on ? 'Stop exhaust animation' : 'Start exhaust animation';
      status.textContent = on ? (noMotion() ? 'Motion is off. Exhaust is shown without animation.' : 'Exhaust animation running. Select Stop to pause it.') : 'Exhaust animation stopped.';
    }
    function selectionChanged() {
      const name = system.dataset.system;
      controls.hidden = !['canards', 'propulsion'].includes(name);
      canardButton.hidden = name !== 'canards'; exhaustButton.hidden = name !== 'propulsion';
      if (name !== 'canards') stopCanards();
      if (name !== 'propulsion' && exhaustOn) setExhaust(false);
    }
    canardButton.addEventListener('click', demonstrate);
    exhaustButton.addEventListener('click', () => setExhaust(!exhaustOn));
    canards.addEventListener('click', demonstrate);
    propulsion.addEventListener('click', () => setExhaust(!exhaustOn));
    propulsion.setAttribute('aria-label', 'Select Propulsion and toggle exhaust animation');
    canards.setAttribute('aria-label', 'Select Canards and demonstrate hinge motion');
    new MutationObserver(selectionChanged).observe(system, {attributes:true, attributeFilter:['data-system']});
    function preferenceChanged() { if (noMotion()) stopCanards(); if (exhaustOn) setExhaust(true); }
    reduced.addEventListener('change', preferenceChanged);
    new MutationObserver(preferenceChanged).observe(document.documentElement, {attributes:true, attributeFilter:['class']});
    document.addEventListener('visibilitychange', () => { if(document.hidden) { stopCanards(); if(exhaustOn) setExhaust(false); } });
    selectionChanged();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
