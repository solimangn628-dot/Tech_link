/* ==========================================================================
   demo.js — مثال تفاعلي خاص بصفحة درس JavaScript
   يحسب عدد نقرات الزر ويعرض النتيجة مباشرة للمستخدم.
   ========================================================================== */

const jsDemoBtn = document.querySelector("#jsDemoBtn");
const jsDemoOutput = document.querySelector("#jsDemoOutput");
let clickCount = 0;

if (jsDemoBtn && jsDemoOutput) {
  jsDemoBtn.addEventListener("click", () => {
    clickCount++;
    jsDemoOutput.textContent =
      "تم تنفيذ JavaScript بنجاح! عدد النقرات: " + clickCount;
  });
}
