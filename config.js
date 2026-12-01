// ===== הקובץ הזה הוא המקום היחיד שבו מעדכנים את כתובת ה-Web App =====
// הדביקו בין המרכאות את הכתובת שמסתיימת ב-/exec (אותה כתובת שפתחתם בדפדפן וקיבלתם בה טקסט שמתחיל ב-{"products")
window.SHOP_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwrh3h4CazaGO6Dvsw-p_eV-1G3f-DLSef_Gq6oxJ5rtyFvD6cV1feDDw-DVGqaRdc4Mw/exec";
// =====================================================================

// סמל הכרטיסייה (favicon): הלוגו שהועלה בדף הניהול. אם אין לוגו, מוצג סמל ברירת מחדל של ספר תורה.
(function () {
  var DEFAULT_ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='30' fill='%23F1E6C9' stroke='%236B4A10' stroke-width='3'/%3E%3Crect x='20' y='18' width='6' height='28' rx='3' fill='%236B4A10'/%3E%3Crect x='38' y='18' width='6' height='28' rx='3' fill='%236B4A10'/%3E%3Crect x='26' y='22' width='12' height='20' fill='%23fff' opacity='.7'/%3E%3C/svg%3E";
  function setIcon(url) {
    var l = document.querySelector("link[rel~='icon']");
    if (!l) { l = document.createElement("link"); l.rel = "icon"; document.head.appendChild(l); }
    l.removeAttribute("type");
    l.href = url;
  }
  setIcon(DEFAULT_ICON);
  if (window.SHOP_SCRIPT_URL) {
    fetch(window.SHOP_SCRIPT_URL).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.settings && j.settings.logo) setIcon(j.settings.logo);
    }).catch(function () {});
  }
})();
