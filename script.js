document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("deployBtn");
  const msg = document.getElementById("message");

  btn.addEventListener("click", () => {
    const time = new Date().toLocaleTimeString();
    msg.textContent = `Deployment verified at ${time}`;
    msg.style.color = "#0073bb";
  });
});
