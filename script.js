const form = document.getElementById('converterForm');
const temperatureInput = document.getElementById('temperatureInput');
const inputUnit = document.getElementById('inputUnit');
const message = document.getElementById('message');
const celsiusResult = document.getElementById('celsiusResult');
const fahrenheitResult = document.getElementById('fahrenheitResult');
const kelvinResult = document.getElementById('kelvinResult');
const themeBtn = document.getElementById('themeBtn');

function formatValue(value) {
  return Number(value.toFixed(2)).toString();
}

function convertTemperature(event) {
  event.preventDefault();
  message.textContent = '';

  const rawValue = temperatureInput.value.trim();
  if (rawValue === '' || !Number.isFinite(Number(rawValue))) {
    showError('Please enter a valid numeric temperature.');
    return;
  }

  const value = Number(rawValue);
  const unit = inputUnit.value;
  let celsius;

  if (unit === 'C') celsius = value;
  else if (unit === 'F') celsius = (value - 32) * 5 / 9;
  else celsius = value - 273.15;

  // Absolute zero is the lowest physically possible temperature.
  if (celsius < -273.15 - 1e-10) {
    showError('Temperature cannot be below absolute zero (−273.15°C).');
    clearResults();
    return;
  }

  const kelvin = Math.max(0, celsius + 273.15);
  const fahrenheit = (celsius * 9 / 5) + 32;

  celsiusResult.textContent = formatValue(celsius);
  fahrenheitResult.textContent = formatValue(fahrenheit);
  kelvinResult.textContent = formatValue(kelvin);
}

function showError(text) {
  message.textContent = text;
}

function clearResults() {
  celsiusResult.textContent = '—';
  fahrenheitResult.textContent = '—';
  kelvinResult.textContent = '—';
}

form.addEventListener('submit', convertTemperature);

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const darkModeOn = document.body.classList.contains('dark');
  themeBtn.textContent = darkModeOn ? '☀️' : '🌙';
  themeBtn.setAttribute('aria-label', darkModeOn ? 'Switch to light mode' : 'Switch to dark mode');
});

// Clear old validation feedback when the user edits the value.
temperatureInput.addEventListener('input', () => {
  message.textContent = '';
});
