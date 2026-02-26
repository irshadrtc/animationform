const customCursor = document.getElementById("customCursor");
const btnYes = document.getElementById("btnYes");
const btnNo = document.getElementById("btnNo");

let isAnimating = false;
let animationFrameId = null;

// Track cursor position
document.addEventListener("mousemove", (e) => {
  customCursor.style.left = e.clientX + "px";
  customCursor.style.top = e.clientY + "px";

  // Check if cursor is near Yes button
  if (btnYes) {
    const btnRect = btnYes.getBoundingClientRect();
    const btnCenterX = btnRect.left + btnRect.width / 2;
    const btnCenterY = btnRect.top + btnRect.height / 2;
    const distance = Math.sqrt(
      (e.clientX - btnCenterX) ** 2 + (e.clientY - btnCenterY) ** 2
    );

    // Move button away if cursor is within 120px
    if (distance < 120) {
      const angle = Math.atan2(e.clientY - btnCenterY, e.clientX - btnCenterX);
      const newX = btnCenterX - Math.cos(angle) * 180;
      const newY = btnCenterY - Math.sin(angle) * 180;

      btnYes.style.left = Math.max(50, Math.min(window.innerWidth - 150, newX)) + "px";
      btnYes.style.top = Math.max(50, Math.min(window.innerHeight - 100, newY)) + "px";

      btnYes.classList.add("evasive");
    } else {
      btnYes.classList.remove("evasive");
    }
  }
});

document.addEventListener("mouseleave", () => {
  customCursor.style.opacity = "0";
});

document.addEventListener("mouseenter", () => {
  customCursor.style.opacity = "1";
});

// Initialize Yes button position
function initYesButton() {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  btnYes.style.left = centerX + 120 + "px";
  btnYes.style.top = centerY + "px";
}

// No button - disabled (not clickable)
// (No event listeners)

// Yes button click
if (btnYes) {
  btnYes.addEventListener("click", () => {
    alert("Great! You fixed the bug!");
    location.reload();
  });
}

// Initialize
window.addEventListener("load", () => {
  initYesButton();
});