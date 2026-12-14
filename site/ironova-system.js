// Presentation-only examples; these controls never call the product or change navigation.
const system = document.querySelector('#system.iron-ds');
if (system) {
  const filters = system.querySelectorAll('.ds-filter-demo .ds-chip');
  for (const filter of filters) {
    filter.addEventListener('click', () => {
      for (const item of filters) item.setAttribute('aria-pressed', String(item === filter));
    });
  }
  const period = system.querySelector('.ds-period-demo');
  period?.addEventListener('click', () => {
    const yearly = period.getAttribute('aria-checked') !== 'true';
    period.setAttribute('aria-checked', String(yearly));
    const img = period.querySelector('img');
    img.src = new URL(`assets/ironova/period-${yearly ? 'year' : 'month'}.svg`, new URL('../../', document.baseURI)).href;
    img.alt = yearly ? 'Годовой период оплаты' : 'Месячный период оплаты';
  });
}

// Anchor the canvas wire to the real port positions at every responsive size.
const nodeComposition = system?.querySelector('.ds-node-composition');
if (nodeComposition) {
  const wire = nodeComposition.querySelector('.ds-node-connection svg');
  const port = nodeComposition.querySelector('.ds-output-port');
  const result = nodeComposition.querySelector('.ds-generation-detail img');
  const updateWire = () => {
    if (!wire || !port || !result) return;
    const area = nodeComposition.getBoundingClientRect();
    const start = port.getBoundingClientRect();
    const end = result.getBoundingClientRect();
    if (!area.width || !end.width) return;
    const x1 = start.left + start.width / 2 - area.left;
    const y1 = start.top + start.height / 2 - area.top;
    // Input port in the original SVG: (901,178), viewBox (892,112,468,738).
    const x2 = end.left + end.width * 9 / 468 - area.left;
    const y2 = end.top + end.height * 66 / 738 - area.top;
    const bend = Math.max(24, (x2 - x1) / 2);
    wire.setAttribute('viewBox', `0 0 ${area.width} ${area.height}`);
    wire.querySelector('path').setAttribute('d', `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`);
  };
  new ResizeObserver(updateWire).observe(nodeComposition);
  result.addEventListener('load', updateWire);
  document.fonts.ready.then(updateWire);
  updateWire();
}
