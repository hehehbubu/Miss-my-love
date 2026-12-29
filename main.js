/* ===== Bubu & Dudu Miss U - Super Dynamic JS ===== */

// Random Miss U messages
const missuMessages = [
  { text: "I miss your warm hugs and silly laughs so much...", from: "— Dudu 🐻" },
  { text: "Even the stars look lonelier without you by my side ✨", from: "— Bubu 🐼" },
  { text: "My heart does a little dance every time I think of you 💕", from: "— Dudu 🐻" },
  { text: "Counting the days until I can snuggle you again...", from: "— Bubu 🐼" },
  { text: "You make ordinary days feel like the sweetest adventures", from: "— Dudu 🐻" },
  { text: "I saved you the last cookie... and all my love 🍪", from: "— Bubu 🐼" },
  { text: "Distance means nothing when someone means everything", from: "— Both 💕" },
  { text: "Missing you is my heart's favorite (and only) hobby", from: "— Dudu 🐻" },
  { text: "Come back soon, my favorite person in the whole world 🌸", from: "— Bubu 🐼" },
  { text: "I whisper 'I miss you' to the moon every night", from: "— Dudu 🐻" },
  { text: "Your smile is my favorite notification 💌", from: "— Bubu 🐼" },
  { text: "Even when we're apart, you're still my home", from: "— Both 🏠" }
];

const cuteEmojis = ['💕', '💗', '💓', '💞', '💖', '✨', '🌸', '🐰', '🐻', '🐼', '☁️', '🌙', '⭐', '🦋', '🍀'];

// Create floating particles
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  setInterval(() => {
    if (document.hidden) return;
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = cuteEmojis[Math.floor(Math.random() * cuteEmojis.length)];
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (6 + Math.random() * 8) + 's';
    p.style.fontSize = (14 + Math.random() * 16) + 'px';
    container.appendChild(p);
    setTimeout(() => p.remove(), 14000);
  }, 700);
}

// Cursor heart trail
let lastHeart = 0;
document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastHeart < 80) return;
  lastHeart = now;

  const heart = document.createElement('div');
  heart.className = 'cursor-heart';
  heart.textContent = Math.random() > 0.5 ? '♡' : '💕';
  heart.style.left = e.clientX + 'px';
  heart.style.top = e.clientY + 'px';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 800);
});

// Click sparkles
document.addEventListener('click', (e) => {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const s = document.createElement('div');
      s.className = 'sparkle';
      s.textContent = ['✨', '💫', '⭐', '💕'][Math.floor(Math.random() * 4)];
      s.style.left = (e.clientX + (Math.random() - 0.5) * 60) + 'px';
      s.style.top = (e.clientY + (Math.random() - 0.5) * 60) + 'px';
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 700);
    }, i * 50);
  }
});

// Rotate miss-u message
function initMissuBox() {
  const textEl = document.getElementById('missu-text');
  const fromEl = document.getElementById('missu-from');
  if (!textEl) return;

  let idx = 0;
  function showNext() {
    textEl.style.opacity = 0;
    setTimeout(() => {
      const msg = missuMessages[idx];
      textEl.textContent = msg.text;
      if (fromEl) fromEl.textContent = msg.from;
      textEl.style.opacity = 1;
      idx = (idx + 1) % missuMessages.length;
    }, 400);
  }
  showNext();
  setInterval(showNext, 4500);
}

// Character click reactions
function initCharacters() {
  document.querySelectorAll('.character').forEach(char => {
    char.addEventListener('click', () => {
      char.style.transform = 'scale(1.25) rotate(8deg)';
      setTimeout(() => {
        char.style.transform = '';
      }, 400);

      // Little heart burst near character
      const rect = char.getBoundingClientRect();
      for (let i = 0; i < 6; i++) {
        const h = document.createElement('div');
        h.className = 'burst-heart';
        h.textContent = '💕';
        h.style.left = (rect.left + rect.width / 2) + 'px';
        h.style.top = (rect.top + rect.height / 2) + 'px';
        const angle = (i / 6) * Math.PI * 2;
        h.style.setProperty('--tx', Math.cos(angle) * 80 + 'px');
        h.style.setProperty('--ty', Math.sin(angle) * 80 + 'px');
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 1200);
      }
    });
  });
}

// Hug page logic
function initHug() {
  const btn = document.getElementById('hug-btn');
  const counter = document.getElementById('hug-count');
  if (!btn) return;

  let count = parseInt(localStorage.getItem('hugCount') || '0');
  if (counter) counter.textContent = count;

  btn.addEventListener('click', (e) => {
    count++;
    localStorage.setItem('hugCount', count);
    if (counter) counter.textContent = count;

    // Big burst
    const rect = btn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < 18; i++) {
      const h = document.createElement('div');
      h.className = 'burst-heart';
      h.textContent = ['💕', '💗', '💓', '💞', '💖', '✨'][Math.floor(Math.random() * 6)];
      h.style.left = cx + 'px';
      h.style.top = cy + 'px';
      h.style.fontSize = (18 + Math.random() * 18) + 'px';
      const angle = (i / 18) * Math.PI * 2 + Math.random() * 0.3;
      const dist = 80 + Math.random() * 120;
      h.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
      h.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1200);
    }

    // Screen flash of cuteness
    btn.style.transform = 'scale(0.9)';
    setTimeout(() => btn.style.transform = '', 150);
  });
}

// Notes page
function initNotes() {
  const form = document.getElementById('note-form');
  const list = document.getElementById('notes-list');
  if (!form || !list) return;

  // Load saved notes
  let notes = JSON.parse(localStorage.getItem('missuNotes') || '[]');
  notes.forEach(n => addNoteBubble(n.text, n.from));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('note-input');
    const fromSelect = document.getElementById('note-from');
    const text = input.value.trim();
    if (!text) return;

    const from = fromSelect.value;
    notes.unshift({ text, from, time: Date.now() });
    if (notes.length > 30) notes.pop();
    localStorage.setItem('missuNotes', JSON.stringify(notes));

    addNoteBubble(text, from);
    input.value = '';
    input.focus();
  });

  function addNoteBubble(text, from) {
    const bubble = document.createElement('div');
    bubble.className = `note-bubble from-${from}`;
    bubble.innerHTML = `
      <strong>${from === 'bubu' ? '🐼 Bubu' : '🐻 Dudu'}</strong>
      <p style="margin-top:6px">${escapeHtml(text)}</p>
    `;
    list.prepend(bubble);
  }
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Random message generator on notes page
function initGenerator() {
  const btn = document.getElementById('generate-btn');
  const output = document.getElementById('generated-msg');
  if (!btn || !output) return;

  btn.addEventListener('click', () => {
    const msg = missuMessages[Math.floor(Math.random() * missuMessages.length)];
    output.style.opacity = 0;
    setTimeout(() => {
      output.innerHTML = `<p style="font-size:1.2rem;font-weight:700">${msg.text}</p><p style="margin-top:8px;color:#c4a484">${msg.from}</p>`;
      output.style.opacity = 1;
    }, 250);
  });
}

// Gallery hover sound-ish (visual only)
function initGallery() {
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.zIndex = 5;
    });
    item.addEventListener('mouseleave', () => {
      item.style.zIndex = 1;
    });
  });
}

// Active nav link
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// Init everything
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initMissuBox();
  initCharacters();
  initHug();
  initNotes();
  initGenerator();
  initGallery();
  setActiveNav();
});