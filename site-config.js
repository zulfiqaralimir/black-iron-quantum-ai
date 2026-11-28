/* ─────────────────────────────────────────────────────────────
   Site-wide registration details. Edit the numbers HERE only;
   every page that loads this file picks the change up.
   Fills any element with data-reg="footer" | "pseb" | "secp".
   ───────────────────────────────────────────────────────────── */
window.SITE_CONFIG = {
  registrations: {
    pseb: { regNo: 'Z-25-17865/25' },
    secp: { cuin: '0317299' }
  }
};

(function () {
  var r = window.SITE_CONFIG.registrations;
  var text = {
    footer: 'Registered with Pakistan Software Export Board (PSEB), Ministry of IT & Telecom — Reg. No. ' + r.pseb.regNo,
    pseb: 'Registered with Pakistan Software Export Board (PSEB), Ministry of Information Technology & Telecommunication, Government of Pakistan. Registration No. ' + r.pseb.regNo + '.',
    secp: 'Incorporated with the Securities and Exchange Commission of Pakistan (SECP), CUIN ' + r.secp.cuin + '.'
  };
  function fill() {
    document.querySelectorAll('[data-reg]').forEach(function (el) {
      var t = text[el.getAttribute('data-reg')];
      if (t) el.textContent = t;
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill);
  else fill();
})();
