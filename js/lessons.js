/*
   lessons.js — أدوات تفاعلية مريحة لقراءة الدروس
   يحتوي على: زر نسخ الأكواد، شريط تقدم القراءة، وزر العودة لأعلى الصفحة.
   */
// 1. إضافة زر «نسخ» تلقائياً فوق كل مربع كود داخل المقال
document.querySelectorAll(".lesson-article pre").forEach((pre) => {
  const wrap = document.createElement("div");
  wrap.className = "code-wrap";
  pre.parentNode.insertBefore(wrap, pre);
  wrap.appendChild(pre);

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "copy-btn";
  btn.textContent = "نسخ";

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(pre.innerText.trim());
      btn.textContent = "تم النسخ ✓";
      window.showToast?.("تم نسخ الكود بنجاح");
    } catch {
      window.showToast?.("تعذر النسخ تلقائياً");
    }
    setTimeout(() => (btn.textContent = "نسخ"), 1800);
  });

  wrap.appendChild(btn);
});

// 2. تحديث شريط تقدم القراءة وإظهار زر العودة للأعلى أثناء التمرير
const progressBar = document.querySelector(".reading-progress");
const scrollBtn = document.querySelector("#scrollTopBtn");

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && max > 0) {
    progressBar.style.width = `${Math.min(100, (y / max) * 100)}%`;
  }
  if (scrollBtn) scrollBtn.classList.toggle("show", y > 350);
});

// 3. عند الضغط على زر ↑ يعود المستخدم لأعلى الصفحة بسلاسة
if (scrollBtn) {
  scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
