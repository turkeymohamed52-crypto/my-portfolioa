// التفاعل عند الضغط على الروابط للتنقل السلس
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// إظهار رسالة ترحيب بسيطة في الـ Console للـ Developers
console.log("Welcome to Mohamed Turkey's Portfolio - MN Studio");