const bgWrap = document.getElementById("bgWrap");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");

// 배경 이미지 클릭 → 팝업 열기
bgWrap.addEventListener("click", () => {
    overlay.classList.add("open");
});

// 닫기 버튼 → 닫기
closeBtn.addEventListener("click", () => {
    overlay.classList.remove("open");
});

// 팝업 배경 클릭하면 닫기
overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
        overlay.classList.remove("open");
    }
});

// ESC 눌러서 닫기
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        overlay.classList.remove("open");
    }
});
