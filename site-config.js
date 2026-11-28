/* ─────────────────────────────────────────────────────────────
   Site-wide registration details. Edit the numbers HERE only;
   every page that loads this file picks the change up.
   Fills any element with data-reg="footer" | "pseb" | "secp".
   ───────────────────────────────────────────────────────────── */
window.SITE_CONFIG = {
  registrations: {
    pseb: { regNo: 'Z-25-17865/25', linkText: 'Tech Destination Pakistan', linkUrl: 'https://techdestination.com' },
    secp: { cuin: '0317299' }
  }
};

(function () {
  var r = window.SITE_CONFIG.registrations;
  var text = {
    footer: 'Registered with Pakistan Software Export Board (PSEB), Ministry of IT & Telecom — Reg. No. ' + r.pseb.regNo,
    secp: 'Incorporated with the Securities and Exchange Commission of Pakistan (SECP), CUIN ' + r.secp.cuin + '.'
  };
  function fill() {
    document.querySelectorAll('[data-reg]').forEach(function (el) {
      var k = el.getAttribute('data-reg');
      if (k === 'pseb') {
        var a = document.createElement('a');
        a.href = r.pseb.linkUrl; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = r.pseb.linkText;
        el.textContent = 'Registered with Pakistan Software Export Board (PSEB) | ';
        el.appendChild(a);
        el.appendChild(document.createTextNode(', Ministry of IT & Telecom. Reg. No. ' + r.pseb.regNo + '.'));
      } else if (text[k]) el.textContent = text[k];
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill);
  else fill();
})();
