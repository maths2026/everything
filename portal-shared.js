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

  // 2. Read the page-specific version (e.g. data-version="v1.3") if provided
  const currentScript = document.currentScript;
  const pageVersion = currentScript && currentScript.dataset.version
    ? currentScript.dataset.version
    : 'v1.0';

  // 3. Create and append the footer to the bottom of <body>
  const footer = document.createElement('footer');
  footer.className = 'app-footer no-print';
  footer.textContent = `PHS | acamapps 2026 | ${pageVersion}`;
  document.body.appendChild(footer);
})();