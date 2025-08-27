// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Typing effect
(function typingEffect(){
  const el = document.getElementById('typing');
  const roles = [
    'Frontend Developer',
    'Backend Developer',
    'UI & UX Designer',
    'Graphic Designer'
  ];
  const speed = 70;
  const hold = 1200;
  let idx = 0;

  function typeText(text, i=0){
    if(i <= text.length){
      el.textContent = text.slice(0, i);
      setTimeout(() => typeText(text, i+1), speed);
    } else {
      setTimeout(() => eraseText(text, text.length), hold);
    }
  }

  function eraseText(text, i){
    if(i >= 0){
      el.textContent = text.slice(0, i);
      setTimeout(() => eraseText(text, i-1), 40);
    } else {
      idx = (idx + 1) % roles.length;
      typeText(roles[idx]);
    }
  }

  typeText(roles[idx]);
})();

// Horizontal marquee ticker
(function marquee(){
  const container = document.getElementById('ticker');
  let x = 0;
  function tick(){
    x -= 0.5; if(x <= -container.scrollWidth/2) x = 0;
    container.style.transform = `translateX(${x}px)`;
    requestAnimationFrame(tick);
  }
  tick();
})();

// Simple matrix-style background
(function matrixBg(){
  const c = document.getElementById('bg-matrix');
  const ctx = c.getContext('2d');
  function resize(){ c.width = window.innerWidth; c.height = window.innerHeight; }
  resize(); window.addEventListener('resize', resize);

  const chars = '01<>/{}[]#$%&*+=-';
  const fontSize = 14;
  let columns = Math.floor(c.width / fontSize);
  let drops = Array(columns).fill(1);

  function draw(){
    ctx.fillStyle = 'rgba(10,15,20,0.08)';
    ctx.fillRect(0,0,c.width,c.height);
    ctx.fillStyle = '#16f2a5';
    ctx.font = fontSize + 'px monospace';
    for(let i=0; i<drops.length; i++){
      const text = chars[Math.floor(Math.random()*chars.length)];
      ctx.fillText(text, i*fontSize, drops[i]*fontSize);
      if(drops[i]*fontSize > c.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// Portfolio slider data
const projects = [
  {
    title: 'Travenext Travel App',
    desc: 'Designed a travel booking and exploration app prototype with user-friendly navigation and interactive features for Sri Lankan beach destinations.',
    image: 'assets/img/Projects/Screenshot 2025-08-26 113206.png',
    tags: ['UI/UX Design', 'Travel App', 'Figma']
  },
  {
    title: 'Music Platform Interface',
    desc: 'Created a modern music platform interface with clean layouts and engaging visuals to enhance user experience.',
    image: 'assets/img/Projects/Music page.png',
    tags: ['UI/UX Design', 'Music App', 'Interface Design']
  },
  {
    title: 'Personal Portfolio Website',
    desc: 'Built and deployed a responsive portfolio website to showcase technical projects and skills. Utilized HTML, CSS, and JavaScript for clean UI and mobile-friendly design.',
    image: 'assets/img/Projects/Screenshot 2025-08-26 114312.png',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design']
  }
];

let current = 0;
const img = document.getElementById('projectImage');
const titleEl = document.getElementById('projectTitle');
const descEl = document.getElementById('projectDesc');
const tagsEl = document.getElementById('projectTags');

function renderProject(){
  const p = projects[current];
  img.src = p.image; titleEl.textContent = p.title; descEl.textContent = p.desc;
  tagsEl.innerHTML = '';
  p.tags.forEach(t => {
    const span = document.createElement('span');
    span.className = 'badge text-bg-dark border border-teal-400/40';
    span.textContent = t;
    tagsEl.appendChild(span);
  });
}

document.getElementById('prevProject').addEventListener('click', () => {
  current = (current - 1 + projects.length) % projects.length; renderProject();
});

document.getElementById('nextProject').addEventListener('click', () => {
  current = (current + 1) % projects.length; renderProject();
});

renderProject();

// Contact form demo
function sendMessage(){
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if(!name || !email || !message) return;
  alert(`Thanks ${name}! Your message was queued.`);
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('message').value = '';
}

// Mobile Menu Toggle
(function mobileMenu(){
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const menuClose = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMenu() {
    mobileMenu.classList.toggle('translate-x-full');
    mobileMenu.classList.toggle('translate-x-0');
  }

  menuToggle.addEventListener('click', toggleMenu);
  menuClose.addEventListener('click', toggleMenu);

  // Close menu when a nav link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', toggleMenu);
  });
})();


