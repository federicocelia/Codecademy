document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector("header");
  const nav = document.getElementById("main-menu");
  const body = document.body;
  const toggleBtn = document.getElementById("menu-toggle");

  function updateNavPosition() {
    const headerBottom = header.offsetTop + header.offsetHeight;

    if (window.scrollY > headerBottom) {
      nav.classList.add("sidebar");
      body.classList.add("has-sidebar");
    } else {
      nav.classList.remove("sidebar");
      nav.classList.remove("open");
      body.classList.remove("has-sidebar");
    }
  }

  // Toggle sidebar open/close
  toggleBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });

  updateNavPosition();
  window.addEventListener("scroll", updateNavPosition);
});
