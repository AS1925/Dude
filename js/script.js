const appState = { typingTimer: null };

function createStars(count = 140) {
  const container = document.getElementById('stars');
  if (!container) return;
  for (let i = 0; i < count; i += 1) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}vw`;
    star.style.top = `${Math.random() * 100}vh`;
    star.style.animationDuration = `${1.8 + Math.random() * 2.5}s`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    container.appendChild(star);
  }
}

function createParticles(count = 40) {
  const container = document.getElementById('particlesLayer');
  if (!container) return;
  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.top = `${Math.random() * 100}vh`;
    particle.style.animationDuration = `${6 + Math.random() * 6}s`;
    particle.style.animationDelay = `${Math.random() * 4}s`;
    container.appendChild(particle);
  }
}

function createFloatingHearts() {
  const container = document.getElementById('particlesLayer');
  if (!container) return;
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = '♥';
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.top = `${Math.random() * 100}vh`;
  heart.style.animationDuration = `${5 + Math.random() * 3}s`;
  heart.style.animationDelay = `${Math.random() * 2}s`;
  container.appendChild(heart);
}

function createShootingStars() {
  const container = document.getElementById('particlesLayer');
  if (!container) return;
  const star = document.createElement('div');
  star.className = 'shooting-star';
  star.style.top = `${Math.random() * 70}vh`;
  star.style.left = `${Math.random() * 15}vw`;
  container.appendChild(star);
  setTimeout(() => star.remove(), 1800);
}

function initBackgroundEffects() {
  createStars();
  createParticles();
  setInterval(createFloatingHearts, 2600);
  setInterval(createShootingStars, 9000);
}

function initMusic() {
  const music = document.getElementById('bgMusic');
  const button = document.getElementById('musicBtn');
  if (!music || !button) return;
  button.addEventListener('click', async () => {
    try {
      if (music.paused) {
        await music.play();
        button.textContent = '🔊';
      } else {
        music.pause();
        button.textContent = '🎵';
      }
    } catch (error) {
      console.log('Music blocked until interaction.', error);
    }
  });
}

function initPageTransitions() {
  const overlay = document.getElementById('transitionOverlay');
  if (!overlay) return;
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-transition]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    event.preventDefault();
    overlay.classList.add('active');
    setTimeout(() => { window.location.href = href; }, 500);
  });
}

function renderJourneyIndicator(targetId, currentIndex) {
  const target = document.getElementById(targetId);
  if (!target || !Array.isArray(stories)) return;
  const total = stories.length;
  const completed = Math.min(currentIndex + 1, total);
  const hearts = Array.from({ length: total }, (_, i) => (i < completed ? '❤️' : '🤍'));
  const line = hearts.join('━━━━━━');
  target.innerHTML = `
    <div class="journey-title">Our Journey</div>
    <div class="journey-line">${line}</div>
    <div class="journey-chapter">Chapter ${completed} of ${total}</div>
  `;
}

function initLoadingScreen() {
  const loadingScreen = document.getElementById('loadingScreen');
  const loadingBar = document.getElementById('loadingBar');
  if (!loadingScreen || !loadingBar) return;
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 16 + 4;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
    }
    loadingBar.style.width = `${progress}%`;
  }, 140);
  setTimeout(() => { loadingScreen.classList.add('is-hidden'); }, 3000);
}

function initWelcomePage() {
  const typingZone = document.getElementById('typing');
  const continueButton = document.querySelector('.continue-btn');
  if (!typingZone || !continueButton) return;
  const lines = ['Hello Dude...', 'I have something special for you...', "Let's travel through our memories..."];
  let lineIndex = 0;
  let charIndex = 0;
  function typeLine() {
    if (lineIndex >= lines.length) {
      continueButton.classList.add('visible');
      return;
    }
    const currentLine = lines[lineIndex];
    if (charIndex < currentLine.length) {
      typingZone.innerHTML = `${lines.slice(0, lineIndex).join('<br>')}<br>${currentLine.slice(0, charIndex + 1)}<span class="typing-cursor"></span>`;
      charIndex += 1;
      appState.typingTimer = setTimeout(typeLine, 70);
      return;
    }
    lineIndex += 1;
    charIndex = 0;
    if (lineIndex < lines.length) {
      typingZone.innerHTML += '<br>';
      appState.typingTimer = setTimeout(typeLine, 550);
    } else {
      continueButton.classList.add('visible');
    }
  }
  typeLine();
}

function initTimelinePage() {
  const container = document.getElementById('timelineContainer');
  if (!container || !Array.isArray(stories)) return;
  container.innerHTML = '';
  stories.forEach((story, index) => {
    const card = document.createElement('article');
    card.className = `memory-card ${index % 2 === 0 ? 'left' : 'right'}`;
    card.innerHTML = `<p class="memory-date">${story.date}</p><h2>${story.title}</h2><p class="memory-copy">${story.quote}</p><a class="explore-btn" href="story.html?id=${index}" data-transition>Explore Memory</a>`;
    container.appendChild(card);
  });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.memory-card').forEach((card) => observer.observe(card));
}

function initStoryPage() {
  const storyDate = document.getElementById('storyDate');
  const storyTitle = document.getElementById('storyTitle');
  const storyQuote = document.getElementById('storyQuote');
  const storyText = document.getElementById('storyText');
  const storyHeart = document.getElementById('storyHeart');
  const indicator = document.getElementById('journeyIndicator');
  if (!storyDate || !storyTitle || !storyQuote || !storyText || !storyHeart || !indicator || !Array.isArray(stories)) return;
  const params = new URLSearchParams(window.location.search);
  const storyIndex = parseInt(params.get('id'), 10) || 0;
  const story = stories[Math.min(storyIndex, stories.length - 1)] || stories[0];
  storyDate.textContent = story.date;
  storyTitle.textContent = story.title;
  storyQuote.textContent = story.quote;
  storyHeart.textContent = '♡';
    renderJourneyIndicator('journeyIndicator', storyIndex);
  const revealElements = document.querySelectorAll('[data-seq]');
  revealElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(18px)';
    element.style.animation = `fadeUp 0.7s ease ${index * 0.15}s both`;
  });
  let index = 0;
  storyText.innerHTML = '';
  const fullText = story.story;
  function typeStory() {
    if (index < fullText.length) {
      storyText.innerHTML = `${fullText.slice(0, index + 1)}<span class="typing-cursor"></span>`;
      index += 1;
      appState.typingTimer = setTimeout(typeStory, 38);
    } else {
      storyText.innerHTML = fullText;
    }
  }
  setTimeout(typeStory, 400);
}

function createConfetti(count = 80) {
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = ['#ffd7a0', '#ffcf5c', '#ffffff', '#f6b8ff'][Math.floor(Math.random() * 4)];
    piece.style.animationDuration = `${1.8 + Math.random() * 1.2}s`;
    piece.style.animationDelay = `${Math.random() * 0.15}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2400);
  }
}

