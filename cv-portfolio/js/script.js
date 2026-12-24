const themeToggle = document.querySelector('#theme-toggle');

function applyTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  themeToggle.textContent = isDark ? 'Mode clair' : 'Mode sombre';
}
applyTheme(localStorage.getItem('theme') === 'dark');

themeToggle.addEventListener('click', () => {
  const isDark = !document.body.classList.contains('dark');
  applyTheme(isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

const backToTop = document.querySelector('#back-to-top');

window.addEventListener('scroll', () => {
  backToTop.hidden = window.scrollY < 300;
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); 
    }
  });
});

document.querySelectorAll('.section').forEach((section) => {
  section.classList.add('reveal');
  observer.observe(section);
});

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

function checkField(id, isValid, errorMessage) {
  document.querySelector(`#${id}-error`).textContent = isValid ? '' : errorMessage;
  return isValid;
}

form.addEventListener('submit', (event) => {
  event.preventDefault(); 

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const emailFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

  const nameOk = checkField('name', name.length >= 2, 'Entrez au moins 2 caractères.');
  const emailOk = checkField('email', emailFormat.test(email), 'Entrez une adresse e-mail valide.');
  const messageOk = checkField('message', message.length >= 10, 'Entrez au moins 10 caractères.');

  if (!nameOk || !emailOk || !messageOk) {
    formStatus.textContent = '';
    return;
  }

  const subject = encodeURIComponent(`Message de ${name}`);
  const body = encodeURIComponent(`${message}\n\nRépondre à : ${email}`);
  window.location.href = `mailto:bchiniayat@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = 'Votre messagerie va s’ouvrir pour envoyer le message.';
});
