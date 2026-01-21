// 💥 HARD RIZZ MOTIVATION LINES (triggered when "No" is touched)
const rizzMotivations = [
  "Aww, trying to say no? Your heart just whispered ‘yes’. ❤️",
  "Click ‘No’ again… I dare you to lie to yourself. 😉",
  "Your finger’s hovering… but your soul already chose me. 💫",
  "‘No’? Cute. But your smile says ‘take me now’. 😏",
  "Even your shadow wants to say yes. Don’t fight it. 🌑💘",
  "You can click ‘No’… but your future self will thank me. ⏳",
  "That ‘No’ button’s lonely. Give it a break—say yes. 😇",
  "Your resistance is adorable… and useless. 💖",
  "I see you… thinking about saying yes. Just do it. 😌",
  "‘No’ is just ‘Yes’ in denial. Admit it. 😈"
];

const pickupLines = [
  "Are you WiFi? Because I’m feeling a strong connection. 📶",
  "If you were a burger, you’d be a heart-stealer. 🍔💘",
  "You’re my favorite notification. 🔔",
  "Say ‘no’ again—I dare you to lie. 😉",
  "Your smile = my new home screen. 📱"
];

const questions = [
  { q: "Do you feel this spark? ⚡", a: "Good. Because it’s permanent. 🔥" },
  { q: "Am I too smooth? 😏", a: "Nah. You’re just finally awake. ☀️" },
  { q: "Can I steal you for a sec? 🕵️‍♂️", a: "Too late. You’re already mine. 🔒" },
  { q: "Would you kiss me right now? 💋", a: "Don’t answer. Just imagine it… I did. 😌" },
  { q: "Are you my Valentine? 💘", a: "Your silence = signed in blood. 📜❤️" }
];

// Floating lines
const container = document.getElementById('floating-container');
pickupLines.forEach((line, i) => {
  const el = document.createElement('div');
  el.className = 'floating-line';
  el.textContent = line;
  el.style.left = Math.random() * 90 + 5 + 'vw';
  el.style.animationDelay = i * 1.3 + 's';
  container.appendChild(el);
});

setTimeout(() => {
  document.getElementById('main').classList.remove('hidden');
}, 4000);

document.getElementById('startBtn').addEventListener('click', () => {
  document.getElementById('startBtn').classList.add('hidden');
  runQnA();
});
let qIndex = 0;
function runQnA() {
  if (qIndex >= questions.length) {
    showFinal();
    return;
  }

  const qnaBox = document.getElementById('qna-box');
  const questionEl = document.getElementById('question');
  qnaBox.classList.remove('hidden');
  questionEl.innerHTML = questions[qIndex].q;

  // Ensure both buttons are VISIBLE and ENABLED
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  yesBtn.style.display = 'block';
  noBtn.style.display = 'block';
  yesBtn.disabled = false;
  noBtn.disabled = false;

  positionNoButtonRandomly();

  // YES → celebrate
  yesBtn.onclick = () => {
    triggerEmojiRain();
    qIndex++;
    qnaBox.classList.add('hidden');
    setTimeout(runQnA, 1200);
  };

  // NO → RIZZ MOTIVATION + gentle move (but never hide!)
  const handleNoInteraction = () => {
    // Show rizz motivation
    questionEl.innerHTML = `<strong>${rizzMotivations[Math.floor(Math.random() * rizzMotivations.length)]}</strong>`;
    
    // Gentle screen nudge
    document.body.animate([
      { transform: 'translateX(0)' },
      { transform: 'translateX(-4px)' },
      { transform: 'translateX(4px)' },
      { transform: 'translateX(0)' }
    ], { duration: 200, iterations: 1 });

    // Move "No" slightly (but keep it visible!)
    positionNoButtonRandomly();
  };

  // Rebind safely
  noBtn.replaceWith(noBtn.cloneNode(true));
  const newNoBtn = document.getElementById('noBtn');  newNoBtn.addEventListener('mouseenter', handleNoInteraction);
  newNoBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleNoInteraction();
  });
  // For mobile touch
  newNoBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    handleNoInteraction();
  });
}

function positionNoButtonRandomly() {
  const noBtn = document.getElementById('noBtn');
  const btnWidth = 180;
  const btnHeight = 50;
  const maxX = window.innerWidth - btnWidth;
  const maxY = window.innerHeight - btnHeight;
  
  let x = Math.random() * maxX;
  let y = Math.random() * (maxY - 120) + 120; // avoid top
  
  x = Math.max(10, Math.min(maxX - 10, x));
  y = Math.max(100, Math.min(maxY - 10, y));

  noBtn.style.position = 'fixed';
  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';
  noBtn.style.width = btnWidth + 'px';
  noBtn.style.height = btnHeight + 'px';
  noBtn.style.transform = `rotate(${(Math.random() > 0.5 ? 1 : -1) * 8}deg)`;
  noBtn.style.transition = 'all 0.4s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
}

// 💖 Emoji Rain
function triggerEmojiRain() {
  const canvas = document.getElementById('emojiCanvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const emojis = ['💘', '💖', '🥰', '✨', '💋', '🌹', '💫', '😍'];
  const particles = [];

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = -30;
      this.size = Math.random() * 20 + 12;
      this.speed = Math.random() * 2 + 1;      this.emoji = emojis[Math.floor(Math.random() * emojis.length)];
      this.opacity = 1;
    }
    update() {
      this.y += this.speed;
      this.opacity -= 0.01;
    }
    draw() {
      ctx.globalAlpha = this.opacity;
      ctx.font = `bold ${this.size}px Arial`;
      ctx.fillText(this.emoji, this.x, this.y);
    }
  }

  for (let i = 0; i < 50; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
      if (particles[i].opacity > 0) alive = true;
    }
    if (alive) requestAnimationFrame(animate);
  }
  animate();
}

function showFinal() {
  const finalMsg = document.getElementById('finalMsg');
  finalMsg.innerHTML = `
    <p>🎉 You’ve unlocked my heart’s admin access.</p>
    <p>Now… meet me IRL. No logging out. 😏<br>
    (P.S. You’re stuck with me now. 💘)</p>
  `;
  finalMsg.classList.remove('hidden');
  document.getElementById('title').textContent = "Forever Starts Now. 💖";
  document.getElementById('title').style.fontSize = '30px';
  setTimeout(triggerEmojiRain, 500);
}

window.addEventListener('resize', () => {
  const canvas = document.getElementById('emojiCanvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});