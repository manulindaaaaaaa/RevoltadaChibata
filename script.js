
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('.toggle').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const target = document.querySelector(btn.dataset.target);
      if(target) target.style.display = target.style.display==='block'?'none':'block';
    });
  });
  const backTop = document.getElementById('backToTop');
  window.addEventListener('scroll',()=>{backTop.style.display=window.scrollY>300?'block':'none';});
  backTop.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});});
});

// Botão voltar ao topo
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Dark mode toggle
const darkModeToggle = document.getElementById("darkModeToggle");
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  // Troca ícone ☀️/🌙
  darkModeToggle.textContent = 
    document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});
