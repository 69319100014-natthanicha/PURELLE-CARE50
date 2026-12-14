document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-menu a');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. Sticky Navbar Shadow on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Order / Promotion Modal Interaction
    const orderModal = document.getElementById('orderModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const orderButtons = document.querySelectorAll('.order-btn');
    const selectedItemText = document.getElementById('selectedItemText');
    const inquiryForm = document.getElementById('inquiryForm');

    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.getAttribute('data-product');
            selectedItemText.textContent = productName;
            orderModal.classList.add('active');
        });
    });

    const closeModal = () => {
        orderModal.classList.remove('active');
    };

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // ปิด Modal เมื่อคลิกพื้นที่พื้นหลังด้านนอก
    if (orderModal) {
        orderModal.addEventListener('click', (e) => {
            if (e.target === orderModal) {
                closeModal();
            }
        });
    }

    // จัดการเมื่อส่งฟอร์ม
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('customerName').value.trim();
            const contact = document.getElementById('customerContact').value.trim();
            const item = selectedItemText.textContent;

            alert(`ขอบคุณคุณ ${name}!\nเราได้รับข้อมูลความสนใจ "${item}" เรียบร้อยแล้ว\nแอดมินจะติดต่อกลับไปที่ ${contact} โดยเร็วที่สุดครับ`);
            
            inquiryForm.reset();
            closeModal();
        });
    }

    // 4. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 80) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // เรียกทำงานครั้งแรกตอนโหลดหน้าเว็บ
});