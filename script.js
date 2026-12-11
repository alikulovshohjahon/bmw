AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60
});

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

const tabBtns = document.querySelectorAll('.tab-btn');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fleetSection = document.getElementById('fleet');
    fleetSection.scrollIntoView({ behavior: 'smooth' });
});

const nextFleetBtn = document.getElementById('nextFleet');
const fleetGrid = document.getElementById('fleetGrid');

nextFleetBtn.addEventListener('click', () => {
    const firstCard = fleetGrid.firstElementChild;
    fleetGrid.appendChild(firstCard);
});