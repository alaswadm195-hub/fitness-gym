
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

// ===== Change Navbar Background on Scroll =====
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});
});

// ===== Reveal Elements on Scroll =====
const revealSections = document.querySelectorAll('.reveal, .about-container');

window.addEventListener('scroll', () => {
  revealSections.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});


// ===== Reveal Elements on Scroll =====
const reveals = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
};



// ===== Contact Form Message (Web3Forms) =====
const form = document.getElementById('contactForm');
const msg = document.querySelector('.msg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    });

    if (response.ok) {
      msg.textContent = " Message sent successfully!";
      msg.style.color = "#00ff7f";
      form.reset();
    } else {
      msg.textContent = " Something went wrong!";
      msg.style.color = "red";
    }
  } catch (error) {
    msg.textContent = " Please check your connection.";
    msg.style.color = "orange";
  }
});


window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);