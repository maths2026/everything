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
      .app-footer, .no-print { display: none !important; }
    }
  `;
  document.head.appendChild(style);

  // 2. Read the page-specific version (e.g. data-version="v1.3")
  const currentScript = document.currentScript;
  const pageVersion = currentScript && currentScript.dataset.version
    ? currentScript.dataset.version
    : 'v1.0';

  // 3. Create footer with original two-line structure
  const footer = document.createElement('footer');
  footer.className = 'app-footer';
  footer.innerHTML = `<div>PHS | acamapps 2026 | ${pageVersion}</div>`;

  // 4. Restore original Total Portal Views pill badge on index page only
  const path = window.location.pathname;
  const isHomePage = path.endsWith('/') || path.endsWith('/index.html');

  if (isHomePage) {
    const counterDiv = document.createElement('div');
    counterDiv.id = 'visitor-counter';
    counterDiv.className = 'no-print mt-2 hidden justify-center';
    counterDiv.innerHTML = `
      <span class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-crimson-50 text-crimson border border-gold text-xs font-bold shadow-2xs">
        <span>Total Portal Views:</span>
        <span id="visitor-count-value" class="font-mono font-extrabold">—</span>
      </span>
    `;
    footer.appendChild(counterDiv);

    fetch('https://acamapps.goatcounter.com/counter/TOTAL.json')
      .then(function (response) {
        if (!response.ok) throw new Error('Counter unavailable');
        return response.json();
      })
      .then(function (data) {
        if (data && data.count) {
          document.getElementById('visitor-count-value').textContent = data.count;
          var badge = document.getElementById('visitor-counter');
          badge.classList.remove('hidden');
          badge.classList.add('flex');
        }
      })
      .catch(function () {
        // Silently keep badge hidden if blocked or offline
      });
  }

  document.body.appendChild(footer);
})();
