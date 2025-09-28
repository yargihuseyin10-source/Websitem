
// Ödeme formu
function submitPayment(e) {
  e.preventDefault();
  alert("✅ Ödeme işlemi başarıyla simüle edildi!");
}
// Menü hover animasyonu
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("header nav a");
  navLinks.forEach(link => {
    link.addEventListener("mouseover", () => link.style.transform = "scale(1.1)");
    link.addEventListener("mouseout", () => link.style.transform = "scale(1)");
  });
});
