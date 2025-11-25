// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;

function setTheme(theme) {
  body.dataset.theme = theme;
  localStorage.setItem('theme', theme);
  themeToggle.innerHTML = theme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
  const currentTheme = body.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(currentTheme);
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Typed text effect (home page)
if (document.querySelector('.typed-text')) {
  function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    type();
  }
  typeWriter(document.querySelector('.typed-text'), 'Frontend Developer & Warehouse Manager');
}

// Skill bar animations
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const skills = entry.target.querySelectorAll('.skill');
      skills.forEach((skill, index) => {
        const bar = skill.querySelector('.skill-level');
        const percent = bar.dataset.percent;
        setTimeout(() => {
          skill.classList.add('visible');
          bar.style.width = `${percent}%`;
        }, index * 200);
      });
    }
  });
}, { threshold: 0.3 });

const skillsContainer = document.querySelector('.skills-container');
if (skillsContainer) {
  skillObserver.observe(skillsContainer);
}



// Project modals
if (document.querySelector('.project-grid')) {
  document.querySelectorAll('.project-card a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const modal = document.getElementById('projectModal');
      const modalContent = document.querySelector('.modal-content p');
      modalContent.textContent = link.parentElement.querySelector('p').textContent + '\n\nFull details coming soon!';
      modal.style.display = 'block';
    });
  });

  const modal = document.getElementById('projectModal');
  const closeModal = document.querySelector('.close');
  closeModal.addEventListener('click', () => { modal.style.display = 'none'; });
  window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
}

// Recommendation Slider
if (document.querySelector('.rec-container')) {
  const track = document.querySelector('.rec-track');
  const cards = document.querySelectorAll('.rec-card');
  const prevBtn = document.querySelector('.rec-prev');
  const nextBtn = document.querySelector('.rec-next');
  const counter = document.querySelector('.rec-counter');
  let currentIndex = 0;
  const cardsPerView = window.innerWidth > 1024 ? 3 : window.innerWidth > 768 ? 2 : 1;
  const totalSets = Math.ceil(cards.length / cardsPerView);

  function updateSlider() {
    const offset = -(currentIndex * (100 / cardsPerView));
    track.style.transform = `translateX(${offset}%)`;
    counter.textContent = `${currentIndex + 1}/${totalSets}`;
  }

  nextBtn.addEventListener('click', () => {
    if (currentIndex < totalSets - 1) {
      currentIndex++;
      updateSlider();
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });

  // Auto-slide every 6s
  setInterval(() => {
    currentIndex = (currentIndex + 1) % totalSets;
    updateSlider();
  }, 6000);

  // Update on resize
  window.addEventListener('resize', () => {
    updateSlider();
  });

  updateSlider();
}

// Form submission (placeholder)
if (document.querySelector('.contact form')) {
  document.querySelector('.contact form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent! I’ll get back to you soon. 🚀');
  });
}