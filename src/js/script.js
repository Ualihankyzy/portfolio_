  window.addEventListener('scroll', function () {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });



function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("show");
}
