import { handleMessage } from './chat.js';

export function renderUI() {
  const app = document.querySelector('#app');

  app.innerHTML = `
    <div id="hero">
      <img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"/>
      <h1>Glow Studio ✨</h1>
    </div>

    <div id="chat"></div>

    <input id="input" placeholder="Type here..." />
    <button id="send">Send</button>

    <div>
      <button class="quick">buzz cut</button>
      <button class="quick">1 blade</button>
      <button class="quick">regular cut</button>
    </div>
  `;

  const input = document.getElementById('input');
  const chat = document.getElementById('chat');
  const hero = document.getElementById('hero');

  function sendMessage(text) {
    hero.style.display = 'none';

    chat.innerHTML += `<p><b>You:</b> ${text}</p>`;

    const reply = handleMessage(text);
    chat.innerHTML += `<p><b>Bot:</b> ${reply}</p>`;
  }

  document.getElementById('send').onclick = () => {
    sendMessage(input.value);
    input.value = '';
  };

  document.querySelectorAll('.quick').forEach(btn => {
    btn.onclick = () => sendMessage(btn.innerText);
  });
}