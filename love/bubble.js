const container = document.getElementById('bubble-container');
const bubbleCount = 30;
const emojis = ['🐨', '❤️'];

for (let i = 0; i < bubbleCount; i++) {
  const bubble = document.createElement('span');
  bubble.classList.add('bubble');

  const inner = document.createElement('span');
  inner.classList.add('content');
  inner.textContent = emojis[Math.floor(Math.random() * emojis.length)];

  const size = Math.random() * 40 + 20;
  inner.style.fontSize = `${size}px`;

  bubble.style.left = `${Math.random() * 100}%`;

  const riseDuration = Math.random() * 8 + 5;
  const riseDelay = Math.random() * 5;
  bubble.style.animationDuration = `${riseDuration}s`;
  bubble.style.animationDelay = `${riseDelay}s`;

  const spinDuration = Math.random() * 5 + 3;
  const spinDirection = Math.random() > 0.5 ? 'reverse' : 'normal';
  inner.style.animationDuration = `${spinDuration}s`;
  inner.style.animationDirection = spinDirection;

  bubble.appendChild(inner);
  container.appendChild(bubble);
}
