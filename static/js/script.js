document.addEventListener("DOMContentLoaded", () => {

    /* MOBILE NAV TOGGLE */
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    /* SMOOTH SCROLLING */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70; // Account for navbar height
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* NAVBAR SCROLL EFFECT */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    /* PARTICLES BACKGROUND */
    particlesJS("particles-js", {
      particles: {
        number: { value: 80 },
        color: { value: "#38bdf8" },
        size: { value: 3 },
        move: { enable: true, speed: 2 }
      },
      interactivity: {
        events: {
          onhover: { enable: true, mode: "repulse" },
          onclick: { enable: true, mode: "push" }
        }
      }
    });
    const roles = [
      "BTech IT Student",
      "Python Developer",
      "AI Enthusiast",
      "Problem Solver",
      "Portfolio Builder"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    const typing = document.getElementById("typing");

    function type() {
        if (charIndex < roles[roleIndex].length) {
            typing.textContent += roles[roleIndex][charIndex];
            charIndex++;
            setTimeout(type, 100);
        } else {
            setTimeout(erase, 1800);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typing.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 50);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, 500);
        }
    }

    type();

    /* SCROLL REVEAL */
    window.addEventListener("scroll", () => {
        document.querySelectorAll(".reveal").forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) {
                el.classList.add("active");
            }
        });
        
        // Animate skill bars when in view
        animateSkillBars();
    });

    /* SKILL BAR ANIMATION */
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const rect = bar.getBoundingClientRect();
            if (rect.top < window.innerHeight - 50 && !bar.classList.contains('animated')) {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
                bar.classList.add('animated');
            }
        });
    }

    // Initial check for skill bars on page load
    setTimeout(animateSkillBars, 500);

});
