/* ==========================================================================
   nav.js — قائمة الجوال، شاشة البداية، والإشعار المنبثق (Toast)
   ملف قصير ومباشر مسؤول عن التفاعل الأساسي في واجهة الموقع.
   ========================================================================== */

// دالة عامة لإظهار إشعار قصير أسفل الشاشة (تستخدمها باقي ملفات JS)
window.showToast = function (message) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.techLinkToast);
  window.techLinkToast = setTimeout(() => toast.classList.remove("show"), 2500);
};

// تفعيل زر فتح وإغلاق قائمة التنقل على الجوال
const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // إغلاق القائمة تلقائياً بعد الضغط على أي رابط
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// عرض شاشة البداية مرة واحدة فقط لكل جلسة متصفح باستخدام sessionStorage
const splashScreen = document.querySelector("#splashScreen");
if (splashScreen) {
  if (sessionStorage.getItem("splashShown")) {
    splashScreen.remove();
  } else {
    sessionStorage.setItem("splashShown", "true");
    window.addEventListener("load", () => {
      setTimeout(() => splashScreen.classList.add("hide"), 2200);
      setTimeout(() => splashScreen.remove(), 3100);
    });
  }
}
