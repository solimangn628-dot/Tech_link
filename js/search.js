/* ==========================================================================
   search.js — منطق البحث الفوري عبر كل صفحات الموقع
   يعتمد على مصفوفة window.TECH_LINK_PAGES القادمة من ملف search-data.js.
   ========================================================================== */

(() => {
  // مسار الرجوع للمجلد الرئيسي حسب عمق الصفحة (مثلاً "" أو "../" أو "../../")
  const root = document.body.dataset.root || "";
  const form = document.querySelector("#searchForm");
  const input = document.querySelector("#siteSearch");
  const box = document.querySelector("#searchResults");
  const pages = window.TECH_LINK_PAGES || [];

  // توحيد الحروف العربية (أ/إ/آ -> ا، ة -> هـ) لتحسين دقة البحث
  function normalize(text) {
    return (text || "")
      .toLocaleLowerCase("ar")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .trim();
  }

  // إرجاع الصفحات المطابقة لكلمة البحث
  function findMatches(raw) {
    const q = normalize(raw);
    if (!q) return [];
    return pages.filter(p =>
      normalize(`${p.title} ${p.category} ${p.desc} ${p.keywords}`).includes(q)
    );
  }

  // عرض النتائج داخل القائمة المنسدلة تحت مربع البحث
  function showResults(matches, raw) {
    if (!box) return;
    if (!raw.trim()) {
      box.classList.remove("open");
      box.innerHTML = "";
      return;
    }
    box.innerHTML = matches.length
      ? matches
          .slice(0, 7)
          .map(
            p => `<a class="search-result-item" href="${root}${p.url}">
              <strong>${p.title}</strong><span>${p.category}</span><small>${p.desc}</small>
            </a>`
          )
          .join("")
      : `<div class="search-empty">لا توجد نتائج مطابقة لـ «${raw.trim()}»</div>`;
    box.classList.add("open");
  }

  // تفعيل البحث المباشر أثناء الكتابة وإغلاق القائمة عند النقر خارجها
  if (input) {
    input.addEventListener("input", () =>
      showResults(findMatches(input.value), input.value)
    );
    document.addEventListener("click", e => {
      if (!e.target.closest(".search-wrap") && box)
        box.classList.remove("open");
    });
  }

  // عند الضغط على زر البحث أو Enter: ينتقل مباشرة لأول نتيجة مطابقة
  if (form && input) {
    form.addEventListener("submit", e => {
      e.preventDefault(); // منع إعادة تحميل الصفحة
      const matches = findMatches(input.value);
      if (!input.value.trim()) {
        window.showToast?.("اكتب كلمة للبحث أولاً");
        input.focus();
      } else if (matches.length) {
        window.location.href = `${root}${matches[0].url}`;
      } else {
        window.showToast?.(`لا توجد نتيجة مطابقة لـ: ${input.value.trim()}`);
      }
    });
  }
})();
