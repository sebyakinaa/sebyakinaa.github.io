const period = document.querySelector('#system .ds-period-demo');
period?.addEventListener('click', () => {
  const yearly = period.getAttribute('aria-checked') !== 'true';
  period.setAttribute('aria-checked', String(yearly));
  const img = period.querySelector('img');
  img.src = new URL(`assets/ironova/period-${yearly ? 'year' : 'month'}.svg`, new URL('../../', document.baseURI)).href;
  img.alt = yearly ? 'Годовой период оплаты' : 'Месячный период оплаты';
});
