const container = document.getElementById('bubble-container');
const bubbleCount = 20;

const colors = ['#ff4d6d', '#ffafcc', '#ffc300', '#90e0ef', '#caffbf', '#ffd6a5', '#9bf6ff'];

for (let i = 0; i < bubbleCount; i++) {
  const bubble = document.createElement('div');
  bubble.classList.add('bubble');

  const inner = document.createElement('div');
  inner.classList.add('bubble-inner');

  // Ukuran random
  const width = Math.random() * 30 + 20;  // 20px – 50px
  const height = Math.random() * 30 + 20; // 20px – 50px
  bubble.style.width = `${width}px`;
  bubble.style.height = `${height}px`;

  // Bentuk acak (kotak, lingkaran, oval)
  const borderRadius = Math.random() > 0.5 ? '50%' : `${Math.random() * 50}%`; // 50% untuk lingkaran
  bubble.style.borderRadius = borderRadius;

  // Warna random
  inner.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

  // Posisi horizontal acak
  bubble.style.left = `${Math.random() * 100}%`;

  // Animasi rise
  const riseDuration = Math.random() * 8 + 5;
  const riseDelay = Math.random() * 5;
  bubble.style.animationDuration = `${riseDuration}s`;
  bubble.style.animationDelay = `${riseDelay}s`;

  // Animasi spin
  const spinDuration = Math.random() * 5 + 3;
  const spinDirection = Math.random() > 0.5 ? 'reverse' : 'normal';
  inner.style.animationDuration = `${spinDuration}s`;
  inner.style.animationDirection = spinDirection;

  bubble.appendChild(inner);
  container.appendChild(bubble);
}
