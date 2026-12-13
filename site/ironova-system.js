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
