document.documentElement.classList.add('js');
const menuToggle = document.querySelector('#menu-toggle');
const mainNav = document.querySelector('#main-nav');

function setMenu(isOpen) {
  mainNav.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
  menuToggle.textContent = isOpen ? '✕' : '☰';
}

menuToggle.addEventListener('click', () => {
  setMenu(!mainNav.classList.contains('open'));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

const form = document.querySelector('#booking-form');
const formStatus = document.querySelector('#form-status');
const dateInput = document.querySelector('#date');

const now = new Date();
const month = String(now.getMonth() + 1).padStart(2, '0');
const day = String(now.getDate()).padStart(2, '0');
const today = `${now.getFullYear()}-${month}-${day}`;
dateInput.min = today; 

function checkField(id, isValid, errorMessage) {
  document.querySelector(`#${id}-error`).textContent = isValid ? '' : errorMessage;
  return isValid;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const date = dateInput.value;
  const guests = Number(form.elements.guests.value);

  const isMonday = new Date(`${date}T12:00`).getDay() === 1;

  const nameOk = checkField('name', name.length >= 2, 'Entrez au moins 2 caractères.');
  const dateOk = checkField('date', date >= today && !isMonday,
    'Choisissez une date à venir (fermé le lundi).');
  const guestsOk = checkField('guests', Number.isInteger(guests) && guests >= 1 && guests <= 12,
    'Entrez un nombre entre 1 et 12.');

  if (!nameOk || !dateOk || !guestsOk) {
    formStatus.textContent = '';
    return;
  }

  const frenchDate = date.split('-').reverse().join('/');
  formStatus.textContent = `Merci ${name} ! Demande pour ${guests} personne(s) le ${frenchDate} (démonstration : rien n'est envoyé).`;
  form.reset();
});
