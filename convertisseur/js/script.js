
const units = {
  length: {
    'Millimètre (mm)': 0.001,
    'Centimètre (cm)': 0.01,
    'Mètre (m)': 1,
    'Kilomètre (km)': 1000
  },
  mass: {
    'Milligramme (mg)': 0.001,
    'Gramme (g)': 1,
    'Kilogramme (kg)': 1000,
    'Tonne (t)': 1000000
  }
};

const temperatures = {
  'Celsius (°C)': {
    toCelsius: (value) => value,
    fromCelsius: (value) => value
  },
  'Fahrenheit (°F)': {
    toCelsius: (value) => (value - 32) * 5 / 9,
    fromCelsius: (value) => value * 9 / 5 + 32
  },
  'Kelvin (K)': {
    toCelsius: (value) => value - 273.15,
    fromCelsius: (value) => value + 273.15
  }
};

const category = document.querySelector('#category');
const input = document.querySelector('#value');
const fromSelect = document.querySelector('#from');
const toSelect = document.querySelector('#to');
const swapButton = document.querySelector('#swap');
const error = document.querySelector('#error');
const result = document.querySelector('#result');

function fillUnits() {
  const names = Object.keys(category.value === 'temperature' ? temperatures : units[category.value]);

  [fromSelect, toSelect].forEach((select) => {
    select.replaceChildren(...names.map((name) => new Option(name, name)));
  });

  toSelect.selectedIndex = 1; 
}

function convert(value, from, to) {
  if (category.value === 'temperature') {
    return temperatures[to].fromCelsius(temperatures[from].toCelsius(value));
  }
  return value * units[category.value][from] / units[category.value][to];
}

function showResult() {
  const text = input.value.trim().replace(',', '.'); 
  const value = Number(text);
  result.textContent = '—';
  error.textContent = '';

  if (text === '') {
    error.textContent = 'Entrez une valeur.';
  } else if (!Number.isFinite(value)) {
    error.textContent = 'La valeur doit être un nombre.';
  } else {
    const converted = Number(convert(value, fromSelect.value, toSelect.value).toFixed(10));
    const rounded = converted.toLocaleString('fr-FR', { maximumSignificantDigits: 8 });
    result.textContent = `${rounded} ${toSelect.value}`;
  }
}

category.addEventListener('change', () => {
  fillUnits();
  showResult();
});

input.addEventListener('input', showResult);
fromSelect.addEventListener('change', showResult);
toSelect.addEventListener('change', showResult);

swapButton.addEventListener('click', () => {
  const oldFrom = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = oldFrom;
  showResult();
});

fillUnits();
