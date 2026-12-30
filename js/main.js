// ---- Smooth scroll for nav links ----
var navLinks = document.querySelectorAll('nav a');

navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ---- Active nav highlighting ----
var sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    var scrollPos = window.scrollY + 140;
    sections.forEach(function(section) {
        var top = section.offsetTop;
        var bottom = top + section.offsetHeight;
        var link = document.querySelector('nav a[href="#' + section.id + '"]');
        if (!link) return;
        if (scrollPos >= top && scrollPos < bottom) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// ---- Scroll reveal ----
var reveals = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(function(el) { observer.observe(el); });
} else {
    reveals.forEach(function(el) { el.classList.add('visible'); });
}

// ---- Dark mode toggle ----
var toggle = document.createElement('button');
toggle.id = 'theme-toggle';
toggle.textContent = 'Dark mode';
document.body.appendChild(toggle);

toggle.addEventListener('click', function() {
    document.body.classList.toggle('dark');
    toggle.textContent = document.body.classList.contains('dark') ? 'Light mode' : 'Dark mode';
});

// ---- Back to top button ----
var backBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
        backBtn.classList.add('show');
    } else {
        backBtn.classList.remove('show');
    }
});

backBtn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Typing animation ----
var typingEl = document.getElementById('typing-text');
var phrases = ['Web Developer', 'English Teacher', 'Full-Stack Builder', 'Problem Solver'];
var phraseIndex = 0;
var charIndex = 0;
var isDeleting = false;

function typeLoop() {
    var current = phrases[phraseIndex];

    if (!isDeleting) {
        typingEl.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
            isDeleting = true;
            setTimeout(typeLoop, 1500);
            return;
        }
        setTimeout(typeLoop, 80);
    } else {
        typingEl.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }
        setTimeout(typeLoop, 40);
    }
}

if (typingEl) typeLoop();

// ---- Project filter tabs ----
var filterBtns = document.querySelectorAll('.filter-btn');
var projects = document.querySelectorAll('.project');

filterBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        filterBtns.forEach(function(b) { b.classList.remove('active'); });
        this.classList.add('active');

        var filter = this.getAttribute('data-filter');

        projects.forEach(function(project) {
            var category = project.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                project.classList.remove('hidden');
            } else {
                project.classList.add('hidden');
            }
        });
    });
});

// ---- Contact form (mailto) ----
var contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var name = this.name.value;
        var email = this.email.value;
        var message = this.message.value;

        var subject = encodeURIComponent('Portfolio Contact from ' + name);
        var body = encodeURIComponent(
            'Name: ' + name + '\n' +
            'Email: ' + email + '\n\n' +
            message
        );

        window.location.href = 'mailto:cedrickokwara@gmail.com?subject=' + subject + '&body=' + body;
    });
}