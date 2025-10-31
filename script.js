
// ==========================
// CREATE NAVBAR STRUCTURE
// ==========================

const nav = document.createElement('nav');
document.body.style.margin = '0';
document.body.style.fontFamily = 'sans-sarif';
document.body.style.background = '#e8f0f8';

// Navbar Styling

Object.assign(nav.style, {
  width: '100%',
  height: '70px',
  background: '#fff',
  display:  'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding:  '0 2rem',
  position: 'fixed',
  top:  '0',
  left: '0',
  zindex: '1000',
  boxShadow:  '0 2px 5px rgba(0, 0, 0, 0.1)'
});

// Logo

const logo = document.createElement('h1');
logo.innerHTML = 'Coding <span style="color: #4aa3df">Addict</span>';
logo.style.margin = '0';
logo.style.fontSize = '1.5rem';
nav.appendChild(logo);

// Navbar Links

const navLinks = document.createElement('ul');
navLinks.style.display = 'flex';
navLinks.style.listStyle = 'none';
navLinks.style.gap = '1.8rem';
navLinks.style.margin = '0';
navLinks.style.padding = '0';

const pages = ['Home', 'About', 'Project', 'Contact'];
pages.forEach((page) => {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.textContent = page;
  a.href = '#';
  Object.assign(a.style, {
    textDecoration: 'none',
    color:  '#333',
    fontWeight: '500',
    fontSize: '1rem',
    letterSpacing: '1px'
  })
  li.appendChild(a);
  navLinks.appendChild(li);
});
nav.appendChild(navLinks)

// Social Icons

const icons = document.createElement('div');
icons.style.display = 'flex';
icons.style.gap = '1rem';
const iconList = [
  '<i class="fa-brands fa-facebook"></i>',
  '<i class="fa-brands fa-twitter"></i>',
  '<i class="fa-brands fa-behance"></i>',
  '<i class="fa-brands fa-linkedin"></i>',
  '<i class="fa-solid fa-gem"></i>'
];
iconList.forEach((emoji) => {
  const span = document.createElement('span');
  span.innerHTML = emoji;
  span.style.fontSize = '1.2rem';
  span.style.cursor = 'pointer';
  span.style.color = '#4aa3df';
  icons.appendChild(span);
});
nav.appendChild(icons);

// Hamburger Button

const hamburger = document.createElement('button');
hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
Object.assign(hamburger.style, {
  fontSize: '1.5rem',
  border: 'none',
  background: 'transparent',
  cursor: 'pointer',
  display: 'none'
});
nav.appendChild(hamburger);

// Side Menu (for Mobile)

const sideMenu = document.createElement('div');
Object.assign(sideMenu.style, {
  position: 'fixed',
  top: '0',
  left: '250px',
  width: '250px',
  height: '100vh',
  background: '#fff',
  boxShadow: '2px 0 10px rgba(0, 0, 0, 0.2)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '1.5rem',
  transition: 'left 0.3s ease',
  zindex: '999'
});
pages.forEach((page) => {
  const a = document.createElement('a');
  a.textContent = page;
  a.href = '#';
  a.style.textDecoration = 'none';
  a.style.color = '#333';
  a.style.fontSize = '1.2rem';
  sideMenu.appendChild(a)
});
document.body.appendChild(sideMenu);

// Append navbar

document.body.appendChild(nav);

// Functionality

let open = false;
hamburger.addEventListener('click', () => {
  if (!open) {
    sideMenu.style.left = '0';
    hamburger.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    open = true;
  } else {
    sideMenu.style.left = '-250px';
    hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
    open = false;
  }
});

// Responsive Behavior

function handelResize() {
  if (window.innerWidth < 768) {
    navLinks.style.display = 'none';
    icons.style.display = 'none';
    hamburger.style.display = 'block';
  } else {
    navLinks.style.display = 'flex';
    icons.style.display = 'flex';
    hamburger.style.display = 'none';
    sideMenu.style.left = '-250px';
    hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
    open = false;
  }
}

window.addEventListener('resize', handelResize);
handelResize();























