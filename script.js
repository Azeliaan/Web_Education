// Mengambil elemen tombol menu
const menuToggle = document.getElementById("menu-toggle");

// Mengambil elemen navigasi
const navMenu = document.getElementById("nav-menu");

// Ketika tombol menu diklik
menuToggle.addEventListener("click", function () {

    // Mengaktifkan atau menonaktifkan class active
    navMenu.classList.toggle("active");

    // Memperbarui status aksesibilitas menu
    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Menutup menu setelah salah satu link diklik
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Menampilkan tahun secara otomatis
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


