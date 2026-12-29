// ---- Active nav link highlighting + smooth scroll ----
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

var sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
    var scrollPos = window.scrollY + 120;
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