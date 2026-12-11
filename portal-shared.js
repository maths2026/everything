(function () {
  // 1. Inject shared footer CSS once
  const style = document.createElement('style');
  style.textContent = `
    .app-footer {
      text-align: center;
      padding: 14px 16px;
      font-size: 0.85rem;
      font-weight: 600;
      color: #5A5A5A;
      background: #FFFFFF;
      border-top: 2px solid #EAB932;
      margin-top: auto;
    }
    @media print {
      .app-footer { display: none !important; }
    }
  `;
  document.head.appendChild(style);

  // 2. Read the page-specific version
  const currentScript = document.currentScript;
  const pageVersion = currentScript && currentScript.dataset.version
    ? currentScript.dataset.version
    : 'v1.0';

  // 3. Create footer
  const footer = document.createElement('footer');
  footer.className = 'app-footer no-print';
  footer.innerHTML = `<span>PHS | acamapps 2026 | ${pageVersion}</span>`;

  // 4. Show total visit counter on index page only
  const path = window.location.pathname;
  const isHomePage = path.endsWith('/') || path.endsWith('/index.html');

  if (isHomePage) {
    const counterSpan = document.createElement('span');
    counterSpan.id = 'visit-counter';
    counterSpan.className = 'ml-2 text-slate-500 font-medium';
    footer.appendChild(counterSpan);

    fetch('https://acamapps.goatcounter.com/counter/TOTAL.json')
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.count) {
          counterSpan.textContent = `• Visits: ${data.count}`;
        }
      })
      .catch(() => {});
  }

  document.body.appendChild(footer);
})();
