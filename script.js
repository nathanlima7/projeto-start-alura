const messages = [
  "Hello world!",
  "Olá Mundo!",
  "Hola Mundo!"
];

document.addEventListener('DOMContentLoaded', () => {
  const messageEl = document.getElementById('message');
  const button = document.getElementById('toggleButton');

 
  let idx = 0;
  messageEl.textContent = messages[idx];

 
  button.addEventListener('click', () => {
    idx = (idx + 1) % messages.length;
    messageEl.textContent = messages[idx];

    const pressed = button.getAttribute('aria-pressed') === 'true';
    button.setAttribute('aria-pressed', String(!pressed));
  });
});
