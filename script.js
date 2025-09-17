const menuIcon = document.getElementById('menu-icon');
const navLinks = document.querySelector('.nav-links');

// Toggle mobile menu on click
menuIcon.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// OPTIONAL: Close menu when any link is clicked (on mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});
