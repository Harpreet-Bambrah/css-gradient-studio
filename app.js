'use strict';

const presets = {
  midnight: { angle: 130, first: '#172554', firstStop: 0, second: '#06b6d4', secondStop: 100 },
  peach: { angle: 45, first: '#be185d', firstStop: 10, second: '#fdba74', secondStop: 90 },
  mint: { angle: 155, first: '#065f46', firstStop: 0, second: '#d1fae5', secondStop: 95 },
};

const controls = {
  angle: document.querySelector('#angle'),
  first: document.querySelector('#first'),
  firstStop: document.querySelector('#first-stop'),
  second: document.querySelector('#second'),
  secondStop: document.querySelector('#second-stop'),
};

const preview = document.querySelector('#preview');
const cssOutput = document.querySelector('#css-output');
const status = document.querySelector('#copy-status');
const presetButtons = document.querySelectorAll('[data-preset]');

function render() {
  const angle = controls.angle.value + '°';
  const first = controls.first.value;
  const second = controls.second.value;
  const firstStop = controls.firstStop.value + '%';
  const secondStop = controls.secondStop.value + '%';

  document.querySelector('#angle-value').value = angle;
  document.querySelector('#first-value').value = first;
  document.querySelector('#second-value').value = second;
  document.querySelector('#first-stop-value').value = firstStop;
  document.querySelector('#second-stop-value').value = secondStop;

  const gradient = 'linear-gradient(' + controls.angle.value + 'deg, ' +
    first + ' ' + firstStop + ', ' + second + ' ' + secondStop + ')';
  preview.style.backgroundImage = gradient;
  cssOutput.value = 'background: ' + gradient + ';';
  status.textContent = '';

  for (const button of presetButtons) {
    const preset = presets[button.dataset.preset];
    const matches = Object.entries(controls).every(([key, input]) => input.value === String(preset[key]));
    button.setAttribute('aria-pressed', String(matches));
  }
}

for (const input of Object.values(controls)) {
  input.addEventListener('input', () => {
    // Keep the stops in order, allowing them to meet for a hard edge.
    if (Number(controls.firstStop.value) > Number(controls.secondStop.value)) {
      if (input === controls.firstStop) {
        controls.firstStop.value = controls.secondStop.value;
      } else {
        controls.secondStop.value = controls.firstStop.value;
      }
    }
    render();
  });
}

for (const button of presetButtons) {
  button.addEventListener('click', () => {
    const preset = presets[button.dataset.preset];
    for (const [key, input] of Object.entries(controls)) {
      input.value = preset[key];
    }
    render();
  });
}

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(cssOutput.value);
    status.textContent = 'CSS copied.';
  } catch {
    cssOutput.focus();
    cssOutput.select();
    status.textContent = 'CSS selected. Use your device’s Copy command.';
  }
});

render();
