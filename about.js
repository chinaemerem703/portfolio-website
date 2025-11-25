// Mobile Menu Toggle
document.querySelector('.hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('active');
});

// Counter Animation
const counters = document.querySelectorAll('.count');
const speed = 200;

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / speed;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      updateCount();
    }
  }, { threshold: 0.5 });

  observer.observe(counter.parentElement);
});

// Skill Bar Animation on Scroll
const skillBars = document.querySelectorAll('.skill-fill');
const animateSkills = () => {
  skillBars.forEach(bar => {
    const width = bar.getAttribute('data-width');
    if (isElementInViewport(bar)) {
      bar.style.width = width + '%';
    }
  });
};

function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top >= 0 && rect.bottom <= window.innerHeight;
}

window.addEventListener('scroll', animateSkills);
window.addEventListener('load', animateSkills);