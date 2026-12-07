
// =========================
// スクロール時の表示アニメーション
// =========================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

// 各セクションを監視する
sections.forEach((section) => {
  section.classList.add("hidden");
  observer.observe(section);
});


// =========================
// ページ読み込み完了時の処理
// =========================

window.addEventListener("DOMContentLoaded", () => {
  console.log("NOIR PORTFOLIO is ready!");
});