function initLetterPage() {
  const envelope = document.querySelector('.envelope');
  const letterText = document.getElementById('letterText');
  if (!envelope || !letterText) return;

  const message = 'Happy Born Day, Dude . Thank you for every smile, every laugh, and every beautiful memory we have created together. I hope this day feels as warm and wonderful as your heart.';

  envelope.addEventListener('click', () => {
    envelope.classList.add('is-open');
    const hint = envelope.querySelector('.click-hint');
    if (hint) hint.remove();
    createConfetti(70);

    let index = 0;
    letterText.textContent = '';

    function typeLetter() {
      if (index < message.length) {
        letterText.textContent += message[index];
        index += 1;
        setTimeout(typeLetter, 26);
      }
    }

    typeLetter();
  });
}

function initEndingPage() {
  const layer = document.getElementById('fireworksLayer');
  if (!layer) return;

  for (let i = 0; i < 24; i += 1) {
    const firework = document.createElement('span');
    firework.className = 'firework';
    firework.style.left = `${Math.random() * 100}vw`;
    firework.style.top = `${Math.random() * 80}vh`;
    firework.style.background = ['#ffdca2', '#ffffff', '#ffcf5c', '#f4b5ff'][Math.floor(Math.random() * 4)];
    firework.style.animationDuration = `${0.8 + Math.random() * 0.8}s`;
    firework.style.animationDelay = `${Math.random() * 0.2}s`;
    layer.appendChild(firework);
    setTimeout(() => firework.remove(), 2200);
  }

  setInterval(() => createConfetti(16), 1000);
}

document.addEventListener('DOMContentLoaded', () => {
  initBackgroundEffects();
  renderJourneyIndicator('heroJourney', 0);
  initMusic();
  initPageTransitions();
  initLoadingScreen();
  initWelcomePage();
  initTimelinePage();
  initStoryPage();
  initLetterPage();
  initEndingPage();
});
