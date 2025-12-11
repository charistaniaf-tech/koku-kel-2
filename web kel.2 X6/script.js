// Tunggu hingga seluruh dokumen HTML selesai dimuat
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. NAVBAR SCROLL EFFECT ---
    const navbar = document.querySelector('.navbar');
    
    // Tambahkan kelas 'scrolled' saat halaman di-scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            // Setelah scroll 50px ke bawah, tambahkan latar belakang solid
            navbar.classList.add('bg-white', 'shadow-sm');
            navbar.classList.remove('bg-light'); // Hapus warna default
        } else {
            // Jika kembali ke atas, kembalikan ke latar belakang semi-transparan/ringan
            navbar.classList.remove('bg-white', 'shadow-sm');
            navbar.classList.add('bg-light');
        }
    });


    // --- 2. SMOOTH SCROLLING UNTUK LINK NAVIGASI ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Nonaktifkan perilaku default link
            e.preventDefault(); 
            
            // Dapatkan elemen tujuan
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Scroll ke elemen tujuan dengan efek halus (smooth)
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });


    // --- 3. FADE-IN ON SCROLL (Observer API) ---
    // Gunakan Intersection Observer untuk mendeteksi elemen saat masuk ke viewport
    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.2 // Trigger ketika 20% elemen terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Jika elemen masuk viewport, tambahkan kelas 'fade-in'
                entry.target.classList.add('visible');
                // Berhenti mengamati elemen setelah efek diterapkan
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Amati semua section dan card yang ingin diberi efek
    document.querySelectorAll('section, .feature-card').forEach(el => {
        el.style.opacity = '0'; // Sembunyikan elemen awal (akan diatur di CSS)
        el.style.transition = 'opacity 1s ease-out, transform 0.5s ease-out';
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

});
