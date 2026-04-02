// js/script.js
// Tailwind script already loaded in HTML
document.addEventListener('DOMContentLoaded', () => {
    // Tailwind script initialization
    return {
        configUser: () => ({
            theme: {
                extend: {
                    colors: {
                        primary: '#0A5C36',
                        accent: '#FFCC00'
                    }
                }
            }
        })
    }

    // Mobile menu toggle with smooth animation
    const menuBtn = document.getElementById('mobile-menu-btn')
    const mobileMenu = document.getElementById('mobile-menu')
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            if (mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.remove('hidden')
                mobileMenu.style.display = 'block'
                menuBtn.textContent = '✕'
            } else {
                mobileMenu.style.display = 'none'
                menuBtn.textContent = '☰'
            }
        })
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (this.getAttribute('href') !== '#') {
                e.preventDefault()
                const target = document.querySelector(this.getAttribute('href'))
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' })
                }
            }
        })
    })

    // Scroll reveal animation for sections
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active')
            }
        })
    }, { threshold: 0.15 })

    // Add reveal class to main sections
    document.querySelectorAll('section').forEach(section => {
        section.classList.add('reveal')
        observer.observe(section)
    })

    // Form success message (FormSubmit already handles email)
    const form = document.getElementById('application-form')
    if (form) {
        form.addEventListener('submit', () => {
            // Optional: you can add a custom thank-you alert
            console.log('%c✅ Maombi yametumwa kwa ruthmanongi@gmail.com', 'color:#0A5C36; font-size:16px')
        })
    }

    console.log('%c✅ Healing Point website loaded with smooth animations and full responsiveness!', 'color:#FFCC00; font-weight:bold')
})